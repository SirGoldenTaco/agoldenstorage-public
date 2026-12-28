/* aGoldenStorage: the page shared by the Windows (and Linux) app and the Android app.
 *   Space      the drives, a scan of one (or of a folder), the map of what takes room, the biggest things, kinds of files
 *   Clean up   Junk · Leftovers (orphans) · Big & old · Duplicates
 *   Settings
 * The app around the page does the reading and removing: window.native.st(name, args) on a computer,
 * AndroidNative.st(name, argsJson, cb) on the phone. Nothing is ever removed without the list of what was chosen. */
"use strict";
const DESK = !!(window.native && window.native.st);
const PHONE = !!(window.AndroidNative && window.AndroidNative.st);
/* phone + tablet round (owner 12-19, pick B): the width classes (stT a tablet, stM a wide one, stN a small phone at big text); text size zooms the page, so its own width is read (the screen's, as a page wider than the screen widens innerWidth) */
function stFit() { if (!PHONE || !document.body) return; const w = Math.min(innerWidth, screen.width || innerWidth) / (parseFloat(getComputedStyle(document.documentElement).zoom) || 1), c = document.body.classList; c.toggle("stT", w >= 600); c.toggle("stM", w >= 760); c.toggle("stN", w < 330); }
addEventListener("DOMContentLoaded", stFit); addEventListener("resize", stFit); setTimeout(stFit, 0); setTimeout(stFit, 500);
const st = (name, args) => DESK ? window.native.st(name, args || {}) : PHONE ? callAndroid("st", [name, JSON.stringify(args || {})], 6 * 3600 * 1000).then((r) => { if (r == null) throw new Error("The app didn't answer."); if (r && r.__error) throw new Error(r.__error); return r; }) : Promise.reject(new Error("Open this in the aGoldenStorage app."));
// a long job's answer: {ok, r} or {ok:false, error}
const jobOf = (x) => { if (!x || x.ok === false) throw new Error((x && x.error) || "It didn't work."); return x.r; };
const progress = {};
if (DESK) window.native.onProgress((kind, p) => { const f = progress[kind]; if (f) f(p); });
window.__stProgress = (kind, json) => { const f = progress[kind]; if (f) { try { f(JSON.parse(json)); } catch (e) {} } };

let INFO = { platform: DESK ? "windows" : PHONE ? "android" : "web", drives: [], admin: false };
const WIN = () => INFO.platform === "windows";
const OPT = Object.assign({ forGood: false, bigMB: 25, recentToo: false, dupMB: 1, level: PHONE ? "basic" : "detailed", findScan: false, findWatch: false, readFast: false }, store.get("opt", {}));
/* Space view: Basic (the map of one folder at a time and its list) or Detailed (WizTree-style); both are ready after a scan */
function applyLevel() {
  const basic = OPT.level === "basic", has = SPACE.has();
  $("wz").hidden = basic || !has; $("mapBox").hidden = !basic || !mapView || mapView.where !== "map";
  document.body.classList.toggle("wzwide", !PHONE && tab === "space");      // the same width in Basic and Detailed: nothing on the top bar moves when you switch
  for (const b of $("wzLevel").children) b.classList.toggle("on", b.dataset.l === OPT.level);
  if (basic) { if (mapView && mapView.where === "map") setTimeout(drawMap, 0); } else setTimeout(() => SPACE.redraw(), 0);
}
function setLevel(l) { OPT.level = l; saveOpt(); applyLevel(); drawLevelChips(); }
function drawLevelChips() { chips($("oLevel"), ["basic", "detailed"], OPT.level, (v) => (v === "basic" ? "Basic" : "Detailed"), (v) => setLevel(v)); }
const saveOpt = () => { store.set("opt", OPT); try { drawDupMin(); } catch (e) {} };
const ago = (t) => { if (!t) return ""; const d = (Date.now() - t) / 86400000; return d < 1 ? "today" : d < 2 ? "yesterday" : d < 60 ? Math.floor(d) + " days ago" : d < 730 ? Math.floor(d / 30.4) + " months ago" : Math.floor(d / 365) + " years ago"; };
let toastT; function toast(m, bad, ms) { const t = $("toast"); t.textContent = m; t.className = bad ? "bad" : ""; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), ms || (bad ? 6000 : 3500)); }
const plain = (e) => String((e && e.message) || e).replace(/^Error invoking remote method '[^']+': (Error: )?/, "");
function ask(text, yes, no) {
  return new Promise((done) => {
    $("askT").textContent = text; $("askYes").textContent = yes || "Yes"; $("askNo").textContent = no || "Cancel"; $("ask").hidden = false;
    const end = (v) => { $("ask").hidden = true; $("askYes").onclick = $("askNo").onclick = null; done(v); };
    $("askYes").onclick = () => end(true); $("askNo").onclick = () => end(false);
  });
}
const btn = (label, cls, fn, tip) => { const b = el("button", cls || "ghost small", label); b.type = "button"; if (fn) b.onclick = fn; if (tip) b.title = tip; return b; };
const KINDS = { video: /^\.(mp4|mkv|mov|avi|webm|wmv|flv|m4v|ts|mts|m2ts)$/, picture: /^\.(jpe?g|png|gif|webp|heic|bmp|tiff?|raw|cr2|nef|arw|dng|psd|avif)$/, sound: /^\.(mp3|flac|wav|m4a|aac|ogg|opus|wma)$/,
  archive: /^\.(zip|7z|rar|tar|gz|xz|bz2|iso|img|vhdx?|vmdk|dmg)$/, program: /^\.(exe|msi|dll|sys|apk|appimage|deb|rpm|bin|pak|vpk|bundle|assets?)$/, document: /^\.(pdf|docx?|xlsx?|pptx?|txt|md|epub|odt)$/ };
const kindOf = (name) => { const m = /\.[a-z0-9]+$/i.exec(name || ""); const e = m ? m[0].toLowerCase() : ""; for (const [k, re] of Object.entries(KINDS)) if (re.test(e)) return k; return "other"; };
const COLORS = { folder: "#c99a3a", video: "#c0566a", picture: "#4f9bd6", sound: "#9a6ad6", archive: "#d07a3a", program: "#5aaa7a", document: "#8a9aa8", other: "#6a6f78", more: "#3a3e46" };

/* ================================================================ removing (the Recycle Bin, or for good) */
/** Removes the given full paths after asking. Returns the paths that went. */
async function removePaths(paths, what) {
  if (!paths.length) return [];
  const where = OPT.forGood ? "for good (they can't be brought back)" : PHONE ? "for good (Android has no Recycle Bin here)" : WIN() ? "to the Recycle Bin" : "to the Trash";
  if (!(await ask("Remove " + (what || paths.length + " item" + (paths.length > 1 ? "s" : "")) + " " + where + "?", "Remove", "Cancel"))) return [];
  toast("Removing…", false, 60000);
  const r = await st("remove", { paths, forGood: OPT.forGood });
  const n = r.done.length;
  toast(n ? "Removed " + n + " (" + fmtSize(r.freed) + ")." + (r.failed.length ? " " + r.failed.length + " couldn't be removed (in use or no permission)." : "") + (!OPT.forGood && !PHONE ? " Empty the " + (WIN() ? "Recycle Bin" : "Trash") + " (Clean up → Junk) to get the space back." : "") : "Nothing could be removed (in use or no permission).", !n, 8000);

  return r.done;
}

/* ================================================================ Space: drives, scan, map */
let SCAN = null;          // the last scan of this device: { root, tree, big, exts, … }
let mapView = null;       // { scan, path: [nodes from the root], readonly }
/* the phone look (12-23, kit phonelook.html): the free room and what fills it in one panel; Scan and its progress are in it, not in a second card */
const LOOK = () => !!(window.agPhone && agPhone.on), SCANFOLDER = document.getElementById("scanFolder"), short = (n) => fmtSize(n).replace(/\.00(?= )/, "");
function phoneDrive(d, onScan) {
  const used = Math.max(0, d.total - d.free), pct = d.total ? Math.round((used / d.total) * 100) : 0, scan = SCAN && same(SCAN.root, d.path) ? SCAN : null, row = el("div", "drive");
  const key = el("div", "stkey"), tx = el("div"); tx.append(el("strong", null, "free of " + short(d.total)), el("small", null, short(used) + " used" + (d.label ? " · " + d.label : ""))); key.append(el("b", null, short(d.free)), tx);
  const seg = el("div", "stseg"), leg = el("div", "stleg"), add = (c, n, name) => { if (n <= 0) return; const i = el("i"); i.style.cssText = "flex:" + n / Math.max(1, d.total) + ";background:" + c; seg.appendChild(i); if (name) { const l = el("span"), q = el("i"); q.style.background = c; l.append(q, name + " ", el("b", null, short(n))); leg.appendChild(l); } };
  if (scan) {
    const by = {}; let sum = 0; for (const [e, v] of Object.entries(scan.exts || {})) { const k = kindOf("x" + (e[0] === "." ? e : "." + e)); by[k] = (by[k] || 0) + v.s; }
    for (const [k, n] of Object.entries(by).filter((x) => x[0] !== "other").sort((a, b) => b[1] - a[1])) { add(COLORS[k], n, { video: "Videos", picture: "Pictures", sound: "Music", archive: "Archives", program: "Apps and games", document: "Documents" }[k]); sum += n; }
    add(COLORS.other, used - sum, "Everything else");
  } else add("#7d8796", used, "");
  add("var(--card2)", d.free, "");
  const acts = el("div", "acts"); acts.append(btn(scan ? "Scan again" : "Scan", "small", () => onScan(d.path)), SCANFOLDER);
  row.append(key, seg, leg, acts); agPhone.status(pct + "% used", pct >= 90 ? "bad" : pct >= 80 ? "warn" : "ok", "space"); return row;
}
function phoneLook() {
  if (!LOOK()) return; $("tabUninstall").hidden = $("tabSplit").hidden = $("savedRow").hidden = $("savedList").hidden = true;      // only in the computer app
  $("fdQ").placeholder = "Search every file and folder name…"; if (!SCAN) $("wzMsg").textContent = "Scan it to see what takes the room.";
  $("drivesCard").append($("wzMsg"), $("wzBar"), $("scanStop")); drawDrives($("drives"), INFO.drives || [], scanHere); if (mapView) drawMap();
}
addEventListener("agphone", phoneLook);
function drawDrives(box, drives, onScan) {
  box.textContent = "";
  if (!drives.length) { box.appendChild(el("div", "empty", "No drives found.")); return; }
  for (const d of drives) {
    if (LOOK() && box.id === "drives" && d === drives[0]) { box.appendChild(phoneDrive(d, onScan)); continue; }
    const used = Math.max(0, d.total - d.free), pct = d.total ? Math.round((used / d.total) * 100) : 0;
    const row = el("div", "drive");
    const top = el("div", "dtop"); top.append(el("b", null, (d.label ? d.label + " " : "") + "(" + d.path + ")"), el("span", "dim", fmtSize(d.free) + " free of " + fmtSize(d.total)));
    const bar = el("div", "dbar" + (pct >= 90 ? " full" : "")); const i = el("i"); i.style.width = pct + "%"; bar.appendChild(i);
    const acts = el("div", "acts"); acts.appendChild(btn(savedOf(d.path) ? "Scan again" : "Scan", "small", () => onScan(d.path)));
    const kept = savedOf(d.path);
    if (kept) {
      const on = SCAN && same(SCAN.root, d.path);
      acts.append(btn(on ? "Showing" : "View", on ? "ghost small" : "small", () => viewScan(d.path)), el("span", "dim", "scanned " + ago(kept.at)));
    }
    row.append(top, bar, acts); box.appendChild(row);
  }
  // folders scanned before (not whole drives): each one can be shown again or forgotten
  const folders = SAVED.filter((x) => x.root && !drives.some((d) => same(d.path, x.root)));
  if (folders.length) {
    box.appendChild(el("div", "sec", "Scanned folders"));
    if (folders.length > 8) { const q = el("input"); q.type = "search"; q.placeholder = "Search the scanned folders"; q.value = FOLDQ; q.oninput = () => { FOLDQ = q.value; drawDrives(box, drives, onScan); const n = $("drives").querySelector("input[type=search]"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }; box.appendChild(q); }
    for (const x of folders.filter((x) => !FOLDQ || x.root.toLowerCase().includes(FOLDQ.toLowerCase()))) {
      const on = SCAN && same(SCAN.root, x.root), row = el("div", "drive");
      const top = el("div", "dtop"); top.append(el("b", null, "📁 " + x.root), el("span", "dim", fmtSize(x.bytes) + " · " + (x.files || 0).toLocaleString() + " files · scanned " + ago(x.at)));
      const acts = el("div", "acts"); acts.append(btn(on ? "Showing" : "View", on ? "ghost small" : "small", () => viewScan(x.root)), btn("Scan again", "ghost small", () => onScan(x.root)));
      row.append(top, acts); box.appendChild(row);
    }
  }
}
/* Every drive or folder scanned is kept (its last scan): View shows it again, without scanning. */
let SAVED = [], FOLDQ = "";
const KEPT = new Map();        // scans already opened this session (switching back is instant)
const same = (a, b) => String(a || "").replace(/[\\/]+$/, "").toLowerCase() === String(b || "").replace(/[\\/]+$/, "").toLowerCase();
const savedOf = (root) => SAVED.find((x) => same(x.root, root));
async function loadSaved() { if (!DESK) return; try { SAVED = (await st("savedScans")) || []; } catch (e) { SAVED = []; } drawDrives($("drives"), INFO.drives || [], scanHere); SPACE.setDrives(INFO.drives || []); drawSavedChips(); drawSavedList(); }
// Settings → Saved scans: every kept scan, with Forget (pressed twice: the first press asks "Sure?")
let SAVEDQ = "";
function drawSavedList() {
  const box = $("savedList"); if (!box) return; box.textContent = "";
  if (!SAVED.length) { box.appendChild(el("div", "dim", "No saved scans.")); return; }
  if (SAVED.length > 8) { const q = el("input"); q.type = "search"; q.placeholder = "Search the saved scans"; q.value = SAVEDQ; q.style.marginBottom = "6px"; q.oninput = () => { SAVEDQ = q.value; drawSavedList(); const n = $("savedList").querySelector("input[type=search]"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }; box.appendChild(q); }
  for (const x of SAVED.filter((x) => !SAVEDQ || String(x.root).toLowerCase().includes(SAVEDQ.toLowerCase()))) {
    const row = el("div", "li"), t = el("div", "t");
    t.append(el("span", null, x.root || "(unknown)"), el("small", null, fmtSize(x.bytes) + " · " + (x.files || 0).toLocaleString() + " files · scanned " + new Date(x.at).toLocaleString()));
    const acts = el("div", "acts"); let armed = 0;
    const f = btn("Forget", "ghost small", () => { if (Date.now() - armed > 4000) { armed = Date.now(); f.textContent = "Sure? Press again"; setTimeout(() => { if (f.isConnected) f.textContent = "Forget"; }, 4000); return; } forgetScan(x.root); });
    acts.appendChild(f); row.append(t, acts); box.appendChild(row);
  }
}
// in the viewer: every drive and folder scanned so far, one click each (the one on screen in gold). Nothing is forgotten
// from here (a click too many would lose a scan): Settings → Saved scans does that
function drawSavedChips() {
  const box = $("wzSaved"); if (!box) return; box.textContent = ""; box.hidden = !SAVED.length; if (!SAVED.length) return;
  box.appendChild(el("span", "k", "Scanned:"));
  const list = SAVED.slice().sort((a, b) => String(a.root).localeCompare(String(b.root)));
  for (const x of list) {
    const isDrive = /^[A-Za-z]:[\\/]?$|^\/$/.test(x.root), name = isDrive ? "[" + x.root.replace(/[\\/]+$/, "") + "]" : "📁 " + x.root;
    const on = SCAN && same(SCAN.root, x.root), chip = el("span", "chip" + (on ? " on" : ""));
    chip.append(btn(name, on ? "small" : "ghost small", () => viewScan(x.root), fmtSize(x.bytes) + " · " + (x.files || 0).toLocaleString() + " files · scanned " + ago(x.at) + " (" + new Date(x.at).toLocaleString() + ")"));
    box.appendChild(chip);
  }
}
function showScan(r, note) {
  SCAN = r; KEPT.set(String(r.root).toLowerCase(), r); store.set("lastScan", { root: r.root, at: r.at });
  SPACE.show(r, false); openMap(r, false); applyLevel(); drawBigOld();
  const opt = [...$("wzDrive").options].find((o) => same(o.value, r.root)); if (opt) $("wzDrive").value = opt.value;
  if (note) SPACE.status("The scan from " + new Date(r.at).toLocaleString() + " (" + r.files.toLocaleString() + " files, " + fmtSize(r.bytes) + "). Press Scan for an up-to-date one.");
  drawDrives($("drives"), INFO.drives || [], scanHere); drawSavedChips();
}
async function viewScan(root) {
  let r = KEPT.get(String(root).toLowerCase());
  if (!r) { SPACE.status("Opening the scan of " + root + "…"); try { r = await st("loadScan", { root }); } catch (e) { r = null; } }
  if (!r || !r.tree) { toast("That scan couldn't be opened. Scan it again.", true); await loadSaved(); return; }
  show("space"); showScan(r, true);
}
async function forgetScan(root) {
  await st("forgetScan", { root }); KEPT.delete(String(root).toLowerCase());
  toast("Forgot the scan of " + root + (SCAN && same(SCAN.root, root) ? " (it stays on screen until you open another)." : "."));
  await loadSaved();
}
/* Scan all drives (owner 12-08): every drive, one after the other; each scan is kept like any other. Stop ends the run. */
let SCANALL = null;
async function scanAll() {
  const ds = (INFO.drives || []).slice(); if (!ds.length || SCANALL) return;
  SCANALL = { n: 0, of: ds.length }; SPACE.scanAllBusy(true);
  try { for (const d of ds) { SCANALL.n++; const stopped = await scanHere(d.path); if (stopped) break; } }
  finally { SCANALL = null; SPACE.scanAllBusy(false); }
}
async function scanHere(p) {
  show("space");
  const pre = () => (SCANALL ? "Drive " + SCANALL.n + " of " + SCANALL.of + " · " : "");
  SPACE.status(pre() + "Reading " + p + "…", 0); $("scanStop").hidden = false; $("wzScan").disabled = true;
  const t0 = Date.now();
  // how far along: the bytes read against what the drive has in use (a folder: no total, the bar just moves)
  const d = (INFO.drives || []).find((x) => x.path.replace(/[\\/]+$/, "").toLowerCase() === String(p).replace(/[\\/]+$/, "").toLowerCase());
  const usedB = d ? Math.max(1, d.total - d.free) : 0;
  progress.scan = (x) => { SPACE.status(pre() + "Reading… " + x.files.toLocaleString() + " files, " + fmtSize(x.bytes) + (x.at ? " · " + x.at : ""), usedB ? (x.bytes / usedB) * 100 : ((x.files / 1000) % 100)); };
  try {
    const r = jobOf(await st("scan", { path: p, bigMB: OPT.bigMB, findList: DESK && !!OPT.findScan, read: OPT.readFast ? "fast" : "normal" }));      // Settings → Find: the same reading makes its search list
    if (DESK && OPT.findScan && window.FINDUI) FINDUI.changed();
    showScan(r, false); if (!r.stopped) loadSaved();
    SPACE.status((r.stopped ? "Stopped. Up to then: " : "Scan complete in " + ((Date.now() - t0) / 1000).toFixed(2) + " seconds · ") + r.files.toLocaleString() + " files in " + r.dirs.toLocaleString() + " folders, " + fmtSize(r.bytes) + roomLine(r.room) + (r.errors.length ? " · " + r.errors.length + " folder" + (r.errors.length > 1 ? "s" : "") + " couldn't be read" + (WIN() && !INFO.admin ? " (run as administrator to read them)" : PHONE && !INFO.root ? " (allow root to read them)" : "") : ""));

    return !!r.stopped;
  } catch (e) { SPACE.status("The scan didn't work: " + plain(e)); }
  finally { $("scanStop").hidden = true; $("wzScan").disabled = false; progress.scan = null; }
}
function openMap(scan, readonly, where) {
  mapView = { scan, path: [scan.tree], readonly: !!readonly, where: where || "map" };
  drawMap();
}
const fullPath = (nodes, name) => { const root = nodes[0].n.replace(/[\\/]+$/, ""), sep = /\\/.test(nodes[0].n) || /^[A-Za-z]:/.test(nodes[0].n) ? "\\" : "/"; return [root].concat(nodes.slice(1).map((n) => n.n)).concat(name ? [name] : []).join(sep) || sep; };
function drawMap() {
  const v = mapView; if (!v) return;
  const pre = v.where === "map" ? "" : "s";
  const box = $(pre + "mapBox"); box.hidden = false;
  if (pre === "" && OPT.level !== "basic") { box.hidden = true; return; }      // Detailed view: the WizTree-style view shows it
  const cur = v.path[v.path.length - 1];
  // where you are: each part goes back up
  const crumbs = $(pre + "crumbs"); crumbs.textContent = "";
  v.path.forEach((n, i) => { const last = i === v.path.length - 1; const b = btn(i ? n.n : n.n.replace(/[\\/]+$/, "") || "/", "link", () => { if (last) return; v.path = v.path.slice(0, i + 1); drawMap(); }); b.title = last ? "The folder shown" : "Go back to " + (i ? n.n : "the top"); crumbs.append(b); if (!last) crumbs.append(el("span", "dim", "›")); });
  $(pre + "curInfo").textContent = fmtSize(cur.s) + " · " + (cur.f || 0).toLocaleString() + " files";
  // the map: folders and the biggest files in this folder, each a box as big as the room it takes
  const items = cur.d.map((d) => ({ n: d.n, s: d.s, dir: d })).concat(cur.x.map((x) => ({ n: x.n, s: x.s, file: x }))).concat(cur.more ? [{ n: "smaller things", s: cur.more, more: true }] : []).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
  const map = $(pre + "map"); map.textContent = "";
  const W = map.clientWidth || 600, H = map.clientHeight || 360;
  for (const r of squarify(items, 0, 0, W, H)) {
    const it = r.it, b = el("div", "tm" + (it.dir ? " dir" : "") + (it.more ? " more" : ""));
    const shade = it.dir && LOOK() ? "hsl(214,13%," + (30 + (items.indexOf(it) % 4) * 5) + "%)" : it.dir ? "hsl(39," + (48 + (items.indexOf(it) % 3) * 8) + "%," + (34 + (items.indexOf(it) % 4) * 5) + "%)" : it.more ? COLORS.more : COLORS[kindOf(it.n)];      // neighbouring folders in slightly different golds
    b.style.cssText = `left:${r.x}px;top:${r.y}px;width:${Math.max(0, r.w - 2)}px;height:${Math.max(0, r.h - 2)}px;background:${shade}`;
    b.title = it.n + " · " + fmtSize(it.s) + (it.dir ? " · " + it.dir.f.toLocaleString() + " files" : "");
    if (r.w > 60 && r.h > 30) { b.append(el("b", null, it.n), el("small", null, fmtSize(it.s))); }
    if (it.dir) b.onclick = () => { v.path.push(it.dir); drawMap(); };
    map.appendChild(b);
  }
  // the list: the same things, biggest first, with what can be done with each
  const list = $(pre + "list"); list.textContent = "";
  for (const it of items.slice(0, 200)) {
    const row = el("div", "li");
    const sw = el("i", "sq"); sw.style.background = it.dir ? (LOOK() ? "#7d8796" : COLORS.folder) : it.more ? COLORS.more : COLORS[kindOf(it.n)];
    const t = el("div", "t"); t.append(el("span", null, (it.dir && !LOOK() ? "📁 " : "") + it.n), el("small", null, fmtSize(it.s) + " · " + Math.round((it.s / Math.max(1, cur.s)) * 100) + "%" + (it.dir ? " · " + it.dir.f.toLocaleString() + " files" : it.file ? " · changed " + ago(it.file.m) : "")));
    const pb = el("div", "pb"); const pi = el("i"); pi.style.width = Math.max(1, Math.round((it.s / Math.max(1, items[0].s)) * 100)) + "%"; pb.appendChild(pi); t.appendChild(pb);
    row.append(sw, t);
    const acts = el("div", "acts");
    if (it.dir) acts.appendChild(btn("Open", "ghost small", () => { v.path.push(it.dir); drawMap(); }));
    if (!it.more && !v.readonly) {
      const p = fullPath(v.path, it.n);
      if (DESK) acts.appendChild(btn("Show", "ghost small", () => st("show", { path: p })));
      acts.appendChild(btn("Remove", "ghost small", async () => {
        const gone = await removePaths([p], "“" + it.n + "” (" + fmtSize(it.s) + ")");
        if (gone.length) { for (const n of v.path) n.s -= it.s; if (it.dir) cur.d = cur.d.filter((x) => x !== it.dir); else cur.x = cur.x.filter((x) => x !== it.file); drawMap(); }
      }));
    }
    row.appendChild(acts); list.appendChild(row);
  }
  if (pre === "") drawKinds();
}
// squarified treemap (Bruls, Huizing, van Wijk): rows of boxes as close to square as they can be
function squarify(items, x, y, w, h) {
  const total = items.reduce((s, i) => s + i.s, 0), out = [];
  if (!total || w < 2 || h < 2) return out;
  const scale = (w * h) / total; let rest = items.map((i) => ({ it: i, a: i.s * scale })).filter((i) => i.a >= 1);
  while (rest.length) {
    const side = Math.min(w, h); let row = [], best = Infinity;
    while (rest.length) {
      const next = row.concat([rest[0]]), sum = next.reduce((s, r) => s + r.a, 0), mx = Math.max(...next.map((r) => r.a)), mn = Math.min(...next.map((r) => r.a));
      const worst = Math.max((side * side * mx) / (sum * sum), (sum * sum) / (side * side * mn));
      if (worst > best) break; best = worst; row = next; rest = rest.slice(1);
    }
    const sum = row.reduce((s, r) => s + r.a, 0);
    if (w >= h) { const rw = sum / h; let yy = y; for (const r of row) { const rh = r.a / rw; out.push({ it: r.it, x, y: yy, w: rw, h: rh }); yy += rh; } x += rw; w -= rw; }
    else { const rh = sum / w; let xx = x; for (const r of row) { const rw = r.a / rh; out.push({ it: r.it, x: xx, y, w: rw, h: rh }); xx += rw; } y += rh; h -= rh; }
  }
  return out;
}
function drawKinds() {
  const box = $("kinds"); box.textContent = ""; if (!SCAN) return;
  const by = {}; for (const [ext, v] of Object.entries(SCAN.exts)) { const k = kindOf("x" + ext); by[k] = (by[k] || 0) + v.s; }
  const total = SCAN.bytes || 1;
  for (const [k, s] of Object.entries(by).sort((a, b) => b[1] - a[1])) {
    const r = el("div", "kind"); const sq = el("i", "sq"); sq.style.background = COLORS[k];
    r.append(sq, el("span", null, k[0].toUpperCase() + k.slice(1) + "s"), el("b", null, fmtSize(s)), el("small", "dim", Math.round((s / total) * 100) + "%")); box.appendChild(r);
  }
  const top = Object.entries(SCAN.exts).slice(0, 12).map(([e, v]) => e + " " + fmtSize(v.s)).join(" · ");
  $("extLine").textContent = top ? "Biggest kinds: " + top : "";
}

/* ================================================================ Clean up */
let cleanTab = "junk";
function showClean(t) {
  cleanTab = t;
  for (const b of $("cleanTabs").children) b.classList.toggle("on", b.dataset.c === t);
  for (const k of ["junk", "orphans", "big", "dupes"]) $("c-" + k).hidden = k !== t;
  if (t === "big") drawBigOld();
}
// ---- Junk
let JUNK = [];
async function loadJunk() {
  $("junkList").textContent = ""; $("junkMsg").textContent = "Looking…"; $("junkGo").disabled = true;
  try {
    JUNK = jobOf(await st("junk"));
    drawJunk();
  } catch (e) { $("junkMsg").textContent = plain(e); }
}
/* Junk: each place with its size; "Files" opens the list of every file it would remove, each one tickable (and the
   place's own tick ticks or unticks them all). A place whose list was opened is cleaned file by file, as ticked. */
const JF = {};          // id -> { files: [{p,s,m}], more, off: Set(paths unticked), open, q, shown }
const junkOn = (id) => { const c = $("junkList").querySelector('input[data-id="' + id + '"]'); return !!(c && c.checked); };
function junkChosen(j) {
  const f = JF[j.id];
  if (f && f.files) { const on = f.files.filter((x) => !f.off.has(x.p)); return { size: on.reduce((a, x) => a + x.s, 0), files: on, all: on.length === f.files.length && !f.more }; }
  return { size: 0, files: null, all: true };      // a place counts only through the files ticked in its list
}
function drawJunk() {
  const box = $("junkList"); box.textContent = "";
  const sel = new Set(store.get("junkOff", []));
  let group = "";
  for (const j of JUNK) {
    if (j.group !== group) { group = j.group; box.appendChild(el("div", "sec", group)); }
    const wrap = el("div", "jrow");
    const row = el("label", "pick");
    const c = el("input"); c.type = "checkbox"; c.checked = false; c.dataset.id = j.id; c.disabled = !j.size; c.title = "Ticks nothing by itself: it opens the list of files, where you tick the ones to remove";
    c.onchange = () => {          // the place's tick only opens its list: every file is ticked one by one (or with Tick all)
      const f = JF[j.id]; c.checked = !!(f && f.files && f.files.some((x) => !f.off.has(x.p)));
      const fb = wrap.querySelector("button"); if (fb && !(f && f.open)) fb.click();
    };
    const t = el("div", "t"); t.append(el("span", null, j.name), el("small", null, j.why + (j.note ? " " + j.note : "")));
    // how safe it is and what happens after (built in); ✨ Ask AI when AI is set up
    { const x = EX.line(EX.junk(j.id), false); if (x) t.appendChild(x);
      const ab = EX.askButton("junk", { platform: INFO.platform, name: j.name, group: j.group, why: j.why, size: fmtSize(j.size || 0), count: (j.count || 0).toLocaleString() }, wrap); if (ab) { ab.style.marginTop = "4px"; t.appendChild(ab); } }
    row.append(c, t, el("b", "sz", j.size ? fmtSize(j.size) + " · " + (j.count || 0).toLocaleString() + " file" + (j.count === 1 ? "" : "s") : "empty"));
    wrap.appendChild(row);
    if (DESK && j.size) {
      const fb = btn(JF[j.id] && JF[j.id].open ? "Hide the files" : "Files…", "ghost small", () => toggleJunkFiles(j, wrap, fb)); fb.title = "Every file this would remove; untick the ones to keep";
      row.appendChild(fb); fb.onclick = (e) => { e.preventDefault(); e.stopPropagation(); toggleJunkFiles(j, wrap, fb); };
    }
    box.appendChild(wrap);
    if (JF[j.id] && JF[j.id].open) drawJunkFiles(j, wrap);
  }
  $("adminRow").hidden = !(WIN() && !INFO.admin && JUNK.some((j) => j.admin));
  sumJunk();
}
async function toggleJunkFiles(j, wrap, fb) {
  const f = JF[j.id] || (JF[j.id] = { off: new Set(), open: false, q: "", shown: 300 });
  f.open = !f.open; fb.textContent = f.open ? "Hide the files" : "Files…";
  if (!f.open) { const b = wrap.querySelector(".jfiles"); if (b) b.remove(); return; }
  if (!f.files) {
    const b = el("div", "jfiles", "Listing the files…"); wrap.appendChild(b);
    try { const r = jobOf(await st("junkFiles", { id: j.id })); f.files = r.files; f.more = r.more; f.off = new Set(f.files.map((x) => x.p)); }
    catch (e) { b.textContent = plain(e); return; }
    b.remove();
  }
  drawJunkFiles(j, wrap); sumJunk();
}
function drawJunkFiles(j, wrap) {
  const f = JF[j.id]; let b = wrap.querySelector(".jfiles"); if (b) b.remove(); if (!f || !f.open || !f.files) return;
  b = el("div", "jfiles"); wrap.appendChild(b);
  const top = el("div", "jtop");
  const q = el("input"); q.type = "search"; q.placeholder = "Search these files"; q.value = f.q; q.spellcheck = false;
  const list = el("div", "jlist");
  const shown = () => { const w = f.q.toLowerCase(); return w ? f.files.filter((x) => x.p.toLowerCase().includes(w)) : f.files; };
  const all = btn("Tick all", "ghost small", () => { for (const x of shown()) f.off.delete(x.p); paint(); syncCat(); });
  const none = btn("Untick all", "ghost small", () => { for (const x of shown()) f.off.add(x.p); paint(); syncCat(); });
  top.append(q, all, none, el("span", "dim jcount"));
  b.append(top, list);
  if (f.more) b.appendChild(el("div", "dim small", "Only the " + f.files.length.toLocaleString() + " biggest are listed (" + f.more.toLocaleString() + " more, smaller ones): those are kept when this place is cleaned from the list."));
  const syncCat = () => { const c = $("junkList").querySelector('input[data-id="' + j.id + '"]'); if (c) c.checked = f.files.some((x) => !f.off.has(x.p)); sumJunk(); };
  function paint() {
    list.textContent = ""; const L = shown(), n = L.filter((x) => !f.off.has(x.p)).length;
    b.querySelector(".jcount").textContent = n.toLocaleString() + " of " + L.length.toLocaleString() + " ticked";
    for (const x of L.slice(0, f.shown)) {
      const r = el("label", "jf"); const c = el("input"); c.type = "checkbox"; c.checked = !f.off.has(x.p);
      c.onchange = () => { if (c.checked) f.off.delete(x.p); else f.off.add(x.p); b.querySelector(".jcount").textContent = L.filter((y) => !f.off.has(y.p)).length.toLocaleString() + " of " + L.length.toLocaleString() + " ticked"; syncCat(); };
      const t = el("span", "jp", x.p); t.title = x.p;
      r.append(c, t, el("span", "dim", ago(x.m)), el("b", null, fmtSize(x.s))); list.appendChild(r);
    }
    if (L.length > f.shown) { const more = btn("Show " + Math.min(1000, L.length - f.shown).toLocaleString() + " more (" + (L.length - f.shown).toLocaleString() + " not shown)", "ghost small", () => { f.shown += 1000; paint(); }); list.appendChild(more); }
  }
  q.oninput = () => { f.q = q.value.trim(); f.shown = 300; paint(); };
  paint();
}
function sumJunk() {
  let s = 0, any = false;
  for (const j of JUNK) { const c = junkChosen(j); s += c.size; if (c.size || (c.files && c.files.length)) any = true; }
  $("junkMsg").textContent = JUNK.length ? fmtSize(JUNK.reduce((a, j) => a + j.size, 0)) + " of junk found · " + fmtSize(s) + " chosen" : "No junk found.";
  $("junkGo").disabled = !any; $("junkGo").textContent = "Clean " + fmtSize(s);
}
async function cleanJunk() {
  const ids = [], files = {}, names = []; let nFiles = 0;
  for (const j of JUNK) {
    const c = junkChosen(j);
    if (c.files) { if (!c.files.length) continue; { files[j.id] = c.files.map((x) => x.p); nFiles += c.files.length; } names.push(j.name + (c.all ? "" : " (" + c.files.length.toLocaleString() + " ticked files)")); }
    else if (junkOn(j.id)) { ids.push(j.id); names.push(j.name); }
  }
  if (!ids.length && !nFiles) return;
  if (!(await ask("Clean " + names.join(", ") + "? " + (OPT.forGood ? "This is for good (Settings → Remove for good is on)." : "The files go to the " + (WIN() ? "Recycle Bin" : "Trash") + " (empty it to get the space back)."), "Clean", "Cancel"))) return;
  $("junkGo").disabled = true; $("junkMsg").textContent = "Cleaning…";
  try { const r = jobOf(await st("junkCleanPick", { ids: [], files, toBin: !OPT.forGood })); toast("Freed " + fmtSize(r.freed) + " (" + r.removed.toLocaleString() + " files)." + (r.failed ? " " + r.failed.toLocaleString() + " were in use and stayed." : ""), false, 8000); }
  catch (e) { toast(plain(e), true); }
  for (const k of Object.keys(JF)) delete JF[k];
  loadJunk(); loadDrives();
}
// ---- Leftovers (orphans)
let ORPH = [];
async function loadOrphans() {
  $("orphList").textContent = ""; $("orphMsg").textContent = "Looking… (this reads the size of each folder, it can take a minute)"; $("orphGo").disabled = true;
  progress.orphans = (x) => { if (x && x.step !== "Done") $("orphMsg").textContent = "Looking… " + x.step + (x.total ? " · " + x.done.toLocaleString() + " / " + x.total.toLocaleString() + " folders" : "") + (x.found ? " · " + x.found + " found" : ""); };
  try { ORPH = jobOf(await st("orphans", { recentToo: OPT.recentToo })); drawOrphans(); } catch (e) { $("orphMsg").textContent = plain(e); }
  finally { progress.orphans = null; }
}
function drawOrphans() {
  const box = $("orphList"); box.textContent = "";
  const q = $("orphQ").value.trim().toLowerCase();
  hidBar("hidOrph", drawOrphans, false);
  for (const o of ORPH.filter((o) => (!q || o.path.toLowerCase().includes(q)) && !isHidden(o.path, 0, true))) {
    const row = el("div", "pick");
    const c = el("input"); c.type = "checkbox"; c.dataset.p = o.path; c.onchange = sumOrph;
    const t = el("div", "t"); t.append(el("span", null, o.name), el("small", "mono", o.path), el("small", null, o.why + " Changed " + ago(o.m) + "."));
    const inside = el("div", "inside"); inside.hidden = true;
    const acts = el("div", "acts");
    acts.appendChild(btn("Look inside", "ghost small", async () => {
      if (!inside.hidden) { inside.hidden = true; return; }
      inside.hidden = false; inside.textContent = "…";
      try { const l = await st("list", { path: o.path }); inside.textContent = ""; for (const f of l.slice(0, 60)) inside.appendChild(el("div", null, (f.dir ? "📁 " : "") + f.n + (f.dir ? "" : " · " + fmtSize(f.s)) + " · " + ago(f.m))); if (l.length > 60) inside.appendChild(el("div", "dim", "…and " + (l.length - 60) + " more")); }
      catch (e) { inside.textContent = plain(e); }
    }));
    if (DESK) acts.appendChild(btn("Show", "ghost small", () => st("show", { path: o.path })));
    acts.appendChild(btn("Hide", "ghost small", () => hidePath(o.path, drawOrphans), "Leave this one out of the list from now on (nothing is removed)"));
    t.append(acts, inside);
    const lab = el("label", "cb"); lab.appendChild(c);
    row.append(lab, t, el("b", "sz", fmtSize(o.size)));
    box.appendChild(row);
  }
  sumOrph();
}
function sumOrph() {
  const ps = [...$("orphList").querySelectorAll("input:checked")].map((c) => c.dataset.p), s = ORPH.filter((o) => ps.includes(o.path)).reduce((a, o) => a + o.size, 0);
  const vis = ORPH.filter((o) => !isHidden(o.path, 0, true)), hn = ORPH.length - vis.length;
  $("orphMsg").textContent = ORPH.length ? vis.length + " leftover" + (vis.length === 1 ? "" : "s") + ", " + fmtSize(vis.reduce((a, o) => a + o.size, 0)) + (hn ? " (" + hn + " hidden)" : "") + ". Nothing is chosen for you: look at each one first." : "No leftovers found.";
  $("orphGo").disabled = !ps.length; $("orphGo").textContent = ps.length ? "Remove " + ps.length + " (" + fmtSize(s) + ")" : "Remove the chosen ones";
}
// ---- Hidden: single files / folders you don't want listed any more, or every file with one safety label. Kept on
// this device only (nothing is removed or changed on the disk); "Hidden" in each list shows them and brings them back.
const HID = Object.assign({ paths: [], levels: [] }, store.get("hidden", {}));
const hidKey = (p) => String(p || "").toLowerCase();
const hidSet = () => (HID._s || (HID._s = new Set(HID.paths.map(hidKey))));
const hidSave = () => { HID._s = null; store.set("hidden", { paths: HID.paths, levels: HID.levels }); };
const levelOf = (p, size) => { try { const x = EX.file(p, size); return (x && x.level) || ""; } catch (e) { return ""; } };
const isHidden = (p, size, noLevel) => hidSet().has(hidKey(p)) || (!noLevel && HID.levels.includes(levelOf(p, size)));
function hidePath(p, redraw) { if (!hidSet().has(hidKey(p))) { HID.paths.push(p); hidSave(); } redraw(); toast("Hidden. It's still on the disk; bring it back under Hidden."); }
const HIDOPEN = {}, HIDQ = {};
/** The line above a list: hide every file with a label (files only), and the hidden ones with a search and Show again. */
function hidBar(id, redraw, levels) {
  const box = $(id); if (!box) return; box.textContent = "";
  const hl = el("div", "hl");
  if (levels) {
    hl.appendChild(el("span", null, "Hide all:"));
    for (const [k, name] of [["safe", "Safe"], ["usually", "Usually safe"], ["careful", "Careful"], ["dont", "Don't unless you know"]]) {
      const b = btn(name, "", () => { const i = HID.levels.indexOf(k); if (i < 0) HID.levels.push(k); else HID.levels.splice(i, 1); hidSave(); redraw(); }, "Leave every file with this label out of the lists (press again to show them)");
      b.classList.toggle("on", HID.levels.includes(k)); b.setAttribute("aria-pressed", HID.levels.includes(k) ? "true" : "false"); hl.appendChild(b);
    }
  }
  const n = HID.paths.length;
  const hb = btn("Hidden (" + n + ")", "", () => { HIDOPEN[id] = !HIDOPEN[id]; hidBar(id, redraw, levels); }, "The ones you hid one by one"); hb.classList.toggle("on", !!HIDOPEN[id]); hb.disabled = !n && !HIDOPEN[id];
  hl.appendChild(hb); box.appendChild(hl);
  if (HIDOPEN[id]) {
    const hbx = el("div", "hbox");
    const top = el("div", "hrow"); const q = el("input"); q.type = "search"; q.placeholder = "Search the hidden ones"; q.value = HIDQ[id] || ""; q.style.flex = "1";
    const list = el("div");
    const paint = () => {
      list.textContent = ""; const s = (HIDQ[id] || "").trim().toLowerCase(), shown = HID.paths.filter((p) => !s || p.toLowerCase().includes(s));
      if (!shown.length) list.appendChild(el("div", "dim", n ? "Nothing matches." : "Nothing is hidden."));
      for (const p of shown.slice(0, 300)) { const r = el("div", "hrow"); r.append(el("span", null, p), btn("Show again", "ghost small", () => { HID.paths = HID.paths.filter((x) => x !== p); hidSave(); redraw(); })); list.appendChild(r); }
      if (shown.length > 300) list.appendChild(el("div", "dim", "…and " + (shown.length - 300) + " more (search to find one)"));
    };
    q.oninput = () => { HIDQ[id] = q.value; paint(); };
    top.append(q, btn("Show all again", "ghost small", () => { HID.paths = []; hidSave(); redraw(); }));
    hbx.append(top, list); box.appendChild(hbx); paint();
  }
}
// ---- Big & old
const BIG = { min: 100, age: 0 };
async function drawBigOld() {
  const box = $("bigList"); box.textContent = "";
  if (!SCAN) { $("bigMsg").textContent = "Scan a drive first (Space): the big files come from the scan."; }
  else {
    const cut = BIG.age ? Date.now() - BIG.age * 86400000 : Infinity;
    const all = SCAN.big.filter((f) => f.s >= BIG.min * 1048576 && f.m < cut), list = all.filter((f) => !isHidden(f.p, f.s));
    $("bigMsg").textContent = list.length + " file" + (list.length === 1 ? "" : "s") + ", " + fmtSize(list.reduce((a, f) => a + f.s, 0)) + (all.length > list.length ? " · " + (all.length - list.length) + " hidden" : "") + " (from the scan of " + SCAN.root + ", " + ago(SCAN.at) + ")";
    for (const f of list.slice(0, 500)) box.appendChild(fileRow(f, sumBig, drawBigOld));
  }
  hidBar("hidBig", drawBigOld, true);
  sumBig();
  // old installers and archives in Downloads
  const od = $("oldDl"); od.textContent = "";
  try {
    const l = (await st("oldDownloads", { days: 30 })).filter((f) => !isHidden(f.p, f.s));
    od.textContent = ""; $("oldDlHead").hidden = !l.length;
    for (const f of l) od.appendChild(fileRow(f, sumBig, drawBigOld));
  } catch (e) { }
}
function fileRow(f, onPick, redraw) {
  const row = el("div", "pick");
  const c = el("input"); c.type = "checkbox"; c.dataset.p = f.p; c.dataset.s = f.s; c.onchange = onPick;
  const name = f.p.split(/[\\/]/).pop();
  const t = el("div", "t"); t.append(el("span", null, name), el("small", "mono", f.p), el("small", null, "Changed " + ago(f.m)));
  { const x = EX.line(EX.file(f.p, f.s), true); if (x) t.appendChild(x); }       // what kind of file, how safe, what happens after
  const acts = el("div", "acts"); if (DESK) { acts.append(btn("Open", "ghost small", () => st("open", { path: f.p })), btn("Show", "ghost small", () => st("show", { path: f.p }))); }
  { const ab = EX.askButton("file", { platform: INFO.platform, path: f.p, size: fmtSize(f.s) }, t); if (ab) acts.appendChild(ab); }
  if (redraw) acts.appendChild(btn("Hide", "ghost small", () => hidePath(f.p, redraw), "Leave this file out of the lists from now on (nothing is removed)"));
  t.appendChild(acts);
  const lab = el("label", "cb"); lab.appendChild(c);
  row.append(lab, t, el("b", "sz", fmtSize(f.s)));
  return row;
}
function sumBig() {
  const cs = [...document.querySelectorAll("#c-big input:checked")], s = cs.reduce((a, c) => a + +c.dataset.s, 0);
  $("bigGo").disabled = !cs.length; $("bigGo").textContent = cs.length ? "Remove " + cs.length + " (" + fmtSize(s) + ")" : "Remove the chosen ones";
}
// ---- Duplicates
let DUP = null;
// the smallest file compared (Settings → Duplicates), said on the screen, so small files left out never look like a miss
const dupMinLabel = () => { const v = OPT.dupMB; return v < 1 ? Math.round(v * 1000) + " KB" : v + " MB"; };
function drawDupMin() { const e = $("dupMin"); if (e) e.textContent = "Only files of " + dupMinLabel() + " or more (Settings → Duplicates)."; }
async function findDupes() {
  const p = $("dupPath").value.trim(); if (!p) { toast("Choose a folder first.", true); return; }
  $("dupList").textContent = ""; $("dupMsg").textContent = "Looking…"; $("dupStop").hidden = false; $("dupGo").disabled = true;
  progress.dupes = (x) => { $("dupMsg").textContent = x.step + "… " + (x.total ? x.done + " / " + x.total : x.done.toLocaleString() + " files"); };
  try { DUP = jobOf(await st("dupes", { path: p, minMB: OPT.dupMB })); drawDupes(); }
  catch (e) { $("dupMsg").textContent = plain(e); }
  finally { $("dupStop").hidden = true; progress.dupes = null; }
}
function drawDupes() {
  const box = $("dupList"); box.textContent = "";
  const extra = DUP.groups.reduce((a, g) => a + g.s * (g.files.length - 1), 0);
  hidBar("hidDup", drawDupes, true);
  // a hidden copy isn't listed; a group with fewer than two copies left to show isn't listed either
  const groups = DUP.groups.map((g) => ({ g, files: g.files.filter((f) => !isHidden(f.p, g.s)) })).filter((x) => x.files.length > 1), hg = DUP.groups.length - groups.length;
  for (const { g, files } of groups.slice(0, 400)) {
    const card = el("div", "dup"); card._g = { g, files };
    card.appendChild(el("div", "dim", g.files.length + " copies · " + fmtSize(g.s) + " each" + (files.length < g.files.length ? " · " + (g.files.length - files.length) + " hidden" : "")));
    for (const f of files) { card.appendChild(fileRow({ p: f.p, s: g.s, m: f.m }, sumDup, drawDupes));
      // a hard link: the same file under more names; removing this name frees nothing while another name is left
      if (f.links > 1) card.appendChild(el("div", "dim small", "↳ This file has " + f.links + " names (hard links): removing this one frees nothing while another name is left."));
    }
    box.appendChild(card);
  }
  $("dupMsg").textContent = DUP.groups.length ? DUP.groups.length + " group" + (DUP.groups.length > 1 ? "s" : "") + " of same files · " + fmtSize(extra) + " could be freed by keeping one of each" + (DUP.stopped ? " (stopped early)" : "") + (DUP.linked ? " · " + DUP.linked + " hard link" + (DUP.linked > 1 ? "s" : "") + " left out (the same file under another name, not a copy)" : "") : "No duplicates of " + dupMinLabel() + " or more. Smaller files aren't checked: change it in Settings" + (DUP.stopped ? " (stopped early)." : ".");
  sumDup();
}
/* Duplicates → Recommend hard links: which groups are good to turn into one file under several names, and why.
   Good: files that are only read (videos, pictures, music, archives, installers, disc images, PDFs and e-books), with
   every copy on the same drive. Left alone: anything that gets edited or patched in place (documents, saves, settings,
   databases, game data a launcher updates), and files in Windows or program folders. Only ticks; nothing is replaced. */
const REC_GOOD = /\.(mp4|mkv|mov|avi|webm|wmv|m4v|ts|mts|m2ts|jpe?g|png|gif|webp|heic|bmp|tiff?|raw|cr2|nef|arw|dng|avif|mp3|flac|wav|m4a|aac|ogg|opus|wma|zip|7z|rar|tar|gz|xz|bz2|exe|msi|msix|appx|apk|apks|xapk|iso|img|dmg|pdf|epub|mobi|cbz|cbr|ttf|otf)$/i;
const REC_GAME = /\.(pak|vpk|bundle|assets?|bsa|ba2|ucas|utoc|forge|bin|dll|sys|so)$/i;
function linkAdvice(files) {
  const ps = files.map((f) => f.p);
  if (ps.some((p) => /[\\/](windows|program files( \(x86\))?|programdata)[\\/]/i.test(p))) return { ok: false, why: "in a Windows or program folder: programs and their updaters manage these files themselves" };
  const drv = (p) => { const m = /^([a-z]):/i.exec(p); return m ? m[1].toLowerCase() : /^\\\\/.test(p) ? p.split(/[\\/]/).slice(0, 4).join("/").toLowerCase() : ""; };
  if (WIN() && new Set(ps.map(drv)).size > 1) return { ok: false, why: "the copies are on different drives (hard links stay on one drive)" };
  if (ps.some((p) => REC_GAME.test(p))) return { ok: false, why: "game or program data: an update can change it in place, which would change every copy at once" };
  if (ps.every((p) => REC_GOOD.test(p))) return { ok: true, why: "files that are read and never changed" };
  return { ok: false, why: "may be edited (documents, saves, settings, databases…): a change through one name would show under every name" };
}
function recommendLinks() {
  let groups = 0, copies = 0, freed = 0, left = 0;
  for (const card of $("dupList").children) {
    const x = card._g; if (!x) continue;
    for (const o of card.querySelectorAll(".rec")) o.remove();
    const cs = [...card.querySelectorAll("input")], a = linkAdvice(x.files);
    const note = el("div", "rec" + (a.ok ? " yes" : ""), (a.ok ? "✦ Recommended for hard links: " : "Not recommended for hard links: ") + a.why + ".");
    card.insertBefore(note, card.children[1] || null);
    if (!a.ok) { cs.forEach((c) => (c.checked = false)); left++; continue; }
    // the copy that stays: the one that already has the most names (so links made before aren't split), then the oldest
    let k = 0; x.files.forEach((f, i) => { const b = x.files[k]; if ((f.links || 1) > (b.links || 1) || ((f.links || 1) === (b.links || 1) && f.m < b.m)) k = i; });
    const kp = x.files[k].p;
    cs.forEach((c) => (c.checked = c.dataset.p !== kp));
    groups++; copies += cs.length - 1; freed += x.g.s * x.files.filter((f, i) => i !== k && !(f.links > 1)).length;
  }
  sumDup();
  toast(groups ? "Ticked " + copies + " cop" + (copies > 1 ? "ies" : "y") + " in " + groups + " group" + (groups > 1 ? "s" : "") + " (about " + fmtSize(freed) + " would be freed)." + (left ? " " + left + " group" + (left > 1 ? "s" : "") + " left alone; each says why." : "") + " Nothing is replaced until you press Replace with hard links." : "No group here is good for hard links; each one says why.", !groups, 10000);
}
function pickDupes(keep) {          // all but one of each group: the newest or the oldest stays
  for (const card of $("dupList").children) {
    const cs = [...card.querySelectorAll("input")]; if (!cs.length) continue;
    const ms = cs.map((c) => DUP.groups.flatMap((g) => g.files).find((f) => f.p === c.dataset.p).m);
    const k = ms.indexOf(keep === "new" ? Math.max(...ms) : Math.min(...ms));
    cs.forEach((c, i) => (c.checked = i !== k));
  }
  sumDup();
}
function sumDup() {
  const cs = [...$("dupList").querySelectorAll("input:checked")], s = cs.reduce((a, c) => a + +c.dataset.s, 0);
  // never every copy of one file
  const all = [...$("dupList").children].some((card) => { const x = card.querySelectorAll("input"); return x.length && [...x].every((c) => c.checked); });
  $("dupWarn").hidden = !all;
  $("dupGo").disabled = !cs.length || all; $("dupGo").textContent = cs.length ? "Remove " + cs.length + " (" + fmtSize(s) + ")" : "Remove the chosen ones";
  // Windows and Linux: the ticked copies can become hard links to the one kept (not on the phone)
  $("dupLink").hidden = !DESK; $("dupRec").hidden = !DESK || !$("dupList").children.length; $("dupLink").disabled = !cs.length || all; $("dupLink").textContent = cs.length ? "Replace " + cs.length + " with hard links" : "Replace with hard links";
}
/* Duplicates → Replace with hard links: each ticked copy becomes another name of a copy that stays unticked in its group
   (on the same drive). Asked first, with what it means; only for files that are read and never changed. */
async function linkDupes() {
  const pairs = [];
  for (const card of $("dupList").children) {
    const cs = [...card.querySelectorAll("input")]; if (!cs.length) continue;
    const keep = cs.find((c) => !c.checked); if (!keep) continue;
    for (const c of cs) if (c.checked) pairs.push({ p: c.dataset.p, keep: keep.dataset.p });
  }
  if (!pairs.length) return;
  const ok = await ask("Replace " + pairs.length + " cop" + (pairs.length > 1 ? "ies" : "y") + " with hard links?\n\n" +
    "Each ticked copy becomes another name of the copy you keep in its group: one file on the disk, under every name.\n\n" +
    "⚠ Only for files that are read and never changed (installers, pictures, videos, music, archives). A change made through one name shows under every name, " +
    "and a program that saves by writing a new file splits them into copies again. Not for documents you edit, game saves, settings or databases.\n\n" +
    "Each name keeps its place, but takes the kept copy's dates. The ticked copies' own data is replaced, not moved to the " + (WIN() ? "Recycle Bin" : "Trash") + ". " +
    "Only on the same drive as the kept copy, and only on drives that can (NTFS, Linux drives).", "Replace with hard links", "Cancel");
  if (!ok) return;
  toast("Replacing with hard links…", false, 60000);
  let r; try { r = await st("hardlink", { pairs }); } catch (e) { toast(plain(e), true); return; }
  const n = r.done.length;
  toast(n ? "Replaced " + n + " with hard links (" + fmtSize(r.freed) + " freed)." + (r.failed.length ? " " + r.failed.length + " weren't: " + r.failed[0].e + "." : "") : "None was replaced: " + (r.failed[0] ? r.failed[0].e : "nothing to do") + ".", !n, 9000);

  if (n) { const g = new Set(r.done); for (const gr of DUP.groups) gr.files = gr.files.filter((f) => !g.has(f.p)); DUP.groups = DUP.groups.filter((gr) => gr.files.length > 1); drawDupes(); loadDrives(); }
}
async function removeChecked(box, after) {
  const cs = [...box.querySelectorAll("input:checked")]; if (!cs.length) return;
  const gone = await removePaths(cs.map((c) => c.dataset.p));
  if (gone.length) { const g = new Set(gone); if (SCAN) SCAN.big = SCAN.big.filter((f) => !g.has(f.p)); after(g); loadDrives(); }
}

/* ================================================================ tabs, settings, start */
let tab = "space";
function show(t) {
  tab = t;
  for (const b of $("tabs").children) b.classList.toggle("on", b.dataset.tab === t);
  for (const s of ["space", "find", "clean", "split", "set"]) $("tab-" + s).hidden = s !== t;
  if (t === "split" && window.SPUI) SPUI.shown();
  if (t === "find" && window.FINDUI) FINDUI.shown();
  if (t === "clean" && !JUNK.length && cleanTab === "junk") loadJunk();
  if (t === "space") applyLevel(); else document.body.classList.toggle("wzwide", (t === "find" || t === "split") && !PHONE);      // Find gets the whole width too
  window.scrollTo(0, 0);
}
window.goBack = () => {                 // Android Back: up one folder in the map, then back to the first tab
  if (tab === "space" && OPT.level === "basic" && mapView && mapView.where === "map" && mapView.path.length > 1) { mapView.path.pop(); drawMap(); return true; }
  if (tab === "space" && OPT.level !== "basic" && SPACE.back()) return true;
  if (tab !== "space") { show("space"); return true; }
  return false;
};
async function loadDrives() { try { INFO.drives = await st("drives"); drawDrives($("drives"), INFO.drives, scanHere); SPACE.setDrives(INFO.drives); } catch (e) { } }
// after a scan: what compression saves and what small files waste (exact sizes; Windows without the reader: worked out)
function roomLine(m) {
  if (!m) return "";
  const parts = [];
  if (m.saved > 0) parts.push("compression and sparse files save " + fmtSize(m.saved));
  if (m.waste > 0) parts.push((m.exact ? "" : "about ") + fmtSize(m.waste) + " taken beyond the files' sizes (whole clusters)");
  if (m.links > 0) parts.push(m.links.toLocaleString() + " hard link" + (m.links > 1 ? "s" : "") + " counted once");
  return (parts.length ? " · " + parts.join(" · ") : "") + (m.how === "fast" ? " · read from the file table" : "");
}
function bindSettings() {
  const sw = (id, k, after) => { $(id).checked = !!OPT[k]; $(id).onchange = () => { OPT[k] = $(id).checked; saveOpt(); if (after) after(); }; };
  sw("oForGood", "forGood");
  sw("oFindScan", "findScan"); sw("oFindWatch", "findWatch", () => { if (window.FINDUI) FINDUI.watch(); }); sw("oRecent", "recentToo", () => { ORPH = []; $("orphList").textContent = ""; $("orphMsg").textContent = "Press Look for leftovers."; });
  const chip = (box, k, vals, fmt, after) => { const b = $(box); b.textContent = ""; for (const v of vals) { const x = btn(fmt(v), "", () => { OPT[k] = v; saveOpt(); chip(box, k, vals, fmt, after); if (after) after(); }); x.classList.toggle("on", OPT[k] === v); b.appendChild(x); } };
  // Settings → Reading the drives (Windows, once the app said what it runs on): Normal, or Fast (the NTFS file table, as administrator)
  bindSettings.read = () => {
    if (!(WIN() && DESK && INFO.exact)) return;
    $("readCard").hidden = false;
    const need = () => { $("readAdmin").hidden = !(OPT.readFast && !INFO.admin); };
    chip("oRead", "readFast", [false, true], (v) => (v ? "Fast (administrator)" : "Normal"), need); need();
  };
  chip("oBig", "bigMB", [10, 25, 100, 500], (v) => v + " MB");
  chip("oDup", "dupMB", [0.1, 1, 10, 100], (v) => (v < 1 ? v * 1000 + " KB" : v + " MB"));
}
function chips(box, vals, cur, fmt, on) { box.textContent = ""; for (const v of vals) { const b = btn(fmt(v), "", () => { on(v); chips(box, vals, v, fmt, on); }); b.classList.toggle("on", v === cur); box.appendChild(b); } }

(async () => {
  $("tabs").onclick = (e) => { const b = e.target.closest("button[data-tab]"); if (b) show(b.dataset.tab); };
  $("cleanTabs").onclick = (e) => { const b = e.target.closest("button[data-c]"); if (b) { showClean(b.dataset.c); if (b.dataset.c === "junk" && !JUNK.length) loadJunk(); } };
  $("scanStop").onclick = () => st("stop", { kind: "scan" });
  $("scanFolder").onclick = async () => { const p = DESK ? (await st("pickFolder")).path : await agPrompt("Folder to scan", INFO.home || "/storage/emulated/0"); if (p) scanHere(p); };
  $("junkAgain").onclick = loadJunk; $("junkGo").onclick = cleanJunk;
  $("orphFind").onclick = loadOrphans; $("orphQ").oninput = drawOrphans;
  $("orphGo").onclick = () => removeChecked($("orphList"), (g) => { ORPH = ORPH.filter((o) => !g.has(o.path)); drawOrphans(); });
  chips($("bigMin"), [25, 100, 500, 1024], BIG.min, (v) => (v >= 1024 ? v / 1024 + " GB+" : v + " MB+"), (v) => { BIG.min = v; drawBigOld(); });
  chips($("bigAge"), [0, 180, 365, 730], BIG.age, (v) => (v ? "not changed in " + (v >= 365 ? v / 365 + " year" + (v > 365 ? "s" : "") : "6 months") : "any age"), (v) => { BIG.age = v; drawBigOld(); });
  $("bigGo").onclick = () => removeChecked($("c-big"), () => drawBigOld());
  $("dupLink").onclick = linkDupes;
  try {
    AGC.mount($("agcBox"));
    // what each switch stops in this app (shown beside the list and in the pop-up before it goes off)
    AGC.aiUses(["✨ Ask AI on an item in Clean up (Leftovers, Big & old, Duplicates…): more about that kind of file"]);
    AGC.netUses(["Search the web on a program in Uninstall (opens your browser)", "✨ Ask AI's web search"]);
  } catch (e) {}
  $("dupGo").onclick = () => removeChecked($("dupList"), (g) => { for (const gr of DUP.groups) gr.files = gr.files.filter((f) => !g.has(f.p)); DUP.groups = DUP.groups.filter((gr) => gr.files.length > 1); drawDupes(); });
  $("dupFind").onclick = findDupes; $("dupStop").onclick = () => st("stop", { kind: "dupes" });
  $("dupRec").onclick = recommendLinks; $("dupNew").onclick = () => pickDupes("new"); $("dupOld").onclick = () => pickDupes("old");
  $("dupPick").onclick = async () => { if (DESK) { const r = await st("pickFolder"); if (r.path) $("dupPath").value = r.path; } };
  window.addEventListener("resize", () => { if (mapView) { clearTimeout(window.__rz); window.__rz = setTimeout(drawMap, 150); } });
  bindSettings(); SPACE.bind(); drawLevelChips(); drawDupMin();
  $("forgetScans").onclick = async () => { await st("forgetScans"); KEPT.clear(); loadSaved(); toast("The saved scans are forgotten (this one stays on screen until the app closes)."); };
  $("forgetScans").closest(".sw").hidden = !DESK;
  $("wzLevel").onclick = (e) => { const b = e.target.closest("button[data-l]"); if (b) setLevel(b.dataset.l); };
  for (const b of $("wzLevel").children) b.classList.toggle("on", b.dataset.l === OPT.level);
  $("drivesCard").hidden = !PHONE;          // a computer picks the drive in the bar above the view (as in WizTree)
  document.body.classList.toggle("wzwide", !PHONE);
  if (DESK) $("winCard").hidden = false;      // Settings → Window: the tray and start switches
  initUpdates();
  ["dragover", "drop"].forEach((t) => document.addEventListener(t, (e) => e.preventDefault()));

  if (!DESK && !PHONE) { $("drives").appendChild(el("div", "empty", "Open this in the aGoldenStorage app.")); return; }
  try { INFO = Object.assign(INFO, await st("info")); } catch (e) { toast(plain(e), true); }
  if (bindSettings.read) bindSettings.read();
  $("dupPath").value = INFO.home || ""; $("dupPick").hidden = !DESK; $("scanFolder").textContent = DESK ? "Scan a folder…" : "Scan a folder…";
  $("forGoodHint").textContent = PHONE ? "On Android, removing is always for good (there's no Recycle Bin for these files)." : "Off: removed files go to the " + (WIN() ? "Recycle Bin" : "Trash") + " (empty it to get the space back).";
  if (PHONE && !INFO.allFiles) { $("permCard").hidden = false; $("permGo").onclick = async () => { await st("askAllFiles"); }; }
  if (PHONE) $("rootInfo").textContent = INFO.root ? "Root: allowed. App caches, app data and system folders can be read too." : "Root: not allowed (or not rooted). Only the shared storage can be read; grant root to aGoldenStorage to see app caches and data.";
  drawDrives($("drives"), INFO.drives, scanHere); SPACE.setDrives(INFO.drives);
  // the last scan comes back right away (kept when it was made); Scan brings it up to date
  if (DESK && !SCAN) {
    try {
      const r = await st("loadScan", {});
      if (r && r.tree && !SCAN) showScan(r, true);
    } catch (e) { }
  }
  loadSaved();
})();
// Android: back from the "access to all files" screen
window.__stResume = async () => { if (!PHONE) return; try { INFO = Object.assign(INFO, await st("info")); $("permCard").hidden = !!INFO.allFiles; drawDrives($("drives"), INFO.drives, scanHere); } catch (e) {} };

// AI turned on or off in Settings → AI/Internet: the ✨ Ask AI buttons appear or go
// at once in Clean up's lists, without Look again or a restart
window.addEventListener("agclaude-change", () => {
  try { drawJunk(); } catch (e) {}
  try { drawBigOld(); } catch (e) {}
  try { if (typeof DUP !== "undefined" && DUP && DUP.groups) drawDupes(); } catch (e) {}
});
