/* aGoldenStorage: reading a drive with the app's reader (native\agsread.exe, helper/AgsRead.cs), Windows only.
 *   normal: any user; Windows gives each folder's list with the room each file really takes on the disk
 *   fast:   administrator, whole NTFS drives; NTFS's own file table is read directly (a whole drive in seconds)
 * Both give the exact room on the disk: compression, sparse files, and small files kept inside the file table (no room).
 *   const R = require("./reader");
 *   R.available()                                   -> true when the reader is there (Windows, built app)
 *   await R.tree(root, { mode, skip, onProgress, stop })  -> { tree, mode } (the same tree as the app's own reading)
 *                                                      or null (no reader, or it couldn't: the app reads it its usual way)
 * tree nodes: { n, s, a, f, dc, m, d: [folders], x: [files { n, s, a, m, c }] }, c: 2 compressed, 4 sparse, 8 in the table,
 *   16 another name of a file already counted (hard link: a = 0, its room counts once) */
"use strict";
const path = require("path"), fs = require("fs"), { spawn } = require("child_process");

function exe() {
  if (process.platform !== "win32") return "";
  // run from C:\Users\<you>\aGolden\aGoldenStorage\bin (copied there and checked by its SHA-256), never from Temp
  try { const p = require("./home").helper(path.join("native", "agsread.exe")); if (p) return p; } catch {}
  const dev = path.join(__dirname, "native", "agsread.exe");
  return !require("electron").app.isPackaged && fs.existsSync(dev) ? dev : "";
}
const isDrive = (p) => /^[a-z]:\\?$/i.test(String(p));

/* runs the reader; every line becomes an entry. Resolves { ok, mode, err, rows } */
function run(args, o) {
  return new Promise((done) => {
    const ids = [], par = [], fl = [], sz = [], al = [], mt = [], nm = [];
    let pr; try { pr = spawn(exe(), args, { windowsHide: true, stdio: ["ignore", "pipe", "ignore"] }); } catch (e) { done({ ok: false, err: String(e.message || e) }); return; }
    let buf = "", head = "", err = "", ended = false, stopT = null;
    if (o.stop) stopT = setInterval(() => { if (o.stop()) { try { pr.kill(); } catch {} } }, 300);
    pr.stdout.setEncoding("utf8");
    pr.stdout.on("data", (d) => {
      buf += d; let i, from = 0;
      while ((i = buf.indexOf("\n", from)) >= 0) {
        const line = buf.slice(from, i); from = i + 1;
        if (line.charCodeAt(0) >= 48 && line.charCodeAt(0) <= 57) {
          const t = line.split("\t"); if (t.length < 7) continue;
          ids.push(+t[0]); par.push(+t[1]); fl.push(+t[2]); sz.push(+t[3]); al.push(+t[4]); mt.push(+t[5]); nm.push(t.length > 7 ? t.slice(6).join("\t") : t[6]);
        } else if (line.startsWith("p ")) { if (o.onProgress) o.onProgress({ files: +line.slice(2), dirs: 0, bytes: 0, at: o.mode === "fast" ? "reading the drive's file table" : "" }); }
        else if (line.startsWith("ok ")) head = line;
        else if (line.startsWith("end ")) ended = true;
        else if (line.startsWith("error ")) err = line.slice(6);
      }
      buf = buf.slice(from);
    });
    pr.on("error", (e) => { err = err || String(e.message || e); });
    pr.on("close", (code) => {
      if (stopT) clearInterval(stopT);
      done(code === 0 && ended && head ? { ok: true, rows: { ids, par, fl, sz, al, mt, nm } } : { ok: false, err: err || (o.stop && o.stop() ? "stopped" : "the reader stopped (" + code + ")") });
    });
  });
}

/* the entries -> the folder tree (folder sizes, files, folders and newest change added up from the bottom) */
function build(root, R) {
  const n = R.ids.length;
  const top = { n: root, s: 0, a: 0, f: 0, dc: 0, m: R.mt[0] || 0, d: [], x: [] };
  const node = new Map(); node.set(R.ids[0], top);
  // folders first (any order: a folder's parent may come later in the file table)
  for (let i = 1; i < n; i++) if (R.fl[i] & 1) node.set(R.ids[i], { n: R.nm[i], s: 0, a: 0, f: 0, dc: 0, m: R.mt[i] || 0, d: [], x: [] });
  for (let i = 1; i < n; i++) {
    const p = node.get(R.par[i]); if (!p) continue;                  // its folder isn't listed (left out, or no access)
    if (R.fl[i] & 1) { const me = node.get(R.ids[i]); if (me !== p) p.d.push(me); }
    else p.x.push({ n: R.nm[i], s: R.sz[i], a: R.al[i], m: R.mt[i] || 0, c: R.fl[i] & 30 });
  }
  // add up from the bottom (no recursion: a deep drive can't overflow the stack)
  const order = [], st = [top]; while (st.length) { const c = st.pop(); order.push(c); for (const d of c.d) st.push(d); }
  for (let k = order.length - 1; k >= 0; k--) {
    const c = order[k];
    for (const x of c.x) { c.s += x.s; c.a += x.a; c.f++; if (x.m > c.m) c.m = x.m; }
    for (const d of c.d) { c.s += d.s; c.a += d.a; c.f += d.f; c.dc += d.dc + 1; if (d.m > c.m) c.m = d.m; }
    c.d.sort((p, q) => q.s - p.s); c.x.sort((p, q) => q.s - p.s);
  }
  return top;
}

exports.available = () => !!exe();
exports.isDrive = isDrive;
/* every drive as Windows describes it (the reader's "drives" mode: any user, reads nothing on the drives themselves):
 * [{ path "E:\\", label, total, free, kind: disk|removable|network|cd, fs: "FAT32"…, fat }] or null when the reader isn't there */
exports.drives = () => new Promise((done) => {
  const x = exe(); if (!x) { done(null); return; }
  require("child_process").execFile(x, ["drives"], { windowsHide: true, timeout: 20000, encoding: "utf8" }, (err, out) => {
    const lines = String(out || "").split(/\r?\n/);
    if (err || lines[0] !== "ok drives") { done(null); return; }
    done(lines.filter((l) => l.startsWith("d\t")).map((l) => { const t = l.split("\t"); return { path: t[1], label: t[2] || "", total: +t[3], free: +t[4], kind: { 2: "removable", 3: "disk", 4: "network", 5: "cd" }[t[5]] || "disk", fs: t[6] || "", fat: /^FAT/i.test(t[6] || "") }; }).filter((d) => d.total > 0));
  });
});
exports.tree = async (root, o) => {
  o = o || {}; if (!exe()) return null;
  const skip = o.skip || [];
  let mode = o.mode === "fast" && isDrive(root) ? "fast" : "normal";
  let r = mode === "fast" ? await run(["mft", root.replace(/\\$/, "")].concat(skip), Object.assign({}, o, { mode })) : null;
  if (r && !r.ok && !(o.stop && o.stop())) { o.note && o.note("fast reading didn't work (" + r.err + "): read the usual way"); mode = "normal"; r = null; }
  if (!r) r = await run(["walk", root].concat(skip), Object.assign({}, o, { mode }));
  if (!r.ok) { o.note && o.note("the reader couldn't read it (" + r.err + ")"); return null; }
  return { tree: build(root, r.rows), mode, count: r.rows.ids.length };
};
