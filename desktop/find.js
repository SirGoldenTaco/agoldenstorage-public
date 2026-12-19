/* aGoldenStorage: Find. A list of every file and folder name on the drives you choose (like Everything / WizFile), kept
 * compressed in the app's own settings folder so it's there the moment the app opens, and searched as you type.
 *   const F = require("./find")(app);
 *   F.status()                         -> { drives: [{ root, count, at, building }], total }
 *   F.build(root, { onProgress, stop }) reads the drive (or folder) and keeps its list (replacing the old one)
 *   F.fromTree(root, tree)             the same list from a Space scan's full tree (no second pass over the disk)
 *   F.search(q, { kind, sort, desc, limit }) -> { total, ms, rows: [{ p, n, s, a, c, m, dir }] }
 *     a: the room it takes on the disk; c: 2 compressed, 4 sparse, 8 kept inside the drive's file table
 *   F.forget(root)                     removes a drive's list
 *   F.watch(on)                        keeps the lists up to date while the app runs (Settings switch)
 * Search words: parts of the name (all of them must be there), "exact words", -left out, a|b (either), * and ?,
 * ext:mp4;mkv, size:>1gb / size:<10mb / size:5mb-1gb, dm:today / yesterday / week / month / year / 2026 / 2026-11,
 * path: (match the whole path instead of the name), folder: / file:, regex:…, case: (upper and lower case matter),
 * alloc:>1gb (room on the disk), saved:>100mb (room compression saves), waste:>1mb (room beyond the size),
 * compressed: / sparse: (only those files).
 * The list is plain names and sizes: nothing in the files is read, and nothing leaves this computer. */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib");

module.exports = function (app) {
  const dir = () => path.join(app.getPath("userData"), "find");
  const fileOf = (root) => path.join(dir(), String(root).replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "").slice(0, 80).toLowerCase() + ".idx.gz");
  // one list per drive: names[i], parent[i] (index, -1 for the top), size[i], mtime[i], isDir[i], alloc[i] (room on the
  // disk), flag[i] (2 compressed, 4 sparse, 8 in the file table); exact: the room is the disk's own, not worked out
  const lists = new Map();      // root -> { root, at, names, parent, size, mtime, isDir, alloc, flag, exact, count }
  const est = (s) => (process.platform === "win32" ? Math.ceil(s / 4096) * 4096 : s);       // a list made before rooms were kept
  const building = new Set();

  function pack(L) {
    if (L.dead) L = compact(L);
    const names = Buffer.from(L.names.join("\0"), "utf8");
    const n = L.count, head = Buffer.alloc(16);
    head.writeUInt32LE(n, 0); head.writeUInt32LE(names.length, 4); head.writeDoubleLE(L.at, 8);
    const rootB = Buffer.from(L.root, "utf8"), rl = Buffer.alloc(4); rl.writeUInt32LE(rootB.length, 0);
    return zlib.gzipSync(Buffer.concat([head, rl, rootB, names, Buffer.from(L.parent.buffer, 0, n * 4), Buffer.from(L.size.buffer, 0, n * 8), Buffer.from(L.mtime.buffer, 0, n * 8), Buffer.from(L.isDir.buffer, 0, n),
      Buffer.from(L.alloc.buffer, 0, n * 8), Buffer.from(L.flag.buffer, 0, n), Buffer.from([L.exact ? 1 : 0])]), { level: 3 });
  }
  function compact(L) {             // the list without the rows that are gone (written to disk that way)
    const map = new Int32Array(L.count).fill(-1), names = [], keep = [];
    for (let i = 0; i < L.count; i++) if (!L.dead[i] && (i === 0 || (L.parent[i] >= 0 && map[L.parent[i]] >= 0))) { map[i] = keep.length; keep.push(i); names.push(L.names[i]); }      // a parent always comes before its children
    const n = keep.length, out = { root: L.root, at: L.at, exact: L.exact, names, count: n, parent: new Int32Array(n), size: new Float64Array(n), mtime: new Float64Array(n), isDir: new Uint8Array(n), alloc: new Float64Array(n), flag: new Uint8Array(n) };
    keep.forEach((i, j) => { out.parent[j] = L.parent[i] >= 0 ? map[L.parent[i]] : -1; out.size[j] = L.size[i]; out.mtime[j] = L.mtime[i]; out.isDir[j] = L.isDir[i]; out.alloc[j] = L.alloc[i]; out.flag[j] = L.flag[i]; });
    return out;
  }
  function unpack(buf) {
    const b = zlib.gunzipSync(buf); let o = 0;
    const n = b.readUInt32LE(0), nl = b.readUInt32LE(4), at = b.readDoubleLE(8); o = 16;
    const rl = b.readUInt32LE(o); o += 4; const root = b.toString("utf8", o, o + rl); o += rl;
    const names = n ? b.toString("utf8", o, o + nl).split("\0") : []; o += nl;
    const copy = (bytes) => { const ab = new ArrayBuffer(bytes); new Uint8Array(ab).set(b.subarray(o, o + bytes)); o += bytes; return ab; };
    const parent = new Int32Array(copy(n * 4)), size = new Float64Array(copy(n * 8)), mtime = new Float64Array(copy(n * 8)), isDir = new Uint8Array(copy(n));
    let alloc, flag, exact = false;
    if (b.length - o >= n * 9 + 1) { alloc = new Float64Array(copy(n * 8)); flag = new Uint8Array(copy(n)); exact = b[o] === 1; }
    else { alloc = new Float64Array(n); for (let i = 0; i < n; i++) alloc[i] = isDir[i] ? 0 : est(size[i]); for (let i = n - 1; i > 0; i--) if (parent[i] >= 0) alloc[parent[i]] += alloc[i]; flag = new Uint8Array(n); }
    return { root, at, names, parent, size, mtime, isDir, alloc, flag, exact, count: n };
  }
  function loadAll() {
    let names = []; try { names = fs.readdirSync(dir()).filter((x) => x.endsWith(".idx.gz")); } catch {}
    for (const f of names) { try { const L = unpack(fs.readFileSync(path.join(dir(), f))); lists.set(L.root, L); } catch {} }
  }
  let loaded = false; const ensure = () => { if (!loaded) { loaded = true; loadAll(); } };      // read on first use, not when the app opens
  function save(L) { try { fs.mkdirSync(dir(), { recursive: true }); const f = fileOf(L.root); fs.writeFileSync(f + ".part", pack(L)); fs.renameSync(f + ".part", f); } catch {} }

  /* ---- reading a drive: every name, its size and last change (links are never followed) */
  async function build(root, o) {
    o = o || {}; root = String(root);
    if (building.has(root)) throw new Error("That drive's list is already being made.");
    building.add(root);
    try {
      // Windows: the app's reader (exact room on the disk, and much faster as administrator)
      if (o.reader) { let got = null; try { got = await o.reader(root); } catch {} if (got && got.tree && !(o.stop && o.stop())) { const r = fromTree(root, got.tree, true); if (o.onProgress) o.onProgress({ count: r.count, at: "" }); return { root, count: r.count, stopped: false }; } }
      let cap = 1 << 16, n = 0;
      let names = [], parent = new Int32Array(cap), size = new Float64Array(cap), mtime = new Float64Array(cap), isDir = new Uint8Array(cap), alloc = new Float64Array(cap);
      const grow = () => { cap *= 2; const p2 = new Int32Array(cap); p2.set(parent); parent = p2; const s2 = new Float64Array(cap); s2.set(size); size = s2; const m2 = new Float64Array(cap); m2.set(mtime); mtime = m2; const d2 = new Uint8Array(cap); d2.set(isDir); isDir = d2; const a2 = new Float64Array(cap); a2.set(alloc); alloc = a2; };
      const add = (name, par, s, m, d, a) => { if (n >= cap) grow(); names.push(name); parent[n] = par; size[n] = s; mtime[n] = m; isDir[n] = d ? 1 : 0; alloc[n] = a || 0; return n++; };
      const skip = o.skip || (() => false), stopped = () => !!(o.stop && o.stop());
      let last = 0; const tell = (at) => { const now = Date.now(); if (o.onProgress && now - last > 300) { last = now; o.onProgress({ count: n, at }); } };
      let running = 0; const waiting = [];
      const slot = () => (running < 48 ? (running++, Promise.resolve()) : new Promise((r) => waiting.push(r)));
      const free = () => { const w = waiting.shift(); if (w) w(); else running--; };
      const top = add(root, -1, 0, 0, true);
      async function walk(d, me) {
        if (stopped()) return;
        let list; await slot();
        try { list = await fs.promises.readdir(d, { withFileTypes: true }); } catch { free(); return; }
        const subs = [];
        try {
          for (const ent of list) {
            if (stopped()) break;
            const p = path.join(d, ent.name);
            if (ent.isSymbolicLink()) continue;
            if (ent.isDirectory()) { if (skip(p)) continue; let m = 0; try { m = (await fs.promises.lstat(p)).mtimeMs; } catch {} subs.push([p, add(ent.name, me, 0, m, true)]); continue; }
            if (!ent.isFile()) continue;
            let st; try { st = await fs.promises.lstat(p); } catch { continue; }
            add(ent.name, me, st.size, st.mtimeMs, false, roomOf(st)); tell(d);
          }
        } finally { free(); }
        await Promise.all(subs.map(([p, i]) => walk(p, i)));
      }
      await walk(root, top);
      // folder sizes: everything inside (children always come after their folder)
      for (let i = n - 1; i > 0; i--) if (parent[i] >= 0) { size[parent[i]] += size[i]; alloc[parent[i]] += alloc[i]; }
      const L = { root, at: Date.now(), names, parent, size, mtime, isDir, alloc, flag: new Uint8Array(cap), exact: process.platform !== "win32", count: n };
      if (!stopped()) { lists.set(root, L); save(L); if (watching) watch(true); }      // a new list is watched too when the switch is on
      if (o.onProgress) o.onProgress({ count: n, at: "" });
      return { root, count: n, stopped: stopped() };
    } finally { building.delete(root); }
  }

  // the room a file takes, from what Node says (Linux: the disk's blocks; Windows: whole 4 KB clusters, worked out)
  const roomOf = (st) => (typeof st.blocks === "number" && st.blocks >= 0 && process.platform !== "win32" ? st.blocks * 512 : est(st.size));

  /* ---- the same list from a Space scan: its full tree (before it's trimmed), every folder and file it read.
     exact: the tree's rooms are the disk's own (the app's reader, or Linux) */
  function fromTree(root, tree, exact) {
    ensure(); root = String(root);
    let cap = 1 << 16, n = 0; const names = [];
    const A = { parent: new Int32Array(cap), size: new Float64Array(cap), mtime: new Float64Array(cap), isDir: new Uint8Array(cap), alloc: new Float64Array(cap), flag: new Uint8Array(cap) };
    const grow = () => { cap *= 2; for (const k of Object.keys(A)) { const B = new A[k].constructor(cap); B.set(A[k]); A[k] = B; } };
    const add = (name, par, sz, m, d, a, c) => { if (n >= cap) grow(); names.push(name); A.parent[n] = par; A.size[n] = sz; A.mtime[n] = m || 0; A.isDir[n] = d ? 1 : 0; A.alloc[n] = a || 0; A.flag[n] = c || 0; return n++; };
    const stack = [[tree, add(root, -1, tree.s || 0, tree.m, true, tree.a)]];
    while (stack.length) {
      const [node, me] = stack.pop();
      for (const f of node.x || []) add(f.n, me, f.s || 0, f.m, false, f.a, f.c);
      for (const d of node.d || []) stack.push([d, add(d.n, me, d.s || 0, d.m, true, d.a)]);
    }
    const L = Object.assign({ root, at: Date.now(), names, exact: exact === undefined ? process.platform !== "win32" : !!exact, count: n }, A);
    lists.set(root, L); save(L); if (watching) watch(true);
    return { root, count: n };
  }

  /* ---- searching */
  const UNITS = { b: 1, kb: 1024, mb: 1048576, gb: 1073741824, tb: 1099511627776 };
  const sizeOf = (t) => { const m = /^(\d+(?:\.\d+)?)(b|kb|mb|gb|tb)?$/i.exec(t); return m ? parseFloat(m[1]) * (UNITS[(m[2] || "b").toLowerCase()] || 1) : NaN; };
  const KINDS = {
    audio: /\.(mp3|m4a|flac|wav|ogg|opus|aac|wma|aiff?|alac)$/i, video: /\.(mp4|mkv|mov|avi|webm|wmv|flv|m4v|ts|mts|m2ts|mpe?g)$/i,
    picture: /\.(jpe?g|png|gif|webp|heic|bmp|tiff?|raw|cr2|nef|arw|dng|psd|svg|avif|ico)$/i, document: /\.(pdf|docx?|xlsx?|pptx?|odt|ods|odp|txt|md|rtf|csv|epub)$/i,
    archive: /\.(zip|rar|7z|tar|gz|bz2|xz|zst|iso|img|cab)$/i, program: /\.(exe|msi|msix|appx|bat|cmd|ps1|apk|appimage|deb|rpm|dll|sys)$/i,
  };
  function dateFrom(t) {
    const now = new Date(), day = 864e5, s = String(t).toLowerCase();
    const start = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime(); };
    if (s === "today") return [start(now), Infinity];
    if (s === "yesterday") return [start(now) - day, start(now)];
    if (s === "week" || s === "thisweek" || s === "lastweek") return [Date.now() - 7 * day, Infinity];
    if (s === "month" || s === "thismonth" || s === "lastmonth") return [Date.now() - 31 * day, Infinity];
    if (s === "year" || s === "thisyear" || s === "lastyear") return [Date.now() - 366 * day, Infinity];
    let m = /^(\d{4})$/.exec(s); if (m) return [new Date(+m[1], 0, 1).getTime(), new Date(+m[1] + 1, 0, 1).getTime()];
    m = /^(\d{4})-(\d{1,2})$/.exec(s); if (m) return [new Date(+m[1], +m[2] - 1, 1).getTime(), new Date(+m[1], +m[2], 1).getTime()];
    m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s); if (m) { const a = new Date(+m[1], +m[2] - 1, +m[3]).getTime(); return [a, a + day]; }
    return null;
  }
  const wildRe = (w, flags) => new RegExp("^" + w.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$", flags);      // * and ? over the whole name
  // the search box's words -> one test per row (name and the row's index, to build the path only when needed)
  function compile(q) {
    const toks = []; String(q || "").replace(/(-?)(\w+:)?"([^"]*)"|(\S+)/g, (_, neg, key, quoted, plain) => { toks.push(quoted !== undefined ? { neg: !!neg, key: key ? key.slice(0, -1).toLowerCase() : "", v: quoted, quoted: true } : { raw: plain }); return ""; });
    const out = { tests: [], path: false, only: "", caseOn: false };
    for (const t of toks) {
      let neg = false, key = "", v;
      if (t.raw !== undefined) { let r = t.raw; if (r.startsWith("-") && r.length > 1) { neg = true; r = r.slice(1); } const m = /^([a-z]+):(.*)$/i.exec(r); if (m && /^(ext|size|alloc|saved|waste|dm|path|folder|file|regex|case|compressed|sparse)$/i.test(m[1])) { key = m[1].toLowerCase(); v = m[2]; } else v = r; }
      else { neg = t.neg; key = t.key; v = t.v; }
      if (key === "case") { out.caseOn = true; if (!v) continue; key = ""; }
      if (key === "path") { out.path = true; if (!v) continue; key = ""; }
      if (key === "folder") { out.only = "dir"; if (!v) continue; key = ""; }
      if (key === "file") { out.only = "file"; if (!v) continue; key = ""; }
      if (key === "compressed" || key === "sparse") { const bit = key === "compressed" ? 2 : 4; out.tests.push({ test: Object.assign((n, i, L) => (L.flag[i] & bit) !== 0, { numeric: true }), neg }); if (!v) continue; key = ""; }
      let test = null;
      if (key === "ext") { const exts = v.toLowerCase().split(/[;,]/).filter(Boolean).map((x) => "." + x.replace(/^\./, "")); test = (name) => { const l = out.caseOn ? name.toLowerCase() : name; return exts.some((e) => l.endsWith(e)); }; test.usesText = true; }
      else if (key === "size" || key === "alloc" || key === "saved" || key === "waste") {
        let m = /^([<>]=?)?(.+?)(?:-(.+))?$/.exec(v.toLowerCase()); if (!m) continue;
        const a = sizeOf(m[2]), b = m[3] ? sizeOf(m[3]) : NaN; if (isNaN(a)) continue;
        const val = key === "size" ? (L, i) => L.size[i] : key === "alloc" ? (L, i) => L.alloc[i] : key === "saved" ? (L, i) => Math.max(0, L.size[i] - L.alloc[i]) : (L, i) => Math.max(0, L.alloc[i] - L.size[i]);
        test = (name, i, L) => { const s = val(L, i); return m[3] ? s >= a && s <= b : m[1] === ">" ? s > a : m[1] === ">=" ? s >= a : m[1] === "<" ? s < a : m[1] === "<=" ? s <= a : s >= a * 0.95 && s <= a * 1.05; };
        test.numeric = true;
      } else if (key === "dm") { const r = dateFrom(v); if (!r) continue; test = (name, i, L) => L.mtime[i] >= r[0] && L.mtime[i] < r[1]; test.numeric = true; }
      else if (key === "regex") { let re; try { re = new RegExp(v, out.caseOn ? "" : "i"); } catch { continue; } test = (name, i, L) => re.test(out.path ? pathOf(L, i) : L.names[i]); test.numeric = true; }
      else {
        const alts = v.split("|").filter(Boolean); if (!alts.length) continue;
        const parts = alts.map((x) => (/[*?]/.test(x) ? { re: wildRe(x, out.caseOn ? "" : "i") } : { s: out.caseOn ? x : x.toLowerCase() }));
        test = (txt) => parts.some((p) => (p.re ? p.re.test(txt) : txt.includes(p.s)));       // txt: the name already lowercased (or as it is, with case:)
        test.usesText = true;
      }
      out.tests.push({ test, neg });
    }
    return out;
  }
  function pathOf(L, i) {
    const parts = []; let c = i;
    while (c > 0) { parts.push(L.names[c]); c = L.parent[c]; }
    const root = L.root.replace(/[\\/]+$/, ""), sep = /^[A-Za-z]:/.test(L.root) || L.root.includes("\\") ? "\\" : "/";
    return (root || sep) + (parts.length ? sep + parts.reverse().join(sep) : "");
  }
  function search(q, o) {
    o = o || {};
    const t0 = Date.now(), C = compile(q), kind = KINDS[o.kind] || null, limit = Math.max(50, Math.min(Number(o.limit) || 1000, 20000));
    const hits = [];
    ensure();
    for (const L of lists.values()) {
      if (!C.caseOn && (!L.lower || L.lower.length < L.count)) L.lower = L.names.map((x) => x.toLowerCase());      // once per list: searching is then a plain compare
      const dead = L.dead;
      for (let i = 1; i < L.count; i++) {
        if (dead && dead[i]) continue;
        const d = L.isDir[i] === 1;
        if (C.only === "dir" && !d) continue; if (C.only === "file" && d) continue;
        if (o.kind === "folder" ? !d : kind ? d || !kind.test(L.names[i]) : false) continue;
        let text = null; const get = () => (text !== null ? text : (text = C.path ? (C.caseOn ? pathOf(L, i) : pathOf(L, i).toLowerCase()) : C.caseOn ? L.names[i] : L.lower[i]));
        let ok = true;
        for (const { test, neg } of C.tests) { const r = test.numeric ? test(L.names[i], i, L) : test(get(), i, L); if (r === neg) { ok = false; break; } }
        if (ok) hits.push([L, i]);
      }
    }
    const k = o.sort || "name", dir = o.desc ? -1 : 1;
    const key = (h) => (k === "size" ? h[0].size[h[1]] : k === "a" ? h[0].alloc[h[1]] : k === "diff" ? h[0].alloc[h[1]] - h[0].size[h[1]] : k === "m" ? h[0].mtime[h[1]] : k === "path" ? pathOf(h[0], h[0].parent[h[1]]).toLowerCase() : h[0].names[h[1]].toLowerCase());
    if (hits.length <= 200000) hits.sort((a, b) => { const x = key(a), y = key(b); return (x < y ? -1 : x > y ? 1 : 0) * dir; });
    const rows = hits.slice(0, limit).map(([L, i]) => ({ p: pathOf(L, i), n: L.names[i], s: L.size[i], a: L.alloc[i], c: L.flag[i], m: L.mtime[i], dir: L.isDir[i] === 1 }));
    return { total: hits.length, ms: Date.now() - t0, rows };
  }

  /* ---- keeping the lists up to date while the app runs: Windows says what changed under each drive; the folders that
     changed are read again a moment later (new names added, gone ones taken out) */
  const watchers = new Map(); let pending = new Map(), timer = 0, watching = false;      // watching: the Settings switch (the first list made after it was turned on was missed: 12-17)
  // children of each folder as linked lists (first child, next sibling): made once, the first time a list is updated
  function kids(L) {
    if (L.first && L.first.length >= L.parent.length) return;
    const cap = L.parent.length; L.first = new Int32Array(cap).fill(-1); L.next = new Int32Array(cap).fill(-1);
    for (let i = L.count - 1; i > 0; i--) { const p = L.parent[i]; if (p >= 0) { L.next[i] = L.first[p]; L.first[p] = i; } }
  }
  function grow(L, need) {
    if (need <= L.parent.length) return; let cap = L.parent.length; while (cap < need) cap *= 2;
    for (const k of ["parent", "size", "mtime", "isDir", "alloc", "flag", "dead", "first", "next"]) { if (!L[k]) continue; const C = L[k].constructor, x = new C(cap); if (k === "first" || k === "next") x.fill(-1); x.set(L[k]); L[k] = x; }
  }
  function bury(L, i) {             // a folder or file that's gone: it and everything under it leave the searches
    if (!L.dead || L.dead.length < L.parent.length) { const x = new Uint8Array(L.parent.length); if (L.dead) x.set(L.dead); L.dead = x; }
    const todo = [i]; while (todo.length) { const c = todo.pop(); L.dead[c] = 1; for (let k = L.first[c]; k >= 0; k = L.next[k]) todo.push(k); }
  }
  function refreshDir(L, full) {
    kids(L);
    const rel = path.relative(L.root, full); if (rel.startsWith("..")) return false;
    let cur = 0;
    for (const part of rel ? rel.split(/[\\/]/) : []) {
      let found = -1; for (let k = L.first[cur]; k >= 0; k = L.next[k]) if (!(L.dead && L.dead[k]) && L.names[k] === part) { found = k; break; }
      if (found < 0) return false; cur = found;
    }
    let list; try { list = fs.readdirSync(full, { withFileTypes: true }); } catch { return false; }
    const have = new Map(); for (let k = L.first[cur]; k >= 0; k = L.next[k]) if (!(L.dead && L.dead[k])) have.set(L.names[k], k);
    const now = new Set(list.map((e) => e.name));
    for (const [name, k] of have) if (!now.has(name)) bury(L, k);
    for (const ent of list) {
      if (ent.isSymbolicLink()) continue;
      let st; try { st = fs.lstatSync(path.join(full, ent.name)); } catch { continue; }
      const k0 = have.get(ent.name);
      if (k0 !== undefined) { if (!st.isDirectory() && (L.size[k0] !== st.size || L.mtime[k0] !== st.mtimeMs)) { L.size[k0] = st.size; L.mtime[k0] = st.mtimeMs; L.alloc[k0] = roomOf(st); L.flag[k0] = 0; } continue; }     // still there: new size and date
      grow(L, L.count + 1);
      const i = L.count++; L.names[i] = ent.name; if (L.lower) L.lower[i] = ent.name.toLowerCase();
      L.parent[i] = cur; L.size[i] = st.isDirectory() ? 0 : st.size; L.mtime[i] = st.mtimeMs; L.isDir[i] = st.isDirectory() ? 1 : 0; L.alloc[i] = st.isDirectory() ? 0 : roomOf(st); L.flag[i] = 0;
      L.next[i] = L.first[cur]; L.first[cur] = i; L.first[i] = -1;
    }
    return true;
  }
  function watch(on) {
    ensure(); watching = !!on;
    for (const w of watchers.values()) { try { w.close(); } catch {} } watchers.clear();
    if (!on) return;
    for (const L of lists.values()) {
      try {
        const w = fs.watch(L.root, { recursive: true, persistent: false }, (_ev, f) => {
          if (!f) return; const full = path.join(L.root, String(f)); pending.set(path.dirname(full), L);
          clearTimeout(timer); timer = setTimeout(flush, 2000); if (timer.unref) timer.unref();
        });
        w.on("error", () => {}); watchers.set(L.root, w);
      } catch {}
    }
  }
  // 12-17 sweep: the lists changed since the last write are kept across flushes (a second drive's change used to drop the
  // first one's from the write), and a list that was forgotten or made again meanwhile is never written back over it
  let saveT = 0; const unsaved = new Set();
  const current = (L) => lists.get(L.root) === L;
  function flush() {
    const todo = pending; pending = new Map();
    for (const [d, L] of todo) { if (current(L) && refreshDir(L, d)) unsaved.add(L); }
    clearTimeout(saveT); saveT = setTimeout(() => { for (const L of unsaved) if (current(L)) { L.at = Date.now(); save(L); } unsaved.clear(); }, 60000); if (saveT.unref) saveT.unref();       // written back once things calm down
  }

  return {
    status: () => (ensure(), { drives: [...lists.values()].map((L) => ({ root: L.root, count: L.count, at: L.at, exact: !!L.exact })).concat([...building].filter((r) => !lists.has(r)).map((r) => ({ root: r, count: 0, at: 0 }))).map((d) => Object.assign(d, { building: building.has(d.root) })), total: [...lists.values()].reduce((a, L) => a + L.count, 0), watching: watchers.size > 0 }),
    build, fromTree, search, watch, loaded: () => loaded,
    forget: (root) => { ensure(); root = String(root); const w = watchers.get(root); if (w) { try { w.close(); } catch {} watchers.delete(root); } for (const [d, L] of pending) if (L.root === root) pending.delete(d); lists.delete(root); try { fs.rmSync(fileOf(root), { force: true }); } catch {} return true; },
  };
};
