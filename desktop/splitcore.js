/* aGoldenStorage: Split. One big file, or a whole folder, cut into parts that can sit on several drives,
 * and put back together later.
 *
 *   The parts are plain slices: part 001 is the first bytes of the file, 002 the next ones, and so on. Putting them back
 *   end to end gives the file again (so they can be joined without this app: copy /b on Windows, cat on Linux/Android).
 *   A folder is first written as one standard .tar stream (never kept on the disk), and that stream is what gets cut.
 *
 *   On every drive that holds parts:   <where you chose>\<name>.agsplit\
 *       <name>.001, <name>.002 …        the parts that went to this drive
 *       agsplit.json                    what the whole set is: name, size, SHA-256 of the whole and of every part, and
 *                                       where each part was written (so a missing part can be named with its last place)
 *
 * Nothing here needs Electron: desktop/split.js gives it the windows, the progress and the settings file. */
"use strict";
const fs = require("fs"), fsp = fs.promises, path = require("path"), crypto = require("crypto");

const FAT_MAX = 4294967295;                 // the biggest file FAT32 can hold (4 GB minus one byte)
const FAT_PART = 4290772992;                // "fits a FAT32 key": 4 GB minus 4 MB
const RESERVE = 64 * 1024 * 1024;           // room always left free on a drive
const CHUNK = 4 * 1024 * 1024;
const EXT = ".agsplit", MANIFEST = "agsplit.json";
const stopErr = () => Object.assign(new Error("Stopped"), { stopped: true });

/* ---------------------------------------------------------------- a folder as one .tar stream */
const oct = (n, len) => n.toString(8).padStart(len - 1, "0") + "\0";
function tarHeader(name, size, mtime, type) {
  const b = Buffer.alloc(512);
  b.write(name, 0, 100, "utf8"); b.write(type === "5" ? "0000755\0" : "0000644\0", 100); b.write("0000000\0", 108); b.write("0000000\0", 116);
  b.write(oct(size, 12), 124); b.write(oct(Math.max(0, Math.floor(mtime / 1000)), 12), 136); b.write("        ", 148); b.write(type, 156);
  b.write("ustar\0", 257); b.write("00", 263);
  let sum = 0; for (let i = 0; i < 512; i++) sum += b[i];
  b.write(sum.toString(8).padStart(6, "0") + "\0 ", 148);
  return b;
}
const pad512 = (n) => (512 - (n % 512)) % 512;
/* names longer than 100 bytes, names with other than plain letters, and files of 8 GB or more need an extra "pax" header */
function paxFor(rel, size) {
  const plain = /^[\x20-\x7e]*$/.test(rel) && Buffer.byteLength(rel) <= 100;
  if (plain && size < 8589934592) return null;
  const rec = (k, v) => { const body = " " + k + "=" + v + "\n"; let len = Buffer.byteLength(body) + 1; for (;;) { const l = String(len).length + Buffer.byteLength(body); if (l === len) break; len = l; } return len + body; };
  const data = Buffer.from(rec("path", rel) + (size >= 8589934592 ? rec("size", String(size)) : ""), "utf8");
  return Buffer.concat([tarHeader("PaxHeader/entry", data.length, 0, "x"), data, Buffer.alloc(pad512(data.length))]);
}
function entryHead(e) {
  const rel = e.dir ? e.rel + "/" : e.rel, pax = paxFor(rel, e.dir ? 0 : e.size);
  const short = pax ? Buffer.from(rel, "utf8").subarray(0, 100).toString("latin1").replace(/[^\x20-\x7e]/g, "_") : rel;
  const h = tarHeader(short, e.dir || e.size >= 8589934592 ? 0 : e.size, e.mtime, e.dir ? "5" : "0");
  return pax ? Buffer.concat([pax, h]) : h;
}

/* What is about to be split: one file, or a folder with everything in it (links are left out). */
async function measure(src, stop) {
  const st = await fsp.stat(src), name = path.basename(path.resolve(src)) || "files";
  if (!st.isDirectory()) return { src, name, folder: false, size: st.size, files: 1, mtime: st.mtimeMs };
  const entries = []; let size = 0, files = 0;
  const walk = async (dir, rel) => {
    if (stop && stop()) throw stopErr();
    let list; try { list = await fsp.readdir(dir, { withFileTypes: true }); } catch { return; }
    list.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const d of list) {
      const abs = path.join(dir, d.name), r = rel ? rel + "/" + d.name : d.name;
      if (d.isSymbolicLink()) continue;
      if (d.isDirectory()) { let s; try { s = await fsp.stat(abs); } catch { continue; } entries.push({ rel: r, abs, dir: true, size: 0, mtime: s.mtimeMs }); await walk(abs, r); }
      else if (d.isFile()) { let s; try { s = await fsp.stat(abs); } catch { continue; } entries.push({ rel: r, abs, dir: false, size: s.size, mtime: s.mtimeMs }); files++; }
    }
  };
  await walk(src, "");
  for (const e of entries) size += entryHead(e).length + (e.dir ? 0 : e.size + pad512(e.size));
  size += 1024;
  return { src, name, folder: true, size, files, mtime: st.mtimeMs, entries };
}

/* The bytes to cut, in order. A file that changed size while it was being read ends the split with an error. */
async function* source(info, stop) {
  const readFile = async function* (abs, size) {
    const fh = await fsp.open(abs, "r"); let left = size;
    try {
      while (left > 0) {
        if (stop && stop()) throw stopErr();
        const buf = Buffer.allocUnsafe(Math.min(CHUNK, left)); const { bytesRead } = await fh.read(buf, 0, buf.length, null);
        if (!bytesRead) throw new Error("It got smaller while it was being read: " + abs);
        left -= bytesRead; yield bytesRead === buf.length ? buf : buf.subarray(0, bytesRead);
      }
    } finally { await fh.close(); }
  };
  if (!info.folder) { yield* readFile(info.src, info.size); return; }
  for (const e of info.entries) {
    yield entryHead(e);
    if (e.dir) continue;
    yield* readFile(e.abs, e.size);
    const p = pad512(e.size); if (p) yield Buffer.alloc(p);
  }
  yield Buffer.alloc(1024);
}

/* ---------------------------------------------------------------- which part goes where */
/* want: { mode: "size" | "count" | "fill", partSize, count, spread: "fill" | "even" | "hand", hand: { path: parts } }
 * dests: [{ path, free, fat }] in the order to use them.  -> { parts: [{ n, size, dest }], error } */
function plan(size, want, dests) {
  const out = { parts: [], error: "" };
  if (!(size > 0)) { out.error = "It is empty: there is nothing to split."; return out; }
  if (!dests || !dests.length) { out.error = "Tick at least one drive or folder for the parts."; return out; }
  const room = dests.map((d) => Math.max(0, (d.free || 0) - RESERVE)), cap = (d) => (d.fat ? FAT_MAX : Infinity);
  let sizes = [];
  if (want.mode === "fill") {                            // each drive gets as much as it can hold (FAT32: files of 4 GB at most)
    let left = size;
    for (let i = 0; i < dests.length && left > 0; i++) {
      let r = room[i];
      while (r > 0 && left > 0) { const s = Math.min(left, r, dests[i].fat ? FAT_PART : r); if (s <= 0) break; out.parts.push({ n: out.parts.length + 1, size: s, dest: dests[i].path }); left -= s; r -= s; }
    }
    if (left > 0) out.error = "Not enough room on the ticked drives: " + left + " bytes more are needed.";
    if (out.parts.length > 9999) out.error = "That would make more than 9 999 parts.";
    return out;
  }
  if (want.mode === "count") { const n = Math.max(2, Math.min(9999, Math.floor(want.count || 2))), each = Math.ceil(size / n); for (let left = size; left > 0; left -= each) sizes.push(Math.min(each, left)); }
  else { const ps = Math.floor(want.partSize || 0); if (!(ps >= 1024 * 1024)) { out.error = "A part must be at least 1 MB."; return out; } if (Math.ceil(size / ps) > 9999) { out.error = "That would make more than 9 999 parts: choose a bigger part size."; return out; } for (let left = size; left > 0; left -= ps) sizes.push(Math.min(ps, left)); }
  if (sizes.length < 2) { out.error = "It fits in one part: choose a smaller part size."; return out; }
  const used = dests.map(() => 0), put = (i, s) => { used[i] += s; out.parts.push({ n: out.parts.length + 1, size: s, dest: dests[i].path }); };
  const fits = (i, s) => s <= cap(dests[i]) && used[i] + s <= room[i];
  if (want.spread === "hand") {
    let k = 0;
    for (let i = 0; i < dests.length; i++) { const n = Math.max(0, Math.floor((want.hand && want.hand[dests[i].path]) || 0)); for (let j = 0; j < n && k < sizes.length; j++, k++) { if (!fits(i, sizes[k])) { out.error = sizes[k] > cap(dests[i]) ? dests[i].path + " is FAT32: it can't hold a part bigger than 4 GB." : "Not enough room on " + dests[i].path + " for that many parts."; return out; } put(i, sizes[k]); } }
    if (k < sizes.length) out.error = (sizes.length - k) + " part(s) have no drive yet: give them one.";
    return out;
  }
  let at = 0;
  for (const s of sizes) {
    let done = false;
    for (let tries = 0; tries < dests.length; tries++) {
      const i = (at + tries) % dests.length;
      if (fits(i, s)) { put(i, s); at = want.spread === "even" ? (i + 1) % dests.length : i; done = true; break; }
      if (want.spread !== "even" && tries === 0) at = i;      // by free space: this drive is full, go on with the next
    }
    if (!done) { out.error = dests.some((d) => d.fat) && s > FAT_MAX && dests.every((d, i) => d.fat || used[i] + s > room[i]) ? "A part is bigger than 4 GB, which a FAT32 drive can't hold: choose a smaller part size." : "Not enough room on the ticked drives for all the parts."; return out; }
  }
  return out;
}

/* ---------------------------------------------------------------- split */
const partName = (name, n, total) => name + "." + String(n).padStart(Math.max(3, String(total).length), "0");
const setDir = (dest, name) => path.join(dest, name + EXT);
async function hashFile(file, stop, onBytes) {
  const h = crypto.createHash("sha256"), fh = await fsp.open(file, "r");
  try { const buf = Buffer.allocUnsafe(CHUNK); for (;;) { if (stop && stop()) throw stopErr(); const { bytesRead } = await fh.read(buf, 0, CHUNK, null); if (!bytesRead) break; h.update(buf.subarray(0, bytesRead)); if (onBytes) onBytes(bytesRead); } }
  finally { await fh.close(); }
  return h.digest("hex");
}
/* info: from measure(); parts: from plan(); opts: { verify, stop(), onProgress({ phase, done, total, part, parts }) }
 * -> the set's description (also written as agsplit.json in every folder that got parts). Nothing of the original is
 * touched. If it stops or fails, the parts written so far are removed again. */
async function split(info, parts, opts) {
  opts = opts || {}; const stop = opts.stop || (() => false), say = opts.onProgress || (() => { });
  const total = parts.length, made = [], dirs = new Set(), whole = crypto.createHash("sha256");
  const man = { format: "agsplit", v: 2, id: crypto.randomBytes(8).toString("hex"), name: info.name, folder: !!info.folder, size: info.size, files: info.files, created: new Date().toISOString(), sha256: "", parts: [] };
  let done = 0;
  try {
    for (const p of parts) { const d = setDir(p.dest, info.name); if (!dirs.has(d)) { if (fs.existsSync(path.join(d, MANIFEST))) throw new Error("There is already a split called \"" + info.name + "\" in " + p.dest + ". Remove it or choose another place."); await fsp.mkdir(d, { recursive: true }); dirs.add(d); } }
    const src = source(info, stop); let pending = null;
    for (const p of parts) {
      const file = path.join(setDir(p.dest, info.name), partName(info.name, p.n, total)), h = crypto.createHash("sha256");
      const fh = await fsp.open(file, "w"); made.push(file); let left = p.size;
      try {
        while (left > 0) {
          if (!pending) { const r = await src.next(); if (r.done) throw new Error("It ended sooner than its size said (it changed while being split)."); pending = r.value; }
          const take = pending.length <= left ? pending : pending.subarray(0, left);
          pending = take.length < pending.length ? pending.subarray(take.length) : null;
          await fh.write(take, 0, take.length); h.update(take); whole.update(take); left -= take.length; done += take.length;
          say({ phase: "split", done, total: info.size, part: p.n, parts: total });
        }
        await fh.sync().catch(() => { });
      } finally { await fh.close(); }
      man.parts.push({ n: p.n, file: path.basename(file), size: p.size, sha256: h.digest("hex"), at: path.dirname(file) });
    }
    { const r = pending ? { done: false } : await src.next(); if (!r.done || (pending && pending.length)) throw new Error("It is bigger than its size said (it changed while being split)."); }
    man.sha256 = whole.digest("hex");
    if (opts.verify) {
      let read = 0;
      for (const p of man.parts) { const got = await hashFile(path.join(p.at, p.file), stop, (n) => { read += n; say({ phase: "check", done: read, total: info.size, part: p.n, parts: total }); }); if (got !== p.sha256) throw new Error("Part " + p.n + " didn't read back the same from " + p.at + ". That drive may be failing."); }
    }
    // what is written beside the parts holds names only: each part's file name, size and checksum, and the whole's.
    // No folder, no drive, no user name: where the parts are is known on this device only (the app's settings).
    const onDisk = Object.assign({}, man, { parts: man.parts.map((p) => ({ n: p.n, file: p.file, size: p.size, sha256: p.sha256 })) });
    for (const d of dirs) await fsp.writeFile(path.join(d, MANIFEST), JSON.stringify(onDisk, null, 1));
    return man;
  } catch (e) {
    for (const f of made) { try { await fsp.rm(f, { force: true }); } catch { } }
    for (const d of dirs) { try { await fsp.rm(path.join(d, MANIFEST), { force: true }); await fsp.rmdir(d); } catch { } }
    throw e;
  }
}

/* ---------------------------------------------------------------- finding the sets again */
function readManifest(dir) {
  try { const m = JSON.parse(fs.readFileSync(path.join(dir, MANIFEST), "utf8")); if (m && m.format === "agsplit" && m.id && Array.isArray(m.parts) && typeof m.name === "string") return m; } catch { }
  return null;
}
const SKIP = /^(\$recycle\.bin|system volume information|windows|program files|program files \(x86\)|programdata|\$windows\.~bt|\$windows\.~ws|recovery|config\.msi|proc|sys|dev|run|snap|node_modules)$/i;
/* Folders named *.agsplit, up to `depth` folders below each root (drive roots, plus the places remembered). */
async function look(roots, depth, stop) {
  const found = new Map();
  const visit = async (dir, d) => {
    if (stop && stop()) return;
    let list; try { list = await fsp.readdir(dir, { withFileTypes: true }); } catch { return; }
    for (const e of list) {
      if (!e.isDirectory()) continue;
      const p = path.join(dir, e.name);
      if (e.name.toLowerCase().endsWith(EXT)) { if (!found.has(p)) found.set(p, 1); continue; }
      if (d < depth && !SKIP.test(e.name) && !e.name.startsWith(".")) await visit(p, d + 1);
    }
  };
  for (const r of roots) { if (r.toLowerCase().endsWith(EXT) && fs.existsSync(r)) found.set(r, 1); else await visit(r, 0); }
  return [...found.keys()];
}
/* Every set described in those folders: one entry per set id, with where each part is now (or was last). */
function gather(folders, was) {      // was: { set id: { part number: the folder it was last seen in } }, from this device's settings
  const sets = new Map();
  for (const dir of folders) {
    const m = readManifest(dir); if (!m) continue;
    let s = sets.get(m.id);
    if (!s) { s = { id: m.id, name: m.name, folder: !!m.folder, size: m.size, files: m.files || 0, created: m.created, sha256: m.sha256, folders: [], parts: m.parts.map((p) => ({ n: p.n, file: p.file, size: p.size, sha256: p.sha256, was: (was && was[m.id] && was[m.id][p.n]) || "", at: "" })) }; sets.set(m.id, s); }
    s.folders.push(dir);
    for (const p of s.parts) if (!p.at) { try { const st = fs.statSync(path.join(dir, p.file)); if (st.isFile()) { p.at = dir; p.sizeNow = st.size; } } catch { } }
  }
  for (const s of sets.values()) { s.found = s.parts.filter((p) => p.at).length; s.missing = s.parts.filter((p) => !p.at).map((p) => p.n); s.wrongSize = s.parts.filter((p) => p.at && p.sizeNow !== p.size).map((p) => p.n); }
  return [...sets.values()];
}

/* Every part read and compared with its SHA-256. -> [{ n, state: "ok" | "missing" | "damaged", at | was }] */
async function check(set, opts) {
  opts = opts || {}; const out = []; let done = 0;
  for (const p of set.parts) {
    if (!p.at) { out.push({ n: p.n, state: "missing", was: p.was }); continue; }
    let state = "ok";
    try { if (p.sizeNow !== undefined && p.sizeNow !== p.size) state = "damaged"; else { const got = await hashFile(path.join(p.at, p.file), opts.stop, (n) => { done += n; if (opts.onProgress) opts.onProgress({ phase: "check", done, total: set.size, part: p.n, parts: set.parts.length }); }); if (got !== p.sha256) state = "damaged"; } }
    catch (e) { if (e.stopped) throw e; state = "missing"; }
    out.push({ n: p.n, state, at: p.at, was: p.was });
  }
  return out;
}

/* ---------------------------------------------------------------- join */
const safeRel = (rel) => { const parts = rel.split("/").filter((x) => x && x !== "."); if (!parts.length || parts.some((x) => x === ".." || /[<>:"|?*\\\0]/.test(x)) || /^([a-zA-Z]:|\/)/.test(rel)) return null; return parts; };
/* Takes the .tar stream apart again into outDir (a folder that was split). */
function untar(outDir) {
  let buf = Buffer.alloc(0), cur = null, pax = null, fileLeft = 0, padLeft = 0, fh = null, files = 0;
  const made = new Set(), mk = async (d) => { if (!made.has(d)) { await fsp.mkdir(d, { recursive: true }); made.add(d); } };
  const parsePax = (b) => { const o = {}; let i = 0; while (i < b.length) { const sp = b.indexOf(32, i); if (sp < 0) break; const len = parseInt(b.subarray(i, sp).toString(), 10); if (!(len > 0)) break; const rec = b.subarray(sp + 1, i + len - 1).toString("utf8"), eq = rec.indexOf("="); if (eq > 0) o[rec.slice(0, eq)] = rec.slice(eq + 1); i += len; } return o; };
  return {
    async write(chunk) {
      buf = buf.length ? Buffer.concat([buf, chunk]) : chunk;
      for (;;) {
        if (fileLeft > 0) { if (!buf.length) return; const take = buf.subarray(0, Math.min(buf.length, fileLeft)); if (fh) await fh.write(take, 0, take.length); else if (cur && cur.pax) cur.data.push(Buffer.from(take)); fileLeft -= take.length; buf = buf.subarray(take.length);
          if (fileLeft === 0) { if (fh) { const f = fh, t = cur.mtime, p = cur.path; fh = null; await f.close(); if (t) { try { await fsp.utimes(p, t, t); } catch { } } } else if (cur && cur.pax) pax = parsePax(Buffer.concat(cur.data)); cur = null; } continue; }
        if (padLeft > 0) { if (!buf.length) return; const n = Math.min(buf.length, padLeft); padLeft -= n; buf = buf.subarray(n); continue; }
        if (buf.length < 512) return;
        const h = buf.subarray(0, 512); buf = buf.subarray(512);
        if (h.every((x) => x === 0)) continue;                           // the end blocks
        const str = (a, n) => { const s = h.subarray(a, a + n); const z = s.indexOf(0); return s.subarray(0, z < 0 ? n : z).toString("utf8"); };
        const type = String.fromCharCode(h[156] || 48); let name = str(0, 100), size = parseInt(str(124, 12).trim() || "0", 8) || 0; const mtime = parseInt(str(136, 12).trim() || "0", 8) || 0;
        if (type === "x") { cur = { pax: true, data: [] }; fileLeft = size; padLeft = pad512(size); if (!size) { pax = {}; cur = null; } continue; }
        if (pax) { if (pax.path) name = pax.path; if (pax.size) size = parseInt(pax.size, 10) || 0; pax = null; }
        const rel = safeRel(name);
        if (type === "5") { if (rel) await mk(path.join(outDir, ...rel)); continue; }
        if (type !== "0" && type !== "\0") { fileLeft = size; padLeft = pad512(size); cur = null; continue; }      // something this app never writes: passed over
        if (!rel) throw new Error("A name inside it points outside the folder: " + name);
        const target = path.join(outDir, ...rel); await mk(path.dirname(target));
        fh = await fsp.open(target, "w"); files++; cur = { path: target, mtime }; fileLeft = size; padLeft = pad512(size);
        if (size === 0) { const f = fh; fh = null; await f.close(); cur = null; }
      }
    },
    async end() { if (fh) { await fh.close(); throw new Error("The last file inside it is cut short."); } return files; },
    async abort() { if (fh) { try { await fh.close(); } catch { } } },
  };
}
/* set: from gather(); outDir: where the file (or the folder) is put back.
 * opts: { stop(), onProgress, checked } (checked: check() already passed, so the parts aren't read twice)
 * -> { path, files }. Every part is checked before anything is written; the result's SHA-256 is compared at the end. */
async function join(set, outDir, opts) {
  opts = opts || {}; const stop = opts.stop || (() => false), say = opts.onProgress || (() => { });
  if (set.missing && set.missing.length) throw new Error("Part " + set.missing.join(", ") + " is missing.");
  if (!opts.checked) { const bad = (await check(set, { stop, onProgress: say })).filter((r) => r.state !== "ok"); if (bad.length) throw new Error("Part " + bad.map((b) => b.n).join(", ") + (bad.some((b) => b.state === "missing") ? " is missing or damaged." : " is damaged.")); }
  const target = path.join(outDir, set.name);
  if (fs.existsSync(target)) throw new Error("\"" + set.name + "\" is already in " + outDir + ". Choose another folder, or move that one first.");
  await fsp.mkdir(outDir, { recursive: true });
  const whole = crypto.createHash("sha256"); let done = 0, out = null, tar = null, files = 1;
  const tmp = set.folder ? target : target + ".joining";
  try {
    if (set.folder) { await fsp.mkdir(target); tar = untar(target); } else out = await fsp.open(tmp, "w");
    for (const p of set.parts) {
      const fh = await fsp.open(path.join(p.at, p.file), "r");
      try { for (;;) { if (stop()) throw stopErr(); const buf = Buffer.allocUnsafe(CHUNK); const { bytesRead } = await fh.read(buf, 0, CHUNK, null); if (!bytesRead) break; const b = buf.subarray(0, bytesRead); whole.update(b); if (tar) await tar.write(b); else await out.write(b, 0, b.length); done += bytesRead; say({ phase: "join", done, total: set.size, part: p.n, parts: set.parts.length }); } }
      finally { await fh.close(); }
    }
    if (tar) files = await tar.end(); else { await out.sync().catch(() => { }); await out.close(); out = null; }
    if (set.sha256 && whole.digest("hex") !== set.sha256) throw new Error("The result isn't the same as the original (its checksum differs). The parts were read from a failing drive, or one was changed.");
    if (!set.folder) await fsp.rename(tmp, target);
    return { path: target, files };
  } catch (e) {
    if (out) { try { await out.close(); } catch { } } if (tar) await tar.abort();
    try { await fsp.rm(tmp, { recursive: true, force: true }); } catch { }
    throw e;
  }
}

module.exports = { measure, plan, split, look, gather, check, join, readManifest, FAT_PART, FAT_MAX, RESERVE, EXT, MANIFEST };
