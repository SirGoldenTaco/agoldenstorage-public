/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* aGolden kit: Backup. A copy of the app's settings in the places the person picks, and bringing one back.
 *   require("./backup").setup();      in main.js, right after require("./home").setup()
 *   preload.js: contextBridge.exposeInMainWorld("agBackup", …)   (kit/backup-preload.txt)
 *   the page: kit/backup.html (the save icon next to Settings, and the Backup page)
 * A copy is one JSON file: the page's own settings (its localStorage, sent by the page), the app's settings files
 * (Settings\*.json, not the browser's own data), and, only when the copy is locked with a password, the app's keys
 * (its encrypted vault). Locked copies are AES-256-GCM with a key made from the password (scrypt).
 * Places: a folder (OneDrive, Google Drive and Dropbox folders work too), a USB key (a folder on a removable drive,
 * copied when it's plugged in), WebDAV / Nextcloud (an address the person types in). */
"use strict";
const { app, ipcMain, dialog, BrowserWindow } = require("electron");
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto");

const home = () => require("./home");
const NAME = () => home().name ? home().name() : app.getName();
const KEY = () => NAME().toLowerCase().replace(/[^a-z0-9]/g, "");
const DEV = () => { const c = load(); if (!c.dev) { c.dev = "PC " + crypto.randomBytes(2).toString("hex").toUpperCase(); save(); } return c.dev; };      // a made-up label for this device, never its name
const cfgFile = () => path.join(home().dir(), "Settings", "backup.json");
const localDir = () => path.join(home().dir(), "Backups");      // every copy is also kept here: "this PC" in the list
const DEF = { on: false, when: "change", what: { settings: true, lists: true, keys: false }, lock: false, keep: 10,
  places: { folder: { on: false, path: "" }, usb: { on: false, path: "" }, webdav: { on: false, url: "", user: "" } },
  state: {}, last: 0, lastHash: "" };
let C = null, PAGE = null, busy = false, timer = 0;

function load() { if (C) return C; let j = {}; try { j = JSON.parse(fs.readFileSync(cfgFile(), "utf8")); } catch {} C = Object.assign({}, DEF, j); C.places = Object.assign({}, DEF.places, j.places || {}); for (const k of Object.keys(DEF.places)) C.places[k] = Object.assign({}, DEF.places[k], C.places[k] || {}); C.what = Object.assign({}, DEF.what, j.what || {}); C.state = C.state || {}; return C; }
function save() { try { fs.mkdirSync(path.dirname(cfgFile()), { recursive: true }); fs.writeFileSync(cfgFile(), JSON.stringify(C, null, 1)); } catch {} }
const vGet = (k) => { try { return home().vaultGet(k); } catch { return null; } };
const vSet = (k, v) => { try { return home().vaultSet(k, v); } catch { return false; } };
const netOff = () => vGet("agnet.off") === "1";      // the app's Internet switch is off (written by agclaude.js; an app without it has no switch)

/* ---------------------------------------------------------------- what goes in a copy */
// a settings file a copy may hold: a plain .json name in Settings, not per-device or secret (also what a restore may write:
// a copy's names can't reach outside Settings or replace the key store, 12-17 sweep)
const settingsName = (n) => typeof n === "string" && n.length < 120 && /^[^\\/:*?"<>|\x00-\x1f]+\.json$/i.test(n) && !/^\.|\.\./.test(n) &&
  !/^(vault|running|backup|Local State|Preferences)\.json$/i.test(n) && !/window|bounds|position/i.test(n);
function settingsFiles() {
  const d = path.join(home().dir(), "Settings"), out = {};
  let names = []; try { names = fs.readdirSync(d); } catch {}
  for (const n of names) {
    if (!settingsName(n)) continue;
    try { const t = fs.readFileSync(path.join(d, n), "utf8"); if (t.length < 4e6) out[n] = t; } catch {}
  }
  return out;
}
function vaultAll() {
  const out = {}; let keys = [];
  try { keys = Object.keys(JSON.parse(fs.readFileSync(path.join(app.getPath("userData"), "vault.json"), "utf8")) || {}); } catch {}
  for (const k of keys) { if (/^backup\./.test(k)) continue; const v = vGet(k); if (v != null) out[k] = v; }
  return out;
}
function makeCopy(page) {
  const c = load(), body = { app: NAME(), device: DEV(), at: Date.now(), page: {}, files: {}, keys: null };
  const secret = (k) => /token|secret|passw|api.?key|cookie|session/i.test(k);
  if (page) for (const [k, v] of Object.entries(page)) {
    if (secret(k) && !(c.lock && c.what.keys)) continue;                       // secrets only in a locked copy
    if (/^(agolden-|ag-)/.test(k) ? c.what.settings : c.what.lists) body.page[k] = v;   // the shared look and kit, or the app's own lists
  }
  if (c.what.settings) body.files = settingsFiles();
  if (c.lock && c.what.keys) body.keys = vaultAll();
  return body;
}
const hashOf = (b) => crypto.createHash("sha256").update(JSON.stringify([b.page, b.files, b.keys])).digest("hex");

/* ---------------------------------------------------------------- locking */
function seal(body) {
  const txt = JSON.stringify(body), c = load();
  if (!c.lock) return JSON.stringify({ v: 1, locked: false, app: body.app, device: body.device, at: body.at, body });
  const pass = vGet("backup.pass"); if (!pass) throw new Error("nopass");
  const salt = crypto.randomBytes(16), iv = crypto.randomBytes(12), key = crypto.scryptSync(pass, salt, 32);
  const ci = crypto.createCipheriv("aes-256-gcm", key, iv), enc = Buffer.concat([ci.update(txt, "utf8"), ci.final()]);
  return JSON.stringify({ v: 1, locked: true, app: body.app, device: body.device, at: body.at, salt: salt.toString("base64"), iv: iv.toString("base64"), tag: ci.getAuthTag().toString("base64"), data: enc.toString("base64") });
}
function open(txt, pass) {
  const w = typeof txt === "string" ? JSON.parse(txt) : txt; if (!w.locked) return w.body;
  pass = pass || vGet("backup.pass"); if (!pass) throw new Error("needpass");
  const key = crypto.scryptSync(pass, Buffer.from(w.salt, "base64"), 32), d = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(w.iv, "base64"));
  d.setAuthTag(Buffer.from(w.tag, "base64"));
  try { return JSON.parse(Buffer.concat([d.update(Buffer.from(w.data, "base64")), d.final()]).toString("utf8")); } catch { throw new Error("badpass"); }
}
const fileName = (at, dev) => `${KEY()}-${new Date(at).toISOString().replace(/[:.]/g, "-").slice(0, 19)}-${String(dev).replace(/[^A-Za-z0-9-]/g, "")}.agbackup`;

/* ---------------------------------------------------------------- the places */
function trim(dir) { try { const l = fs.readdirSync(dir).filter((n) => n.startsWith(KEY() + "-") && n.endsWith(".agbackup")).sort(); for (const n of l.slice(0, Math.max(0, l.length - load().keep))) fs.rmSync(path.join(dir, n), { force: true }); } catch {} }
function toFolder(dir, name, txt) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, name), txt); trim(dir); }
function usbRoot(p) { return p && /^[A-Za-z]:/.test(p) ? p.slice(0, 2) + "\\" : ""; }
async function dav(method, name, body) {      // one WebDAV file; null: it isn't there
  if (netOff()) throw new Error("netoff");
  const w = load().places.webdav, pass = vGet("backup.webdav") || "", base = String(w.url || "").replace(/\/+$/, "");
  if (!base) throw new Error("nourl");
  const headers = { Authorization: "Basic " + Buffer.from(w.user + ":" + pass).toString("base64") }; if (body !== undefined) headers["content-type"] = "application/json";
  const r = await fetch(base + "/" + (name ? encodeURIComponent(name) : ""), { method, headers, body, signal: AbortSignal.timeout(method === "PUT" ? 60000 : 20000) });
  if (r.status === 404 && method !== "PUT") return null;
  if (!r.ok) throw new Error("webdav" + r.status); return method === "GET" ? r.text() : "";
}
/* The copies there, newest first, are named in one small file beside them (12-27), the same one a phone keeps
   (Backup.java), so a PC and a phone list each other's. Only names a copy of this app can have are used from it. */
const DAVLIST = () => KEY() + "-copies.json";
async function davIndex() {
  const t = await dav("GET", DAVLIST()); let l = []; try { l = JSON.parse(t || "[]"); } catch {}
  return (Array.isArray(l) ? l : []).filter((x) => x && /^[A-Za-z0-9-]{1,150}$/.test(x.id) && x.id.startsWith(KEY() + "-")).map((x) => ({ id: x.id, at: +x.at || 0, device: String(x.device || "").slice(0, 80), size: +x.size || 0, locked: !!x.locked }));
}
async function toWebdav(name, txt, at) {
  await dav("MKCOL", "").catch(() => {});
  const id = name.replace(/\.agbackup$/, ""), l = (await davIndex()).filter((x) => x.id !== id); await dav("PUT", name, txt);
  l.unshift({ id, at, device: DEV(), size: txt.length, locked: !!load().lock });
  await dav("PUT", DAVLIST(), JSON.stringify(l.slice(0, load().keep)));
  for (const o of l.slice(load().keep)) await dav("DELETE", o.id + ".agbackup").catch(() => {});      // the oldest makes room, as in every other place
}

/* ---------------------------------------------------------------- making a copy */
async function run(page, why) {
  if (why === "look") { if (page) PAGE = page; return { ok: true }; }      // what the page holds now, for Compare: no copy is made
  const c = load(); if (busy) return { ok: false, busy: true }; if (page) PAGE = page;
  if (!c.on && why !== "now") return { ok: false, off: true };
  busy = true; const res = { ok: true, places: {} };
  try {
    const body = makeCopy(PAGE), h = hashOf(body);
    if (why !== "now" && why !== "place" && h === c.lastHash) { busy = false; return { ok: true, same: true }; }
    let txt; try { txt = seal(body); } catch (e) { busy = false; return { ok: false, error: e.message }; }
    const name = fileName(body.at, body.device);
    toFolder(localDir(), name, txt);
    const P = c.places, mark = (k, ok, err) => { c.state[k] = { ok, at: Date.now(), err: err || "" }; res.places[k] = c.state[k]; };
    if (P.folder.on && P.folder.path) { try { toFolder(P.folder.path, name, txt); mark("folder", true); } catch (e) { mark("folder", false, "write"); } }
    if (P.usb.on && P.usb.path) { if (fs.existsSync(usbRoot(P.usb.path) || P.usb.path)) { try { toFolder(P.usb.path, name, txt); mark("usb", true); } catch { mark("usb", false, "write"); } } else { c.state.usb = Object.assign({}, c.state.usb, { waiting: true }); } }
    if (P.webdav.on) { if (netOff()) mark("webdav", false, "netoff"); else { try { await toWebdav(name, txt, body.at); mark("webdav", true); } catch (e) { mark("webdav", false, e.message); } } }      // Internet off (Settings → AI/Internet): nothing goes online
    c.last = body.at; c.lastHash = h; save();
  } catch (e) { res.ok = false; res.error = String(e.message || e); }
  busy = false; tell(); return res;
}
function schedule() {
  clearInterval(timer); const c = load();
  timer = setInterval(async () => {
    const c2 = load(); if (!c2.on) return;
    const P = c2.places;
    if (P.usb.on && c2.state.usb && c2.state.usb.waiting && fs.existsSync(usbRoot(P.usb.path) || P.usb.path)) { c2.state.usb.waiting = false; run(null, "usb"); }      // the key was plugged in
    if (c2.when === "day" && Date.now() - (c2.last || 0) > 24 * 3600e3) run(null, "day");
  }, 60000);
}

/* ---------------------------------------------------------------- the list of copies, bringing one back */
async function list() {
  const c = load(), out = [];
  const add = (place, id, at, device, size, locked, extra) => { let e = out.find((x) => x.id === id); if (!e) out.push((e = { id, at, device, size, locked, places: [] })); e.places.push(place); Object.assign(e, extra || {}); };
  const scan = (place, dir) => { try { for (const n of fs.readdirSync(dir)) { if (!n.startsWith(KEY() + "-") || !n.endsWith(".agbackup")) continue; try { const f = path.join(dir, n), st = fs.statSync(f), head = JSON.parse(fs.readFileSync(f, "utf8")); add(place, n.replace(/\.agbackup$/, ""), head.at || st.mtimeMs, head.device || "", st.size, !!head.locked, { file: f }); } catch {} } } catch {} };
  scan("here", localDir());
  if (c.places.folder.on && c.places.folder.path) scan("folder", c.places.folder.path);
  if (c.places.usb.on && c.places.usb.path) scan("usb", c.places.usb.path);
  if (c.places.webdav.on && !netOff()) { try { for (const x of await davIndex()) add("webdav", x.id, x.at, x.device, x.size, x.locked); } catch {} }
  return out.sort((a, b) => b.at - a.at);
}
async function read(id, pass) {
  const l = await list(), e = l.find((x) => x.id === id); if (!e) throw new Error("gone");
  const txt = e.file ? fs.readFileSync(e.file, "utf8") : await dav("GET", e.id + ".agbackup");
  if (!txt) throw new Error("gone");
  return open(txt, pass);
}
async function compare(id, pass) {      // what would change here: page settings, settings files and keys, by name
  const b = await read(id, pass), now = makeCopy(PAGE), diff = { page: [], files: [], keys: b.keys ? Object.keys(b.keys).length : 0 };
  for (const k of new Set([...Object.keys(b.page || {}), ...Object.keys(now.page || {})])) if ((b.page || {})[k] !== (now.page || {})[k]) diff.page.push(k);
  for (const k of new Set([...Object.keys(b.files || {}), ...Object.keys(now.files || {})])) if ((b.files || {})[k] !== (now.files || {})[k]) diff.files.push(k);
  return { ok: true, at: b.at, device: b.device, diff };
}
async function restore(id, groups, pass) {
  const b = await read(id, pass); await run(null, "now");      // how things are now, first: this can be undone
  const g = groups || { page: true, files: true, keys: true };
  let failed = 0;
  if (g.files) for (const [n, t] of Object.entries(b.files || {})) {
    if (!settingsName(n) || typeof t !== "string") { failed++; continue; }
    const f = path.join(home().dir(), "Settings", n), tmp = f + ".restore-" + process.pid;
    try { fs.writeFileSync(tmp, t); fs.renameSync(tmp, f); } catch { failed++; try { fs.rmSync(tmp, { force: true }); } catch {} }      // whole or not at all
  }
  if (g.keys && b.keys) for (const [k, v] of Object.entries(b.keys)) vSet(k, v);
  C = null; load(); if (failed) return { ok: false, error: failed + " settings file(s) couldn't be brought back" };
  return { ok: true, page: g.page ? b.page || {} : null };
}
let tellT = 0;
function tell() { clearTimeout(tellT); tellT = setTimeout(() => { for (const w of BrowserWindow.getAllWindows()) { try { w.webContents.send("ag-backup-change"); } catch {} } }, 200); }
function view() {
  const c = load();
  return { cfg: Object.assign({}, c, { lastHash: undefined }), device: DEV(), app: NAME(), noSync: true, hasPass: !!vGet("backup.pass"), hasWebdavPass: !!vGet("backup.webdav"),
    netOff: netOff(), usbHere: !!(c.places.usb.path && fs.existsSync(usbRoot(c.places.usb.path) || c.places.usb.path)), here: localDir() };
}

exports.setup = function () {
  ipcMain.handle("ag-backup-view", () => view());
  ipcMain.handle("ag-backup-set", (_e, o) => { const c = load(); o = o || {};
    for (const k of ["on", "when", "lock", "keep"]) if (o[k] !== undefined) c[k] = o[k];
    if (o.what) c.what = Object.assign({}, c.what, o.what);
    if (o.places) for (const [k, v] of Object.entries(o.places)) if (c.places[k]) c.places[k] = Object.assign({}, c.places[k], v);
    if (typeof o.pass === "string") vSet("backup.pass", o.pass);
    if (typeof o.webdavPass === "string") vSet("backup.webdav", o.webdavPass);
    if (!c.lock) c.what.keys = false;
    save(); schedule(); tell(); return view(); });
  ipcMain.handle("ag-backup-run", (_e, page, why) => run(page && typeof page === "object" ? page : null, String(why || "now")));
  ipcMain.handle("ag-backup-list", () => list());
  ipcMain.handle("ag-backup-compare", (_e, id, pass) => compare(String(id), pass ? String(pass) : null).catch((e) => ({ ok: false, error: e.message })));
  ipcMain.handle("ag-backup-restore", (_e, id, groups, pass) => restore(String(id), groups, pass ? String(pass) : null).catch((e) => ({ ok: false, error: e.message })));
  ipcMain.handle("ag-backup-pick", async (e, what) => {
    const w = BrowserWindow.fromWebContents(e.sender);
    const r = await dialog.showOpenDialog(w, { title: what === "usb" ? "The folder on the USB key" : "The folder for the copies", properties: ["openDirectory", "createDirectory"] });
    return r.canceled ? "" : r.filePaths[0] || "";
  });
  ipcMain.handle("ag-backup-open", () => { try { fs.mkdirSync(localDir(), { recursive: true }); require("electron").shell.openPath(localDir()); } catch {} return true; });
  app.whenReady().then(() => { load(); schedule(); });
};
