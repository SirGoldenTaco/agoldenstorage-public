/*
 * aGoldenStorage for Windows (and Linux): what takes room on this computer, and cleaning it up.
 *   scan.js    reading a drive or folder, adding up sizes; same-content files
 *   clean.js   junk (caches, leftovers) and orphans (what uninstalled programs and games left behind)
 * The window (web/index.html, the same page as the Android app) shows it all. Nothing is ever removed without the list
 * of what was chosen: junk is emptied in place, the rest goes to the Recycle Bin (or for good, if Settings says so).
 */
// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const { app, BrowserWindow, ipcMain, shell, dialog } = require("electron");
require("electron").app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google when the app opens
const clipboard = require("./clip");      // the clipboard the same way on every Electron version (await it)

// Ctrl + / Ctrl - / Ctrl 0 change the text size (each aGolden page handles it), instead of Electron's own zoom
app.on("web-contents-created", (_e, wc) => {
  wc.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) {
      e.preventDefault();
      wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(() => {});
    }
  });
});

const fs = require("fs");
const os = require("os");
const path = require("path");
const tx = (s) => { try { return require("./i18n-main").t(s); } catch { return s; } };      // Windows' own dialogs in the app's language
const { spawn, execFile } = require("child_process");
const S = require("./scan"), C = require("./clean");
let FIND = null; const F = () => FIND || (FIND = require("./find")(app));      // Find: the search lists (made on first use)
// Settings → Danger zone → Uninstall keeps the settings folder: its pop-up says the search lists stay with it (Reset and "delete its settings" remove them)
require("./danger").note("The search lists (Find: the names of every file on the drives you listed) are in that settings folder, so they stay too.");

const APP = "aGoldenStorage";
const RELEASES = "https://github.com/SirGoldenTaco/agoldenstorage-public/releases/latest";
const EXE_NAME = process.platform === "linux" ? "aGoldenStorage.AppImage" : "aGoldenStorage.exe";          // the file to download from a release
const WIN = process.platform === "win32";

let exeAssetUrl = null;
let win = null;

require("./home").setup();      // everything in C:\Users\<you>\aGolden\<app> (Settings, Files, bin), wherever the .exe is; the old settings folder is moved there once
require("./backup").setup();      // Backup: the save icon next to Settings (kit backup.js)
if (!require("./single").claim(app, "aGoldenStorage")) return;      // one copy at a time: a second one offers to show or force-close the open one
app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });      // also brings it back from the tray

function createWindow() {
  win = new BrowserWindow({ ...require("./frame").opts(),
    width: 1280, height: 960, minWidth: 380, minHeight: 500, title: APP, autoHideMenuBar: true, backgroundColor: "#14161a",
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(win.webContents.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault(); if (/^https?:\/\//.test(url)) shell.openExternal(url); });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  require("./tray").attach(win, { name: "aGoldenStorage", ui: { row: "sw", spots: [["#winCard", "append"]] } });   // the tray and start switches
}

ipcMain.handle("app-version", () => app.getVersion());

/* ------------------------------------------------------------------ the drives */
function drives() {
  return new Promise((res) => {
    if (WIN) {
      // every drive letter that answers (Node's own statfs: no other program is started)
      const list = [];
      for (const L of "CDEFGHIJKLMNOPQRSTUVWXYZAB") { const p = L + ":\\"; try { const st = fs.statfsSync(p); if (st.blocks > 0) list.push({ path: p, label: "", total: st.blocks * st.bsize, free: st.bavail * st.bsize, kind: "disk" }); } catch {} }
      res(list);
    } else {
      // Linux: the real disks (no memory or system file systems); at least the one holding the home folder
      const one = (p, label) => { try { const st = fs.statfsSync(p); return { path: p, label, total: st.blocks * st.bsize, free: st.bavail * st.bsize, kind: "disk" }; } catch { return null; } };
      const fallback = () => [one("/", "System")].filter(Boolean);
      execFile("df", ["-B1", "--output=target,size,avail,fstype"], { timeout: 20000 }, (err, out) => {
        const seen = new Set();
        const list = String(out || "").split("\n").slice(1).map((l) => l.trim().split(/\s+/))
          .filter((a) => a.length >= 4 && /^(ext\d|btrfs|xfs|zfs|ntfs|ntfs3|fuseblk|vfat|exfat|f2fs)$/.test(a[3]) && !/^\/(boot|snap|opt)\b/.test(a[0]) && !seen.has(a[0]) && seen.add(a[0]))
          .map((a) => ({ path: a[0], label: a[0] === "/" ? "System" : path.basename(a[0]), total: +a[1], free: +a[2], kind: "disk" }));
        res(list.length ? list : fallback());
      });
    }
  });
}
// whether the app runs as administrator (some junk on Windows needs it)
let adminCache = null;
function isAdmin() {
  if (!WIN) return Promise.resolve(typeof process.getuid === "function" && process.getuid() === 0);
  if (adminCache !== null) return Promise.resolve(adminCache);
  return new Promise((res) => execFile("net.exe", ["session"], { windowsHide: true, timeout: 10000 }, (err) => res((adminCache = !err))));
}

/* ------------------------------------------------------------------ long jobs (scans, duplicates, junk, orphans), one of each kind at a time */
const jobs = new Map();
function job(e, kind, run) {
  const old = jobs.get(kind); if (old) old.stop = true;
  const me = { stop: false }; jobs.set(kind, me);
  const say = (p) => { try { e.sender.send("st-progress", kind, p); } catch {} };
  return Promise.resolve().then(() => run(me, say)).then((r) => ({ ok: true, r, stopped: me.stop }), (err) => ({ ok: false, error: String(err.message || err) }))
    .finally(() => { if (jobs.get(kind) === me) jobs.delete(kind); });
}
// folders a scan of a whole drive skips by itself: what Windows keeps for itself and can't be cleaned from here
const SKIP_WIN = /^[a-z]:\\(\$recycle\.bin|system volume information|\$windows\.~bt|\$windows\.~ws|recovery|config\.msi)$/i;
const skipFor = () => (WIN ? (p) => SKIP_WIN.test(p) : (p) => /^\/(proc|sys|dev|run|tmp\/\.X11-unix)$/.test(p));

/* The last scan of each drive or folder is kept (compressed) in this app's own settings folder, so the Space tab shows it
   right away the next time the app opens; Scan again brings it up to date. Settings → Forget the saved scans removes them. */
const zlib = require("zlib");
const scansDir = () => path.join(app.getPath("userData"), "scans");
const scanFile = (root) => path.join(scansDir(), String(root).replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "").slice(0, 80).toLowerCase() + ".json.gz");
function keepScan(r) {
  if (!r || r.stopped || !r.tree) return;
  try { fs.mkdirSync(scansDir(), { recursive: true }); const f = scanFile(r.root); fs.writeFileSync(f + ".part", zlib.gzipSync(Buffer.from(JSON.stringify(r)), { level: 4 })); fs.renameSync(f + ".part", f);
    writeMeta(f, r); } catch {}
}
// beside each kept scan, a few words about it (which drive or folder, when, how much), so the list of scans is read
// without opening each one
const metaOf = (f) => f.replace(/\.json\.gz$/, ".meta.json");
function writeMeta(f, r) { try { fs.writeFileSync(metaOf(f), JSON.stringify({ root: r.root, at: r.at, files: r.files, bytes: r.bytes })); } catch {} }
function readMeta(f) {
  try { return JSON.parse(fs.readFileSync(metaOf(f), "utf8")); } catch {}
  // a scan kept before these notes existed: read once, and the note written for next time
  try { const r = JSON.parse(zlib.gunzipSync(fs.readFileSync(f)).toString("utf8")); writeMeta(f, r); return { root: r.root, at: r.at, files: r.files, bytes: r.bytes }; } catch { return null; }
}
function savedScans() {
  let list = []; try { list = fs.readdirSync(scansDir()).filter((n) => n.endsWith(".json.gz")); } catch {}
  return list.map((n) => { const f = path.join(scansDir(), n); try { const st = fs.statSync(f), m = readMeta(f) || {}; return { file: n, root: m.root || "", at: m.at || st.mtimeMs, files: m.files || 0, bytes: m.bytes || 0, size: st.size }; } catch { return null; } })
    .filter(Boolean).sort((a, b) => b.at - a.at);
}
/* Windows: the app's reader (reader.js), which gives the exact room each file takes on the disk (compression, sparse
   files, tiny files kept in the file table). read "fast" (Settings, administrator only): a whole NTFS drive's file table
   is read directly; otherwise folder by folder. null: not on Windows, or the reader isn't there (the usual reading). */
async function readerFor(read, me, say) {
  const R = require("./reader"); if (!WIN || !R.available()) return null;
  const fast = read === "fast" && (await isAdmin());
  return (r0) => R.tree(r0, { mode: fast ? "fast" : "normal", stop: () => me.stop, onProgress: say,
    skip: R.isDrive(r0) ? ["$Recycle.Bin", "System Volume Information", "$WINDOWS.~BT", "$WINDOWS.~WS", "Recovery", "Config.Msi"] : [] });
}
const calls = {
  savedScans: async () => savedScans(),
  // the newest kept scan (or the one of `root`): the whole result, as the scan gave it
  loadScan: async (_e, a) => {
    const name = a && a.root ? path.basename(scanFile(a.root)) : (savedScans()[0] || {}).file; if (!name) return null;
    try { return JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(scansDir(), path.basename(name)))).toString("utf8")); } catch { return null; }
  },
  // one kept scan (a drive or folder you don't want listed any more)
  forgetScan: async (_e, a) => { const f = path.join(scansDir(), path.basename(scanFile(String((a && a.root) || "")))); try { fs.rmSync(f, { force: true }); fs.rmSync(metaOf(f), { force: true }); } catch {} return true; },
  forgetScans: async () => { try { fs.rmSync(scansDir(), { recursive: true, force: true }); } catch {} return true; },
  info: async () => ({ platform: WIN ? "windows" : process.platform === "darwin" ? "mac" : "linux", drives: await drives(), home: os.homedir(), admin: await isAdmin(), exact: !WIN || require("./reader").available(),
    downloads: app.getPath("downloads"), user: os.userInfo().username }),
  drives: async () => drives(),
  scan: (e, a) => job(e, "scan", async (me, say) => {
    const root = String(a.path || os.homedir());
    // a.findList: the same reading also makes Find's search list of that drive or folder (Settings → Find)
    // Windows: the app's reader gives the exact room each file takes (compression, sparse files, tiny files kept in the
    // file table); a.read "fast" reads a whole NTFS drive's file table directly (administrator only), else folder by folder
    const reader = await readerFor(a.read, me, say);
    const r = await S.scan(root, { bigMB: a.bigMB || 25, stop: () => me.stop, skip: skipFor(), onProgress: say, reader, onFull: a.findList ? (t, exact) => F().fromTree(root, t, exact) : null });
    keepScan(r); return r;
  }),
  // Find: search lists of names (on this computer only, in the settings folder), searched as you type
  findStatus: async () => F().status(),
  findSearch: async (_e, a) => F().search(String(a.q || ""), { kind: a.kind, sort: a.sort, desc: !!a.desc, limit: a.limit }),
  findBuild: (e, a) => job(e, "find", async (me, say) => F().build(String(a.path), { stop: () => me.stop, skip: skipFor(), reader: await readerFor(a.read, me, (p) => say({ count: p.files, at: p.at })), onProgress: say })),
  findForget: async (_e, a) => F().forget(String(a.root || "")),
  findForgetAll: async () => { for (const d of F().status().drives) F().forget(d.root); return true; },
  findWatch: async (_e, a) => { F().watch(!!a.on); return F().status(); },
  dupes: (e, a) => job(e, "dupes", (me, say) => S.duplicates(String(a.path || os.homedir()), { minMB: a.minMB || 1, stop: () => me.stop, skip: skipFor(), onProgress: say })),
  junk: (e) => job(e, "junk", () => C.junkList()),
  junkClean: (e, a) => job(e, "junkClean", () => C.junkClean((a.ids || []).map(String))),
  junkFiles: (e, a) => job(e, "junkFiles", () => C.junkFiles(String(a.id || ""), a.max)),
  // whole places (ids) and, for the places whose list was opened, only the ticked files ({ id: [paths] })
  junkCleanPick: (e, a) => job(e, "junkClean", async () => {
    const t = await C.junkClean((a.ids || []).map(String)); const all = { freed: t.freed, removed: t.removed, failed: t.failed };
    for (const [id, files] of Object.entries(a.files || {})) { const r = await C.junkCleanFiles(String(id), Array.isArray(files) ? files.map(String) : [], a.toBin ? (f) => shell.trashItem(f) : null); all.freed += r.freed; all.removed += r.removed; all.failed += r.failed; }
    return all;
  }),
  orphans: (e, a) => job(e, "orphans", (me, say) => C.orphans({ recentToo: !!a.recentToo, stop: () => me.stop, say })),
  oldDownloads: async (_e, a) => C.oldDownloads(+a.days || 30, app.getPath("downloads")),
  stop: async (_e, a) => { const j = jobs.get(String(a.kind)); if (j) j.stop = true; return true; },
  sizeOf: async (_e, a) => S.sizeOf(String(a.path)),
  pickFolder: async () => { const r = await dialog.showOpenDialog(win, { title: tx("Choose a folder"), properties: ["openDirectory"] }); return { path: r.canceled ? "" : r.filePaths[0] || "" }; },
  list: async (_e, a) => {          // one folder's own content (for "look inside" before removing)
    const p = String(a.path), out = [];
    for (const ent of fs.readdirSync(p, { withFileTypes: true }).slice(0, 500)) { let st = null; try { st = fs.lstatSync(path.join(p, ent.name)); } catch {} out.push({ n: ent.name, dir: ent.isDirectory(), s: st ? st.size : 0, m: st ? st.mtimeMs : 0 }); }
    return out;
  },
  // removing: to the Recycle Bin (the default), or for good. Only full paths the page got from a scan or a list.
  // Duplicates → Replace with hard links: each ticked copy becomes another name of the copy that's kept (same drive
  // only). Checked first: both still plain files, the same size, byte for byte the same. A new name is made beside the
  // ticked copy, then takes its place in one step (the ticked copy's own data is then gone, not in the Recycle Bin).
  hardlink: async (_e, a) => {
    const out = { done: [], failed: [], freed: 0 };
    const same = async (x, y, n) => {          // byte for byte, 1 MB at a time
      const fx = await fs.promises.open(x, "r"), fy = await fs.promises.open(y, "r");
      try { const bx = Buffer.alloc(1 << 20), by = Buffer.alloc(1 << 20);
        for (let at = 0; at < n;) { const [rx, ry] = await Promise.all([fx.read(bx, 0, bx.length, at), fy.read(by, 0, by.length, at)]);
          if (rx.bytesRead !== ry.bytesRead || !rx.bytesRead || bx.compare(by, 0, ry.bytesRead, 0, rx.bytesRead) !== 0) return false; at += rx.bytesRead; }
        return true; } finally { await fx.close(); await fy.close(); }
    };
    for (const it of (a.pairs || []).slice(0, 5000)) {
      const p = String(it.p || ""), keep = String(it.keep || "");
      try {
        if (!path.isAbsolute(p) || !path.isAbsolute(keep) || path.parse(p).root === p || p === keep) throw new Error("Not allowed");
        const sp = await fs.promises.lstat(p, { bigint: true }), sk = await fs.promises.lstat(keep, { bigint: true });
        if (!sp.isFile() || !sk.isFile()) throw new Error("not a plain file any more");
        if (sp.dev === sk.dev && sp.ino === sk.ino && sp.ino !== 0n) throw new Error("already the same file");
        if (sp.dev !== sk.dev) throw new Error("on another drive than the copy that's kept (hard links stay on one drive)");
        if (sp.size !== sk.size || !(await same(p, keep, Number(sp.size)))) throw new Error("not the same as the copy that's kept any more");
        const tmp = path.join(path.dirname(p), "." + path.basename(p).slice(0, 60) + ".aglink-" + process.pid + "-" + Date.now().toString(36));
        try { await fs.promises.link(keep, tmp); }
        catch (err) { throw new Error(/EPERM|ENOTSUP|EOPNOTSUPP|EXDEV/.test(String(err.code)) ? "this drive can't keep hard links (NTFS or a Linux drive can)" : String(err.code || err.message || err)); }
        try { await fs.promises.rename(tmp, p); } catch (err) { try { await fs.promises.unlink(tmp); } catch {} throw err; }
        out.done.push(p); if (sp.nlink <= 1n) out.freed += Number(sp.size);
      } catch (err) { out.failed.push({ p, e: String(err.message || err.code || err) }); }
    }
    return out;
  },
  remove: async (_e, a) => {
    const out = { done: [], failed: [], freed: 0 }, keepAlways = require("./keepalways");
    for (const p0 of (a.paths || []).slice(0, 5000)) {
      const p = String(p0); if (keepAlways(p)) { out.failed.push({ p, e: "Not allowed" }); continue; }
      let size = 0; try { size = (await S.sizeOf(p)).s; } catch {}
      try { if (a.forGood) await fs.promises.rm(p, { recursive: true, force: false }); else await shell.trashItem(p); out.done.push(p); out.freed += size; }
      catch (err) { out.failed.push({ p, e: String(err.code || err.message || err) }); }
    }
    return out;
  },
  open: async (_e, a) => shell.openPath(String(a.path)),
  show: async (_e, a) => { shell.showItemInFolder(String(a.path)); return true; },
  copyText: async (_e, a) => { await clipboard.writeText(String(a.text || "")); return true; },
};
/* the Split tab (desktop/split.js; the work is in splitcore.js) */
Object.assign(calls, require("./split")(app, shell, dialog, () => win, job));
ipcMain.handle("st", async (e, name, args) => {
  const f = calls[name]; if (!f) throw new Error("Unknown call " + name);
  return f(e, args || {});
});

/* ------------------------------------------------------------------ updates from the GitHub release */
const parts = (v) => String(v).replace(/^v/, "").split(".").map((x) => parseInt(x, 10) || 0);
function newer(a, b) { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; }
ipcMain.handle("update-check", async () => {
  const current = app.getVersion(), page = RELEASES;
  // the newest version from where the release page's address points (not counted against GitHub's hourly limit)
  try {
    const res = await fetch(page, { redirect: "manual", headers: { "User-Agent": "aGoldenStorage" } });
    if (res.status === 429) return { ok: false, error: "rate-limit", reset: Math.floor(Date.now() / 1000) + (Number(res.headers.get("retry-after")) || 3600), current };
    const loc = res.headers.get("location") || "", v = /\/releases\/tag\/v?([^/?#]+)$/.exec(loc);
    if (!v) return { ok: false, error: res.status === 404 || /\/releases\/?$/.test(loc) ? "http-404" : "http-" + res.status, current };
    const latest = v[1];
    exeAssetUrl = page.replace(/\/releases\/latest$/, "/releases/download/v" + latest + "/" + EXE_NAME);          // the plain download link (not counted either)
    return { ok: true, current, latest, available: newer(latest, current) };
  } catch { return { ok: false, error: "network", current }; }
});
ipcMain.handle("update-install", async (e) => {
  const target = require("./self").file();
  if (!target) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  try {
    let res = await fetch(exeAssetUrl, { headers: { "User-Agent": "aGoldenStorage" }, redirect: "manual" });          // the plain download link: no key, not counted
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0;
    const tmp = path.join(os.tmpdir(), APP + "-update.exe");
    // a full disk is said as such, not as "network" (12-17 sweep): checked before the download, and caught while writing
    if (total && diskFree(os.tmpdir()) < total + 20 * 1024 * 1024) return { ok: false, error: "disk-full", drive: driveOf(os.tmpdir()) };
    const out = fs.createWriteStream(tmp);
    let writeErr = null;
    out.on("error", (er) => { writeErr = er; });         // without this a write error crashed the app instead of failing the update
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      if (writeErr) throw writeErr;
      out.write(Buffer.from(value)); done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err || writeErr ? j(err || writeErr) : r())));
    // the whole program or nothing (12-17 sweep): a dropped connection must never copy a cut-off file over the app
    { let sz = -1, mz = ""; try { sz = fs.statSync(tmp).size; const fd = fs.openSync(tmp, "r"), b = Buffer.alloc(2); fs.readSync(fd, b, 0, 2, 0); fs.closeSync(fd); mz = b.toString("latin1"); } catch {}
      if (sz <= 0 || (total && sz !== total) || mz !== (process.platform === "linux" ? "\x7fE" : "MZ")) { try { fs.rmSync(tmp, { force: true }); } catch {} return { ok: false, error: "incomplete" }; } }
    if (/[%^&|<>!"]/.test(target) || /[%^&|<>!"]/.test(os.tmpdir())) return { ok: false, error: "odd-path" };      // these break the update script
    if (process.platform === "linux") {           // a new file next to the AppImage, renamed over it, then started
      const next = target + ".new"; fs.copyFileSync(tmp, next); fs.chmodSync(next, 0o755); fs.renameSync(next, target); try { fs.unlinkSync(tmp); } catch {}
      spawn(target, [], { detached: true, stdio: "ignore" }).unref(); setTimeout(() => app.quit(), 300); return { ok: true };
    }
    const script = path.join(os.tmpdir(), APP + "-update.cmd");
    fs.writeFileSync(script, ["@echo off", "title Updating " + APP + "...", "echo Updating " + APP + ": waiting for it to close, then putting the new version in place.", "set tries=0", ":wait", "timeout /t 1 /nobreak >nul",
      `copy /y "${tmp}" "${target}" >nul 2>&1 && goto run`, "set /a tries+=1", "if %tries% lss 60 goto wait", "exit /b 1",
      ":run", `start "" "${target}"`, `del "${tmp}"`, 'del "%~f0"'].join("\r\n"));
    spawn("cmd.exe", ["/c", script], { detached: true, stdio: "ignore", windowsHide: false }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch (er) {
    if (isDiskFull(er)) { try { fs.rmSync(path.join(os.tmpdir(), APP + "-update.exe"), { force: true }); } catch {} return { ok: false, error: "disk-full", drive: driveOf(os.tmpdir()) }; }
    return { ok: false, error: er && er.code && !/^(ECONN|ENOTFOUND|ETIMEDOUT|EAI_|UND_ERR)/.test(er.code) && er.syscall ? "file:" + er.code : "network" };
  }
});
// free space where the update is downloaded (Infinity when it can't be read: then the write itself tells)
function diskFree(dir) { try { const s = fs.statfsSync(dir); return s.bavail * s.bsize; } catch { return Infinity; } }
const driveOf = (dir) => (/^[A-Za-z]:/.exec(String(dir)) || [""])[0].toUpperCase();
const isDiskFull = (er) => !!er && (er.code === "ENOSPC" || er.code === "EDQUOT" || /ENOSPC|no space left|not enough space/i.test(String(er.message || "")));

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
