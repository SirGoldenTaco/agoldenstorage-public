/* aGoldenStorage: reading a folder (or a whole drive) and adding up what takes room. Plain Node, no Electron.
 *   const r = await scan(root, { onProgress({files, dirs, bytes, at}), stop: () => bool, bigMB })
 *   r.tree   { n, s, a, f, dc, m, d: [child folders…], x: [the biggest files in it…], more, moreA, moreF }
 *            n name, s bytes, a bytes it takes on the disk (allocated: whole clusters), f files and dc folders inside
 *            (all levels), m the newest change inside; files in x: { n, s, a, m (last changed, ms) };
 *            more / moreA / moreF: size, allocated size and number of the small things folded together
 *   r.big    every file of bigMB or more: { p (full path), s, m }, biggest first (at most 5000)
 *   r.top    the biggest files of all (for the file view): { p, s, a, m }, biggest first (at most 20000)
 *   r.exts   bytes per extension: { ".mp4": { s, a, c }, … } (all of them, biggest first)
 *   r.errors folders that couldn't be read (no permission), at most 200
 *   r.room   { exact, how, saved, waste, cFiles, sFiles }: exact: the allocated sizes are the disk's own (Linux, or Windows
 *            with the app's reader); saved: bytes compression and sparse files save (size above what's taken),
 *            waste: bytes small files take beyond their size (the rest of their last cluster); cFiles / sFiles: how many
 *            files are compressed / sparse. Files in x may carry c: 2 compressed, 4 sparse, 8 kept inside the file table
 *   o.reader (optional) async (root) => { tree, mode } | null: another way to read (Windows: the app's reader, exact sizes);
 *            null: read the usual way below
 * Links and junctions are never followed (they'd count the same files twice, or loop). */
"use strict";
const fs = require("fs"), path = require("path");

async function scan(root, o) {
  o = o || {};
  const bigMin = Math.max(1, Number(o.bigMB) || 25) * 1048576;
  const top = { n: root, s: 0, a: 0, f: 0, dc: 0, m: 0, d: [], x: [] };
  const big = [], exts = new Map(), errors = [];
  // the biggest files of all: kept above a floor that rises as the list fills (so millions of files never pile up)
  let topList = [], topFloor = 0;
  const keepTop = (p, s, a, m, c) => { if (s < topFloor) return; topList.push(c ? { p, s, a, m, c } : { p, s, a, m }); if (topList.length >= 40000) { topList.sort((x, y) => y.s - x.s); topList.length = 20000; topFloor = topList[topList.length - 1].s; } };
  // what a file takes on the disk: Linux says (blocks); Windows doesn't, so whole 4 KB clusters (NTFS's usual size)
  const alloc = (st) => (typeof st.blocks === "number" && st.blocks >= 0 && process.platform !== "win32" ? st.blocks * 512 : Math.ceil(st.size / 4096) * 4096);
  let files = 0, dirs = 0, bytes = 0, lastTell = 0;
  const tell = (at) => { const now = Date.now(); if (o.onProgress && now - lastTell > 250) { lastTell = now; o.onProgress({ files, dirs, bytes, at }); } };
  const stopped = () => !!(o.stop && o.stop());
  const skip = o.skip || (() => false);
  const linkSeen = new Set();

  // a few folders read at the same time: the disk stays busy without opening thousands of folders at once
  let running = 0; const waiting = [];
  const slot = () => (running < 48 ? (running++, Promise.resolve()) : new Promise((r) => waiting.push(r)));
  const free = () => { const w = waiting.shift(); if (w) w(); else running--; };

  async function walk(dir, node) {
    if (stopped()) return;
    dirs++;
    let list;
    await slot();
    try { list = await fs.promises.readdir(dir, { withFileTypes: true }); }
    catch (e) { if (errors.length < 200) errors.push({ p: dir, e: e.code || String(e.message) }); free(); return; }
    const subs = [];
    try {
      for (const ent of list) {
        if (stopped()) break;
        const p = path.join(dir, ent.name);
        if (ent.isSymbolicLink()) continue;
        if (ent.isDirectory()) { if (!skip(p)) subs.push({ p, node: { n: ent.name, s: 0, a: 0, f: 0, dc: 0, m: 0, d: [], x: [] } }); continue; }
        if (!ent.isFile()) continue;
        let st; try { st = await fs.promises.lstat(p); } catch { continue; }
        if (!st.isFile()) continue;
        const s = st.size, m = st.mtimeMs; let a = alloc(st), c = 0;
        // a hard link (one file, more names): its room on the disk is counted once, at the first name seen
        if (st.nlink > 1 && st.ino) { const id = st.dev + ":" + st.ino; if (linkSeen.has(id)) { a = 0; c = 16; } else linkSeen.add(id); }
        files++; bytes += s; node.s += s; node.a += a; node.f++; if (m > node.m) node.m = m;
        node.x.push(c ? { n: ent.name, s, a, m, c } : { n: ent.name, s, a, m });
        if (s >= bigMin) big.push({ p, s, m });
        keepTop(p, s, a, m);
        const ext = (path.extname(ent.name) || "(none)").toLowerCase().slice(0, 16);
        const e = exts.get(ext) || { s: 0, a: 0, c: 0 }; e.s += s; e.a += a; e.c++; exts.set(ext, e);
        tell(dir);
      }
    } finally { free(); }
    await Promise.all(subs.map(async (c) => { await walk(c.p, c.node); node.s += c.node.s; node.a += c.node.a; node.f += c.node.f; node.dc += c.node.dc + 1; if (c.node.m > node.m) node.m = c.node.m; node.d.push(c.node); }));
    node.d.sort((a, b) => b.s - a.s);
    node.x.sort((a, b) => b.s - a.s);
  }
  // the root may be a drive ("C:\\") or any folder
  let st; try { st = await fs.promises.stat(root); } catch (e) { throw new Error("That folder can't be opened (" + (e.code || e.message) + ")."); }
  if (!st.isDirectory()) throw new Error("That isn't a folder.");
  let how = process.platform === "win32" ? "estimate" : "disk", saved = 0, waste = 0, cFiles = 0, sFiles = 0, links = 0;
  let got = null; if (o.reader) { try { got = await o.reader(root); } catch { got = null; } }
  if (got && got.tree && !stopped()) {
    // the reader gave the whole tree: the lists below come from it (full paths built on the way down)
    how = got.mode || "normal"; const t = got.tree; top.s = t.s; top.a = t.a; top.f = t.f; top.dc = t.dc; top.m = t.m; top.d = t.d; top.x = t.x;
    const st2 = [[top, root]];
    while (st2.length) {
      const [n, dir] = st2.pop(); dirs++;
      for (const x of n.x) {
        const p = path.join(dir, x.n), s = x.s, a = x.a;
        files++; bytes += s; if (s >= bigMin) big.push({ p, s, m: x.m }); keepTop(p, s, a, x.m, x.c);
        const ext = (path.extname(x.n) || "(none)").toLowerCase().slice(0, 16);
        const e = exts.get(ext) || { s: 0, a: 0, c: 0 }; e.s += s; e.a += a; e.c++; exts.set(ext, e);
        if (x.c & 16) links++; else if (a < s) saved += s - a; else waste += a - s;      // a hard link's other name isn't a saving
        if (x.c & 2) cFiles++; if (x.c & 4) sFiles++; if (!x.c) delete x.c;
      }
      for (const d of n.d) st2.push([d, path.join(dir, d.n)]);
    }
  } else {
    await walk(root, top);
    (function room(n) { for (const x of n.x) { if (x.c & 16) links++; else if (x.a < x.s) saved += x.s - x.a; else waste += x.a - x.s; } for (const d of n.d) room(d); })(top);
  }
  if (o.onProgress) o.onProgress({ files, dirs, bytes, at: "" });
  // Find's search list from the same reading (every name, before the tree below is trimmed): no second pass over the disk
  if (o.onFull && !stopped()) { try { await o.onFull(top, how !== "estimate"); } catch {} }
  // what's kept for the tree and the map: anything at least 1/300000 of the whole (a folder's own counts stay exact);
  // the rest of a folder is folded into "more" (with its allocated size and how many files it holds)
  const min = Math.max(1, top.s / 300000);
  (function fold(n) {
    let more = 0, moreA = 0, moreF = 0;
    n.d = n.d.filter((c) => (c.s >= min ? true : ((more += c.s), (moreA += c.a), (moreF += c.f), false)));
    const kept = n.x.filter((x, i) => i < 200 && x.s >= min);
    if (kept.length < n.x.length) { const k = new Set(kept); for (const x of n.x) if (!k.has(x)) { more += x.s; moreA += x.a; moreF++; } }
    n.x = kept; if (more || moreF) { n.more = more; n.moreA = moreA; n.moreF = moreF; }
    for (const c of n.d) fold(c);
  })(top);
  topList.sort((x, y) => y.s - x.s); if (topList.length > 20000) topList.length = 20000;
  big.sort((a, b) => b.s - a.s);
  return { root, tree: top, big: big.slice(0, 5000), top: topList, exts: Object.fromEntries([...exts.entries()].sort((a, b) => b[1].s - a[1].s)),
    files, dirs, bytes, errors, stopped: stopped(), at: Date.now(), room: { exact: how !== "estimate", how, saved, waste, cFiles, sFiles, links } };
}

/* Same-content files: grouped by size first, then by a hash of their first 64 KB, then by a hash of the whole file.
   Only files of minMB or more. onProgress({ step, done, total }). */
async function duplicates(root, o) {
  o = o || {};
  const crypto = require("crypto");
  const minB = Math.max(0.01, Number(o.minMB) || 1) * 1048576;
  const stopped = () => !!(o.stop && o.stop());
  const bySize = new Map(); let seen = 0;
  // hard links: one file with more than one name. Removing a name frees nothing, so a file is listed once, by its first
  // name (the drive and file number say it's the same file; bigint: Windows' file numbers are too big for a plain number)
  const links = new Set(); let linked = 0;
  async function walk(dir) {
    if (stopped()) return;
    let list; try { list = await fs.promises.readdir(dir, { withFileTypes: true }); } catch { return; }
    for (const ent of list) {
      if (stopped()) return;
      const p = path.join(dir, ent.name);
      if (ent.isSymbolicLink()) continue;
      if (ent.isDirectory()) { if (!(o.skip && o.skip(p))) await walk(p); continue; }
      if (!ent.isFile()) continue;
      let st; try { st = await fs.promises.lstat(p, { bigint: true }); } catch { continue; }
      if (Number(st.size) < minB) continue;
      if (st.nlink > 1n && st.ino) { const id = st.dev + ":" + st.ino; if (links.has(id)) { linked++; continue; } links.add(id); }
      seen++; if (o.onProgress && seen % 200 === 0) o.onProgress({ step: "Listing files", done: seen, total: 0 });
      const k = Number(st.size), f = { p, m: Number(st.mtimeMs) }; if (st.nlink > 1n) f.links = Number(st.nlink); const a = bySize.get(k); if (a) a.push(f); else bySize.set(k, [f]);
    }
  }
  await walk(root);
  const cands = [...bySize.entries()].filter(([, a]) => a.length > 1);
  const total = cands.reduce((n, [, a]) => n + a.length, 0); let done = 0;
  const hash = (file, limit) => new Promise((res) => {
    const h = crypto.createHash("sha1"); const s = fs.createReadStream(file, limit ? { start: 0, end: limit - 1 } : {});
    s.on("data", (d) => h.update(d)); s.on("end", () => res(h.digest("hex"))); s.on("error", () => res(null));
  });
  const groups = [];
  for (const [size, list] of cands) {
    if (stopped()) break;
    const head = new Map();
    for (const f of list) { const k = await hash(f.p, 65536); done++; if (o.onProgress) o.onProgress({ step: "Comparing", done, total }); if (!k) continue; const a = head.get(k); if (a) a.push(f); else head.set(k, [f]); }
    for (const same of head.values()) {
      if (same.length < 2) continue;
      if (size <= 65536) { groups.push({ s: size, files: same }); continue; }
      const full = new Map();
      for (const f of same) { if (stopped()) break; const k = await hash(f.p); if (!k) continue; const a = full.get(k); if (a) a.push(f); else full.set(k, [f]); }
      for (const g of full.values()) if (g.length > 1) groups.push({ s: size, files: g });
    }
  }
  groups.sort((a, b) => b.s * (b.files.length - 1) - a.s * (a.files.length - 1));
  return { root, groups: groups.slice(0, 2000), stopped: stopped(), linked };
}

/* The size of one folder (all levels), or of a single file. */
async function sizeOf(p, stop) {
  let s = 0, c = 0;
  async function walk(x) {
    if (stop && stop()) return;
    let st; try { st = await fs.promises.lstat(x); } catch { return; }
    if (st.isSymbolicLink()) return;
    if (st.isFile()) { s += st.size; c++; return; }
    if (!st.isDirectory()) return;
    let list; try { list = await fs.promises.readdir(x); } catch { return; }
    for (const n of list) await walk(path.join(x, n));
  }
  await walk(p);
  return { s, c };
}

module.exports = { scan, duplicates, sizeOf };
