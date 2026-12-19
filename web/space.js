/* aGoldenStorage: the Space tab, laid out like WizTree.
 *   top bar     the drive (or a folder) to read, Scan, how long it took, and what's selected (size, used, free)
 *   left        Tree view (folders and files with their % of the folder, size, allocated, items, files, folders,
 *               last change; click a column to sort) or File view (the biggest files of all, with a filter)
 *   right       every extension with its colour, kind, % of the whole, size, allocated and number of files
 *               (click one to light it up in the map and to filter the file view)
 *   bottom      the map: every folder and file as a box as big as the room it takes, coloured by extension
 *               (hover: its path below; click: select it in the tree; double-click a folder: zoom in; right-click: menu)
 * The split lines can be dragged (kept on this device). Uses app.js (st, el, btn, fmtSize, store, removePaths…). */
"use strict";
const SPACE = (() => {
  let S = null, mapRoot = null, sel = null, view = "tree", extSel = "", filter = "";
  const open = new Set();
  let sortT = { k: "s", d: -1 }, sortF = { k: "s", d: -1 }, sortE = { k: "a", d: -1 };
  const parent = new WeakMap();
  const ROW = 22;
  const $ = (id) => document.getElementById(id);

  /* ---- the data: what each folder holds, filled in where an older reader (the phone's) didn't say */
  function prep(scan) {
    (function walk(n, p) {
      if (p) parent.set(n, p);
      n.d = n.d || []; n.x = n.x || [];
      let dc = 0, a = 0, m = n.m || 0;
      for (const c of n.d) { walk(c, n); dc += (c.dc || 0) + 1; a += c.a; if ((c.m || 0) > m) m = c.m; }
      for (const x of n.x) { if (x.a == null) x.a = x.s; if ((x.m || 0) > m) m = x.m; a += x.a; parent.set(x, n); }
      if (n.more && n.moreA == null) n.moreA = n.more;
      a += n.moreA || 0;
      if (n.dc == null) n.dc = dc;
      if (n.a == null || (!n.a && a)) n.a = a;      // 0 is a real answer (all its files kept in the file table)
      n.m = m;
    })(scan.tree, null);
    if (!scan.top) scan.top = (scan.big || []).map((b) => ({ p: b.p, s: b.s, a: b.s, m: b.m }));
    const ex = Object.entries(scan.exts || {}).map(([e, v]) => ({ e, s: v.s, a: v.a == null ? v.s : v.a, c: v.c }));
    ex.sort((x, y) => y.a - x.a);
    scan.extList = ex;
    // colours for the extensions that take the most room (WizTree-style), the rest grey
    const PAL = ["#e07b1c", "#c9c41a", "#2fa84a", "#8a3fe0", "#d63fa0", "#3b7be0", "#20c0c0", "#e03b3b", "#7ab82a", "#e0a33b", "#5a5ae0", "#b03fd6",
      "#1fa07a", "#d0507a", "#3fa0e0", "#a0a02a", "#e05a1c", "#6a3fb0", "#2a8ad0", "#c03f6a", "#4ac04a", "#d08a2a", "#7a7ae0", "#2ac08a"];
    scan.color = {}; ex.slice(0, PAL.length).forEach((x, i) => { scan.color[x.e] = PAL[i]; });
  }
  const extOf = (name) => { const m = /\.[^.\\/]{1,16}$/.exec(name || ""); return m ? m[0].toLowerCase() : "(none)"; };
  const colorOf = (name) => (S && S.color[extOf(name)]) || "#5b5f66";
  const pathOf = (n) => { const parts = []; let c = n; while (c) { parts.unshift(c.n); c = parent.get(c); } const root = parts.shift(); const sep = /\\/.test(root) || /^[A-Za-z]:/.test(root) ? "\\" : "/"; return parts.length ? root.replace(/[\\/]+$/, "") + sep + parts.join(sep) : root; };
  const isDir = (n) => !!(n && n.d);
  const items = (n) => (n.f || 0) + (n.dc || 0);
  const pad = (v) => String(v).padStart(2, "0");
  const when = (t) => { if (!t) return ""; const d = new Date(t); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); };
  const KIND = { ".exe": "Application", ".dll": "Application extension", ".sys": "System file", ".msi": "Windows Installer package", ".cab": "Cabinet file", ".zip": "Compressed archive",
    ".7z": "7-Zip archive", ".rar": "RAR archive", ".iso": "Disc image", ".vhdx": "Virtual disk", ".vhd": "Virtual disk", ".mp4": "MP4 video", ".mkv": "Matroska video", ".webm": "WebM video",
    ".mov": "QuickTime video", ".avi": "AVI video", ".mp3": "MP3 sound", ".wav": "Wave sound", ".flac": "FLAC sound", ".ogg": "Ogg sound", ".jpg": "JPEG picture", ".jpeg": "JPEG picture",
    ".png": "PNG picture", ".gif": "GIF picture", ".webp": "WebP picture", ".heic": "HEIC picture", ".pdf": "PDF document", ".txt": "Text document", ".log": "Log file", ".json": "JSON file",
    ".js": "JavaScript file", ".html": "Web page", ".tmp": "Temporary file", ".dmp": "Memory dump", ".db": "Database", ".pak": "Game package", ".apk": "Android app", ".bin": "Binary file",
    ".dat": "Data file", ".ttf": "Font", ".otf": "Font", ".docx": "Word document", ".xlsx": "Excel workbook", ".pptx": "PowerPoint presentation", ".lnk": "Shortcut", ".ini": "Settings file" };
  const kindName = (e) => (e === "(none)" ? "(No extension)" : KIND[e] || e.slice(1).toUpperCase() + " file");

  /* ---- the top bar */
  /* ---- pick D (computer): the column on the left. The drives (a click shows its saved scan, or scans it), how full the
     picked one is and what takes its room, its biggest folders, and the scans kept. Built from what the app already has. */
  let DRV = [];
  function drawAside() {
    const box = $("wzDrives"); if (!box) return; box.textContent = "";
    const sa = $("wzScanAll"); if (sa) sa.hidden = DRV.length < 2;
    const saved = typeof SAVED !== "undefined" ? SAVED : [], cur = S && S.root;
    if (!DRV.length) box.appendChild(el("div", "dim", "No drives found."));
    for (const d of DRV) {
      const used = Math.max(0, d.total - d.free), pct = d.total ? Math.round((used / d.total) * 100) : 0, kept = saved.find((x) => same(x.root, d.path));
      const b = el("button", "wzdrv" + (cur && same(cur, d.path) ? " on" : "")); b.type = "button";
      const letter = String(d.path).replace(/[\\/]+$/, "") || d.path;
      const ic = el("span", "ic", letter.length <= 3 ? letter : "▣"); const nm = el("span", "nm2", d.label || letter); if (d.label) nm.append(" ", el("small", null, letter));
      const bar = el("div", "bar2"); const i = el("i", pct >= 90 ? "full" : ""); i.style.width = pct + "%"; bar.appendChild(i);
      b.append(ic, nm, el("span", "fr", fmtSize(d.free) + " free"), bar, el("span", "sub", fmtSize(used) + " used of " + fmtSize(d.total)));
      b.title = kept ? "Show its last scan (Scan brings it up to date)" : "Scan this drive";
      b.onclick = () => { if (kept) viewScan(d.path); else scanHere(d.path); };
      box.appendChild(b);
    }
    // nothing read yet: the right side says what to do, with a Scan button per drive (a computer only)
    const em = $("wzEmpty"); if (em) {
      em.hidden = !!S || !document.body.classList.contains("wzwide") || (typeof OPT !== "undefined" && OPT.level === "basic" && typeof mapView !== "undefined" && mapView);
      const ea = $("wzEmptyActs"); ea.textContent = "";
      if (DRV.length > 1) ea.appendChild(btn("Scan all drives", "small", () => scanAll()));
      for (const d of DRV.slice(0, 6)) ea.appendChild(btn("Scan " + (String(d.path).replace(/[\\/]+$/, "") || d.path), "small", () => scanHere(d.path)));
      ea.appendChild(btn("Scan a folder…", "ghost small", () => $("scanFolder").click()));
      if (!em.hidden) { const top = em.getBoundingClientRect().top; em.style.height = Math.max(320, window.innerHeight - top - 70) + "px"; }
    }
    // the picked drive (or folder) at a glance: how full, what takes the room (click a colour to light it up), in words
    const gl = $("wzGlance"); gl.textContent = ""; gl.hidden = !S;
    if (S) {
      const drive = DRV.find((d) => same(d.path, S.root)); const tot = (S.extList || []).reduce((a, x) => a + x.a, 0) || 1;
      gl.className = "wzgl";
      gl.append(el("h5", null, (drive ? (String(drive.path).replace(/[\\/]+$/, "") || drive.path) : S.root) + " at a glance"));
      const big = el("b", "big");
      if (drive) { big.append(fmtSize(Math.max(0, drive.total - drive.free)) + " ", el("small", null, "used of " + fmtSize(drive.total) + " · " + fmtSize(drive.free) + " free")); }
      else big.append(fmtSize(S.tree.a) + " ", el("small", null, "in this folder"));
      gl.appendChild(big);
      const strip = el("div", "wzstrip");
      for (const x of (S.extList || []).slice(0, 14)) { const i = el("i"); i.style.width = (x.a / tot) * 100 + "%"; i.style.background = S.color[x.e] || "#6b717d"; i.title = (x.e || "(none)") + " · " + kindName(x.e) + " · " + fmtSize(x.a); i.onclick = () => lightExt(x.e); strip.appendChild(i); }
      const rest = el("i"); rest.style.flex = "1"; rest.style.background = "#2b2f38"; strip.appendChild(rest);
      gl.appendChild(strip);
      // the kinds that take the most, in words (Video 27% · Program 10% …): extensions of one kind added together
      const byKind = new Map(); for (const x of S.extList || []) { const k = kindName(x.e); byKind.set(k, (byKind.get(k) || 0) + x.a); }
      gl.appendChild(el("div", "dim", [...byKind].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, a]) => k + " " + Math.round((a / tot) * 100) + "%").join(" · ")));
    }
    // the biggest folders (a folder that is almost all one of its subfolders gives its place to that subfolder)
    const bd = $("wzBigDirs"); bd.textContent = ""; $("wzBigDirsBox").hidden = !S;
    if (S) {
      const cand = []; (function walk(n, depth) { for (const c of n.d || []) { if (depth >= 1) cand.push(c); if (depth < 4) walk(c, depth + 1); } })(S.tree, 0);
      for (const c of S.tree.d || []) cand.push(c);
      cand.sort((a, b) => b.a - a.a);
      const pick = [];
      for (const c of cand) {
        if (pick.length >= 8) break; if (pick.includes(c)) continue;
        if (pick.some((p) => isUnder(c, p) && c.a >= p.a * 0.7)) { const i = pick.findIndex((p) => isUnder(c, p)); pick[i] = c; continue; }
        if (pick.some((p) => isUnder(p, c) || isUnder(c, p))) continue;
        if ((c.d || []).some((k) => k.a >= c.a * 0.7)) continue;
        pick.push(c);
      }
      for (const c of pick.sort((a, b) => b.a - a.a)) {
        const r = el("div", "wzli" + (sel === c ? " on" : "")); r.title = pathOf(c);
        r.append(el("span", null, pathOf(c).slice(String(S.root).replace(/[\\/]+$/, "").length).replace(/^[\\/]+/, "") || pathOf(c)), el("b", null, fmtSize(c.a)));
        r.onclick = () => select(c, true); box && bd.appendChild(r);
      }
    }
    // the scans kept: a click shows one again (Settings → Saved scans forgets them)
    const be = $("wzBefore"); be.textContent = ""; $("wzBeforeBox").hidden = !saved.length;
    for (const x of saved.slice().sort((a, b) => (b.at || 0) - (a.at || 0))) {
      const r = el("div", "wzli" + (cur && same(cur, x.root) ? " on" : "")); r.title = x.root + " · " + fmtSize(x.bytes) + " · " + (x.files || 0).toLocaleString() + " files";
      r.append(el("span", null, x.root), el("span", "dim", ago(x.at))); r.onclick = () => viewScan(x.root); be.appendChild(r);
    }
  }
  const isUnder = (n, p) => { for (let x = parent.get(n); x; x = parent.get(x)) if (x === p) return true; return false; };
  function lightExt(e) { extSel = extSel === e ? "" : e; drawExts(); paintMap(); if (view === "files") drawFiles(); drawBig(); }
  /* the biggest files of the scan, beside the kinds of files (a click selects it in the tree; double-click opens it) */
  function drawBig() {
    const box = $("wzBig"); if (!box || !S) return; box.textContent = "";
    const rows = (S.top || []).filter((f) => !extSel || extOf(f.p) === extSel).slice(0, 300);
    $("wzBigNote").textContent = rows.length ? (extSel ? extSel + " · " : "") + rows.length.toLocaleString() + (rows.length === 300 ? "+" : "") : "";
    for (const f of rows) {
      const r = el("div", "wzbr"); r.title = f.p;
      r.append(el("span", null, f.p), el("span", null, fmtSize(f.s)), el("span", null, when(f.m)));
      r.onclick = () => { for (const x of box.children) x.classList.toggle("sel", x === r); const n = nodeOf(f.p); if (n) select(n, true); };
      r.ondblclick = () => { if (!mapView_ro() && DESK) st("open", { path: f.p }); };
      r.oncontextmenu = (e) => { e.preventDefault(); const n = nodeOf(f.p); if (n) { select(n, true); menu(e.clientX, e.clientY, n); } };
      box.appendChild(r);
    }
    if (!rows.length) box.appendChild(el("div", "dim", extSel ? "No big " + extSel + " files." : "No files read."));
  }
  // a file's node in the tree, by its path (only files the scan kept by name; small ones are counted in "more files")
  function nodeOf(p) {
    if (!S) return null; const root = String(S.tree.n).replace(/[\\/]+$/, ""); if (!String(p).toLowerCase().startsWith(root.toLowerCase())) return null;
    const parts = String(p).slice(root.length).split(/[\\/]+/).filter(Boolean); let n = S.tree;
    for (let i = 0; i < parts.length; i++) { const k = parts[i].toLowerCase(); const nx = (n.d || []).find((c) => String(c.n).toLowerCase() === k) || (i === parts.length - 1 ? (n.x || []).find((c) => String(c.n).toLowerCase() === k) : null); if (!nx) return n === S.tree ? null : n; n = nx; }
    return n;
  }
  let autoOpened = false;
  function setDrives(drives) {
    DRV = drives || []; drawAside();
    const saved = typeof SAVED !== "undefined" ? SAVED : [];
    if (!autoOpened && !S && saved.length && document.body.classList.contains("wzwide") && typeof viewScan === "function") {
      autoOpened = true; const last = saved.slice().sort((a, b) => (b.at || 0) - (a.at || 0))[0]; if (last && last.root) setTimeout(() => { if (!S) viewScan(last.root); }, 0);
    }
    const s = $("wzDrive"); if (!s) return; const was = s.value; s.textContent = "";
    for (const d of drives || []) { const o = document.createElement("option"); o.value = d.path; o.textContent = "[" + (d.path.replace(/[\\/]+$/, "") || d.path) + "] " + (d.label || "") + " · " + fmtSize(d.free) + " free of " + fmtSize(d.total); s.appendChild(o); }
    // folders scanned before can be picked here too (their saved scan shows when picked)
    for (const x of (typeof SAVED !== "undefined" ? SAVED : [])) { if (!x.root || (drives || []).some((d) => same(d.path, x.root))) continue; const o = document.createElement("option"); o.value = x.root; o.textContent = "📁 " + x.root + " · scanned " + ago(x.at); s.appendChild(o); }
    if (was && [...s.options].some((o) => o.value === was)) s.value = was;
  }
  function selInfo() {
    const b = $("wzSel"); if (!b) return; b.textContent = "";
    const add = (k, v) => { const w = el("span", k === "Selection" ? "wzkv path" : "wzkv"); w.append(el("span", "k", k + ": "), el("b", null, v)); b.appendChild(w); };
    if (!S) { add("Selection", "nothing read yet"); return; }
    const n = sel || mapRoot || S.tree, whole = S.tree;
    add("Selection", pathOf(n));
    const drive = (INFO.drives || []).find((d) => d.path.replace(/[\\/]+$/, "").toLowerCase() === String(whole.n).replace(/[\\/]+$/, "").toLowerCase());
    if (n === whole && drive) {
      const used = Math.max(0, drive.total - drive.free);
      add("Total space", fmtSize(drive.total)); add("Space used", fmtSize(used) + " (" + (drive.total ? ((used / drive.total) * 100).toFixed(1) : 0) + "%)"); add("Space free", fmtSize(drive.free) + " (" + (drive.total ? ((drive.free / drive.total) * 100).toFixed(1) : 0) + "%)");
      // what the drive's own sizes say (exact: Linux, or Windows with the app's reader)
      const m = S.room; if (m && m.saved > 0) add("Compression saves", fmtSize(m.saved)); if (m && m.waste > 0) add("Beyond the sizes", (m.exact ? "" : "about ") + fmtSize(m.waste));
    } else {
      add("Size", fmtSize(n.s)); add("Allocated", fmtSize(allocOf(n.a, n.s))); if (n.a != null && n.a !== n.s) add("Difference", (n.a < n.s ? "−" : "+") + fmtSize(Math.abs(n.a - n.s)));
      if (isDir(n)) { add("Files", (n.f || 0).toLocaleString()); add("Folders", (n.dc || 0).toLocaleString()); }
      add("Of the whole", ((n.s / Math.max(1, whole.s)) * 100).toFixed(1) + "%");
    }
  }

  /* ---- the tree view: folders and files under the open folders, one row each (only the rows on screen are drawn) */
  let rows = [];
  const TCOLS = [["name", "Folder", "nm"], ["pct", "% of Parent", "pc"], ["s", "Size", "nu"], ["a", "Allocated", "nu"], ["diff", "Difference", "nu"], ["items", "Items", "nu"], ["f", "Files", "nu"], ["dc", "Folders", "nu"], ["m", "Modified", "dt"]];
  const keyOf = (it, k) => (k === "name" ? (it.n || "").toLowerCase() : k === "pct" || k === "s" ? it.s : k === "a" ? (it.a == null ? it.s : it.a) : k === "diff" ? (it.a == null ? 0 : it.a - it.s) : k === "items" ? (isDir(it) ? items(it) : it.__more ? it.f : 1) : k === "f" ? (isDir(it) ? it.f : it.__more ? it.f : 1) : k === "dc" ? (isDir(it) ? it.dc : 0) : it.m || 0);
  function kids(n) {
    const list = n.d.slice().concat(n.x);
    if (n.more || n.moreF) list.push({ n: "[" + (n.moreF || 0).toLocaleString() + " smaller files and folders]", s: n.more || 0, a: n.moreA == null ? n.more || 0 : n.moreA, f: n.moreF || 0, __more: true });
    const k = sortT.k, d = sortT.d;
    list.sort((x, y) => { const a = keyOf(x, k), b = keyOf(y, k); return (a < b ? -1 : a > b ? 1 : 0) * d; });
    return list;
  }
  function flatten() {
    rows = [];
    (function add(n, depth, par) {
      rows.push({ n, depth, par });
      if (isDir(n) && open.has(n)) for (const c of kids(n)) { if (c.__more) { parent.set(c, n); rows.push({ n: c, depth: depth + 1, par: n }); } else add(c, depth + 1, n); }
    })(S.tree, 0, null);
  }
  const cell = (cls, text, col) => { const c = el("div", "c " + cls, text); c.dataset.col = col; return c; };
  // a size: shown rounded down like Windows' Properties (344 KB), the exact bytes on hover
  const sizeCell = (n, col) => { const c = cell("nu", fmtSize(n), col); c.title = Math.round(n || 0).toLocaleString() + " bytes"; return c; };
  const allocOf = (a, s) => (a == null ? s : a);      // 0 is a real answer (kept in the file table, or a hard link's other name)
  /* Column widths: drag a column title's right edge (kept on this device); double-click it for the usual width */
  let colW = store.get("wzColW", {}) || {};
  function applyColW() {
    let css = ""; for (const [k, w] of Object.entries(colW)) if (/^[tfe]-[a-z]+$/.test(k) && w > 0) css += '#wz [data-col="' + k + '"]{flex:0 0 ' + Math.round(w) + "px!important;min-width:0!important;width:" + Math.round(w) + "px}";
    let st = $("wzColCss"); if (!st) { st = document.createElement("style"); st.id = "wzColCss"; document.head.appendChild(st); } st.textContent = css;
  }
  applyColW();
  function grip(h) {
    const g = el("span", "wzgrip"); g.title = "Drag to resize · double-click: the usual width";
    g.onclick = (e) => e.stopPropagation();
    g.ondblclick = (e) => { e.stopPropagation(); delete colW[h.dataset.col]; store.set("wzColW", colW); applyColW(); };
    g.onpointerdown = (e) => {
      e.preventDefault(); e.stopPropagation(); g.setPointerCapture(e.pointerId);
      const x0 = e.clientX, w0 = h.getBoundingClientRect().width, k = h.dataset.col;
      g.onpointermove = (ev) => { colW[k] = Math.max(36, Math.min(900, w0 + ev.clientX - x0)); applyColW(); };
      g.onpointerup = () => { g.onpointermove = g.onpointerup = null; store.set("wzColW", colW); };
    };
    h.appendChild(g);
  }
  function head(box, cols, sort, onSort, pre) {
    box.textContent = "";
    for (const [k, label, cls] of cols) {
      const h = el("div", "wzh " + cls + (sort.k === k ? " on" : ""), label + (sort.k === k ? (sort.d < 0 ? " ▾" : " ▴") : "")); h.dataset.col = pre + k;
      h.onclick = () => { if (sort.k === k) sort.d = -sort.d; else { sort.k = k; sort.d = k === "name" || k === "e" || k === "kind" || k === "dir" ? 1 : -1; } onSort(); };
      grip(h); box.appendChild(h);
    }
  }
  function drawTree() {
    head($("wzTreeHead"), view === "tree" ? TCOLS : FCOLS, view === "tree" ? sortT : sortF, () => (view === "tree" ? (flatten(), drawTree()) : drawFiles()), view === "tree" ? "t-" : "f-");
    if (view === "files") return drawFiles();
    paintRows($("wzTree"), rows.length, (i) => treeRow(rows[i]));
  }
  function treeRow(r) {
    const n = r.n, p = r.par, row = el("div", "wzr" + (n === sel ? " sel" : "") + (n.__more ? " more" : ""));
    const name = el("div", "c nm"); name.dataset.col = "t-name"; name.style.paddingLeft = 4 + r.depth * 16 + "px";
    const tg = el("span", "tg", isDir(n) && (n.d.length || n.x.length || n.more) ? (open.has(n) ? "−" : "+") : "");
    tg.onclick = (e) => { e.stopPropagation(); toggle(n); };
    const ic = el("i", "ic " + (isDir(n) ? "dir" : n.__more ? "mo" : "fi")); if (!isDir(n) && !n.__more) ic.style.background = colorOf(n.n);
    name.append(tg, ic, el("span", "t", r.depth === 0 ? String(n.n) : n.n));
    const pc = cell("pc", null, "t-pct"); const pct = p ? (n.s / Math.max(1, p.s)) * 100 : 100; const bar = el("i"); bar.style.width = Math.min(100, pct) + "%"; pc.append(bar, el("span", null, pct.toFixed(1) + " %"));
    name.dataset.col = "t-name";
    if (n.c & 2) name.classList.add("cmp"); if (n.c & 4) name.classList.add("spa");
    row.append(name, pc, sizeCell(n.s, "t-s"), sizeCell(allocOf(n.a, n.s), "t-a"), diffCell(n.s, n.a, n.c, "t-diff"),
      cell("nu", isDir(n) ? items(n).toLocaleString() : n.__more ? (n.f || 0).toLocaleString() : "1", "t-items"), cell("nu", isDir(n) ? (n.f || 0).toLocaleString() : n.__more ? (n.f || 0).toLocaleString() : "1", "t-f"),
      cell("nu", isDir(n) ? (n.dc || 0).toLocaleString() : "", "t-dc"), cell("dt", when(n.m), "t-m"));
    row.onclick = () => select(n, false);
    row.ondblclick = () => { if (isDir(n)) toggle(n); else if (!n.__more && !mapView_ro()) st("open", { path: pathOf(n) }); };
    row.oncontextmenu = (e) => { e.preventDefault(); select(n, false); menu(e.clientX, e.clientY, n); };
    return row;
  }
  // Difference: the room on the disk minus the size. Below zero (green): compression or a sparse file saves that much;
  // above: the rest of the last cluster each file takes whole (many small files add up)
  function diffCell(s, a, c, col) {
    if (c & 16) { const x = cell("nu", "link", col); x.title = "Another name of a file already counted (hard link): its room on the disk is counted once, at its other name"; return x; }
    const d = a == null ? 0 : a - s, x = cell("nu" + (d < 0 ? " less" : ""), d ? (d < 0 ? "−" : "+") + fmtSize(Math.abs(d)) : "", col);
    if (d) x.title = d < 0 ? "Takes " + fmtSize(-d) + " less than its size" + (c & 2 ? " (compressed)" : c & 4 ? " (sparse)" : "") : "Takes " + fmtSize(d) + " more than its size" + (c & 8 ? "" : " (whole clusters)");
    return x;
  }
  function toggle(n) { if (open.has(n)) open.delete(n); else open.add(n); flatten(); drawTree(); }
  // a scrolling list that only draws the rows on screen (a drive can have hundreds of thousands)
  function paintRows(box, count, make) {
    let inner = box.firstChild;
    if (!inner || !inner.classList || !inner.classList.contains("wzin")) { box.textContent = ""; inner = el("div", "wzin"); box.appendChild(inner); box.onscroll = () => { const hd = box.previousElementSibling; if (hd && hd.classList.contains("wzhead")) hd.scrollLeft = box.scrollLeft; paintRows(box, box.__count, box.__make); }; }
    { const hd = box.previousElementSibling; if (hd && hd.classList.contains("wzhead")) { inner.style.minWidth = hd.scrollWidth + "px"; hd.scrollLeft = box.scrollLeft; } }     // wide columns: the list scrolls sideways with its titles
    box.__count = count; box.__make = make;
    inner.style.height = count * ROW + "px";
    const top = box.scrollTop, h = box.clientHeight || 400, a = Math.max(0, Math.floor(top / ROW) - 5), b = Math.min(count, Math.ceil((top + h) / ROW) + 5);
    inner.textContent = "";
    for (let i = a; i < b; i++) { const r = make(i); r.style.top = i * ROW + "px"; inner.appendChild(r); }
  }
  function select(n, fromMap) {
    sel = n;
    if (fromMap) {          // open the folders down to it, and bring its row into view
      let c = parent.get(n); while (c) { open.add(c); c = parent.get(c); }
      if (view !== "tree") setView("tree"); flatten();
      const i = rows.findIndex((r) => r.n === n); const box = $("wzTree"); if (i >= 0) { const y = i * ROW; if (y < box.scrollTop || y > box.scrollTop + box.clientHeight - ROW * 2) box.scrollTop = Math.max(0, y - box.clientHeight / 3); }
    }
    drawTree(); selInfo(); paintMap();
  }

  /* ---- the file view: the biggest files of all */
  const FCOLS = [["name", "File name", "nm"], ["dir", "Folder", "fo"], ["s", "Size", "nu"], ["a", "Allocated", "nu"], ["diff", "Difference", "nu"], ["m", "Modified", "dt"]];
  let fileRows = [];
  function wild(q) { if (!q) return null; const esc = q.toLowerCase().split(/\s+/).filter(Boolean).map((w) => new RegExp(w.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, "."))); return (s) => esc.every((r) => r.test(s)); }
  function drawFiles() {
    const t = wild(filter), base = (p) => p.split(/[\\/]/).pop(), dir = (p) => p.slice(0, Math.max(0, p.length - base(p).length - 1));
    fileRows = (S.top || []).filter((f) => (!extSel || extOf(f.p) === extSel) && (!t || t(f.p.toLowerCase())));
    const k = sortF.k, d = sortF.d, kv = (f) => (k === "name" ? base(f.p).toLowerCase() : k === "dir" ? dir(f.p).toLowerCase() : k === "a" ? (f.a == null ? f.s : f.a) : k === "diff" ? (f.a == null ? 0 : f.a - f.s) : k === "m" ? f.m || 0 : f.s);
    fileRows.sort((x, y) => { const a = kv(x), b = kv(y); return (a < b ? -1 : a > b ? 1 : 0) * d; });
    $("wzCount").textContent = fileRows.length.toLocaleString() + " of the " + (S.top || []).length.toLocaleString() + " biggest files" + (extSel ? " · " + extSel : "");
    paintRows($("wzTree"), fileRows.length, (i) => {
      const f = fileRows[i], row = el("div", "wzr");
      const name = el("div", "c nm"); name.dataset.col = "f-name"; const ic = el("i", "ic fi"); ic.style.background = colorOf(f.p); name.append(ic, el("span", "t", base(f.p)));
      name.dataset.col = "f-name"; if (f.c & 2) name.classList.add("cmp"); if (f.c & 4) name.classList.add("spa");
      row.append(name, cell("fo", dir(f.p), "f-dir"), sizeCell(f.s, "f-s"), sizeCell(allocOf(f.a, f.s), "f-a"), diffCell(f.s, f.a, f.c, "f-diff"), cell("dt", when(f.m), "f-m"));
      row.title = f.p;
      row.ondblclick = () => { if (!mapView_ro()) st("open", { path: f.p }); };
      row.oncontextmenu = (e) => { e.preventDefault(); menu(e.clientX, e.clientY, { n: base(f.p), s: f.s, a: f.a, m: f.m, __path: f.p }); };
      return row;
    });
  }
  function setView(v) {
    view = v; for (const b of $("wzViews").children) b.classList.toggle("on", b.dataset.v === v);
    $("wzFilterRow").hidden = v !== "files"; $("wzTree").scrollTop = 0; drawTree();
  }

  /* ---- the extensions */
  const ECOLS = [["c", "", "sw"], ["e", "Extension", "ex"], ["kind", "File type", "ki"], ["pct", "Percent", "pc"], ["s", "Size", "nu"], ["a", "Allocated", "nu"], ["n", "Files", "nu"]];
  function drawExts() {
    head($("wzExtHead"), ECOLS, sortE, drawExts, "e-");
    const k = sortE.k, d = sortE.d, kv = (x) => (k === "e" ? x.e : k === "kind" ? kindName(x.e) : k === "n" ? x.c : k === "s" ? x.s : x.a);
    const list = S.extList.slice().sort((x, y) => { const a = kv(x), b = kv(y); return (a < b ? -1 : a > b ? 1 : 0) * d; });
    const whole = Math.max(1, S.tree.a == null ? S.tree.s : S.tree.a);
    paintRows($("wzExt"), list.length, (i) => {
      const x = list[i], row = el("div", "wzr" + (extSel === x.e ? " sel" : ""));
      const sw = cell("sw", null, "e-c"); const q = el("i"); q.style.background = S.color[x.e] || "#5b5f66"; sw.appendChild(q);
      const pc = cell("pc", null, "e-pct"); const pct = (x.a / whole) * 100; const bar = el("i"); bar.style.width = Math.min(100, pct) + "%"; pc.append(bar, el("span", null, pct.toFixed(1) + " %"));
      row.append(sw, cell("ex", x.e, "e-e"), cell("ki", kindName(x.e), "e-kind"), pc, sizeCell(x.s, "e-s"), sizeCell(x.a, "e-a"), cell("nu", x.c.toLocaleString(), "e-n"));
      row.onclick = () => { extSel = extSel === x.e ? "" : x.e; drawExts(); paintMap(); if (view === "files") drawFiles(); drawBig(); $("wzExtNote").textContent = extSel ? "Lit up in the map: " + extSel + " (click it again to clear)" : ""; };
      return row;
    });
  }

  /* ---- the map: folders inside folders, files coloured by extension; laid out once per size, painted on a canvas */
  let boxes = [], hover = null;
  function layout() {
    const cv = $("wzMap"); const W = cv.clientWidth, H = cv.clientHeight; boxes = [];
    if (!S || W < 10 || H < 10) return;
    (function go(n, x, y, w, h, depth) {
      const list = n.d.map((c) => ({ s: c.s, node: c })).concat(n.x.map((f) => ({ s: f.s, node: f, file: true })));
      if (n.more) list.push({ s: n.more, more: true, node: { n: "smaller things", s: n.more, a: n.moreA, f: n.moreF, __more: true } });
      list.sort((a, b) => b.s - a.s);
      for (const r of squarify(list.filter((i) => i.s > 0).map((i) => Object.assign(i, { n: i.node.n })), x, y, w, h)) {
        const it = r.it;
        if (it.file || it.more) { boxes.push({ x: r.x, y: r.y, w: r.w, h: r.h, n: it.node, file: !!it.file, more: !!it.more, depth }); if (it.more) parent.set(it.node, n); continue; }
        const hd = r.w > 70 && r.h > 34 ? 13 : 0;
        boxes.push({ x: r.x, y: r.y, w: r.w, h: r.h, n: it.node, dir: true, hd, depth });
        if (r.w > 4 && r.h > 4 + hd) go(it.node, r.x + 1, r.y + 1 + hd, r.w - 2, r.h - 2 - hd, depth + 1);
      }
    })(mapRoot, 0, 0, W, H, 0);
  }
  function paintMap() {
    const cv = $("wzMap"); if (!cv || !S) return;
    const W = cv.clientWidth, H = cv.clientHeight, rr = cv.getBoundingClientRect();
    // sharp text: the app's text size (CSS zoom) makes the map bigger on screen than its own units, so the picture is
    // drawn at the size it really has on screen (screen scaling x text size) instead of being stretched (owner 12-08)
    const dpr = (window.devicePixelRatio || 1) * (W > 0 && rr.width > 0 ? rr.width / W : 1);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); layout(); }
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = "#16181c"; g.fillRect(0, 0, W, H);
    const inSel = (n) => { if (!sel) return false; let c = n; while (c) { if (c === sel) return true; c = parent.get(c); } return false; };
    for (const b of boxes) {
      if (b.dir) {
        g.fillStyle = "#202329"; g.fillRect(b.x, b.y, b.w, b.h);
        g.strokeStyle = "#0c0d10"; g.lineWidth = 1; g.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);
        if (b.hd) {
          g.fillStyle = "#2b2f36"; g.fillRect(b.x + 1, b.y + 1, b.w - 2, b.hd);
          g.save(); g.beginPath(); g.rect(b.x + 2, b.y, b.w - 4, b.hd + 1); g.clip();
          g.fillStyle = "#d9dce2"; g.font = "10px system-ui,sans-serif"; g.textBaseline = "top"; g.fillText(b.n.n + "  (" + fmtSize(b.n.s) + ")", b.x + 3, b.y + 2); g.restore();
        }
        continue;
      }
      let c = b.more ? "#3a3d43" : colorOf(b.n.n);
      if (extSel && (b.more || extOf(b.n.n) !== extSel)) c = "#2a2c30";
      g.fillStyle = c; g.fillRect(b.x, b.y, b.w, b.h);
      if (b.w >= 3 && b.h >= 3) {          // a little relief: light top-left, dark bottom-right, a soft glow in big boxes
        if (b.w > 14 && b.h > 14) { const gr = g.createRadialGradient(b.x + b.w * 0.35, b.y + b.h * 0.3, 1, b.x + b.w * 0.5, b.y + b.h * 0.5, Math.max(b.w, b.h) * 0.75); gr.addColorStop(0, "rgba(255,255,255,.22)"); gr.addColorStop(1, "rgba(0,0,0,.35)"); g.fillStyle = gr; g.fillRect(b.x, b.y, b.w, b.h); }
        g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(b.x, b.y, b.w, 1); g.fillRect(b.x, b.y, 1, b.h);
        g.fillStyle = "rgba(0,0,0,.45)"; g.fillRect(b.x, b.y + b.h - 1, b.w, 1); g.fillRect(b.x + b.w - 1, b.y, 1, b.h);
      }
      if (b.w > 80 && b.h > 26) { g.save(); g.beginPath(); g.rect(b.x + 2, b.y + 2, b.w - 4, b.h - 4); g.clip(); g.fillStyle = "rgba(255,255,255,.92)"; g.font = "10px system-ui,sans-serif"; g.textBaseline = "top"; g.fillText(b.n.n, b.x + 4, b.y + 4); g.fillText("(" + fmtSize(b.n.s) + ")", b.x + 4, b.y + 15); g.restore(); }
    }
    // what's selected, and what the mouse is over
    const mark = (n, color, wdt) => { const b = boxes.find((x) => x.n === n); if (!b) return; g.strokeStyle = color; g.lineWidth = wdt; g.strokeRect(b.x + wdt / 2, b.y + wdt / 2, b.w - wdt, b.h - wdt); };
    if (sel) { if (boxes.some((x) => x.n === sel)) mark(sel, "#f5c542", 2); else { const anc = boxes.filter((x) => inSel(x.n)); if (anc.length) { g.strokeStyle = "#f5c542"; g.lineWidth = 2; for (const b of anc.slice(0, 1)) g.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2); } } }
    if (hover) mark(hover.n, "rgba(255,255,255,.9)", 1);
    $("wzMapPath").textContent = pathOf(mapRoot) + "  (" + fmtSize(mapRoot.s) + ")";
    $("wzUp").disabled = mapRoot === S.tree;
  }
  function hit(e) {
    // the mouse and the map's place on screen are measured as shown (with the app's text size); the blocks were laid
    // out in the map's own units, so the point is brought back to those (otherwise the block under the mouse is off
    // whenever the text size isn't 100%)
    const cv = $("wzMap"), r = cv.getBoundingClientRect(), kx = r.width > 0 ? cv.clientWidth / r.width : 1, ky = r.height > 0 ? cv.clientHeight / r.height : 1;
    const x = (e.clientX - r.left) * kx, y = (e.clientY - r.top) * ky;
    for (let i = boxes.length - 1; i >= 0; i--) { const b = boxes[i]; if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) { if (b.dir && b.hd && y > b.y + b.hd + 1) continue; return b; } }
    for (let i = boxes.length - 1; i >= 0; i--) { const b = boxes[i]; if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) return b; }
    return null;
  }
  function zoom(n) { mapRoot = n; layout(); paintMap(); selInfo(); }

  /* ---- right-click menu */
  function menu(x, y, n) {
    const old = $("wzMenu"); if (old) old.remove();
    const m = el("div", "wzmenu"); m.id = "wzMenu";
    const p = n.__path || (n.__more ? "" : pathOf(n)), ro = mapView_ro();
    const item = (label, fn, dis) => { const b = el("button", null, label); b.type = "button"; b.disabled = !!dis; b.onclick = () => { m.remove(); fn(); }; m.appendChild(b); };
    if (p && !ro && DESK) { item("Open", () => st("open", { path: p })); item("Show in folder", () => st("show", { path: p })); }
    if (p) item("Copy path", () => { (DESK ? st("copyText", { text: p }) : navigator.clipboard.writeText(p)).then(() => toast("Copied.")).catch(() => toast("Couldn't copy.", true)); });
    if (isDir(n)) { item("Show this folder in the map", () => zoom(n)); if (!ro) item("Scan only this folder", () => scanHere(p)); }
    if (p && !ro) item("Remove…", async () => {
      const gone = await removePaths([p], "“" + n.n + "” (" + fmtSize(n.s) + ")");
      if (!gone.length) return;
      const par = parent.get(n);
      if (par) { if (isDir(n)) par.d = par.d.filter((c) => c !== n); else par.x = par.x.filter((c) => c !== n); let c = par; while (c) { c.s -= n.s; c.a -= n.a == null ? n.s : n.a; c = parent.get(c); } }
      if (S.top) S.top = S.top.filter((f) => f.p !== p && !f.p.startsWith(p + (WIN() ? "\\" : "/")));
      if (sel === n) sel = par || null; if (mapRoot === n) mapRoot = par || S.tree;
      flatten(); layout(); drawTree(); paintMap(); selInfo();
    });
    if (!m.children.length) return;
    document.body.appendChild(m);
    const w = m.offsetWidth, h = m.offsetHeight;
    const pz = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;          // the menu is placed in the page's own units
    m.style.left = Math.max(0, Math.min(x / pz, innerWidth / pz - w - 6)) + "px"; m.style.top = Math.max(0, Math.min(y / pz, innerHeight / pz - h - 6)) + "px";
    setTimeout(() => document.addEventListener("click", () => m.remove(), { once: true }), 0);
  }
  const mapView_ro = () => !!(S && S.__ro);

  /* ---- the split lines */
  function splitter(bar, prop, min, max, horiz) {
    bar.onpointerdown = (e) => {
      e.preventDefault(); bar.setPointerCapture(e.pointerId);
      const wide = document.body.classList.contains("wzwide"), box = wide ? document.querySelector("#wzD .wzdm") : $("wz"), r0 = box.getBoundingClientRect();
      const move = (ev) => {
        const v = horiz ? ((ev.clientX - r0.left) / r0.width) * 100 : ((r0.bottom - ev.clientY) / r0.height) * 100;
        const c = Math.max(min, Math.min(max, v)); box.style.setProperty(prop, c + "%"); store.set("wz" + prop, c);
        if (!horiz) { layout(); paintMap(); }
      };
      const up = () => { bar.onpointermove = null; bar.onpointerup = null; layout(); paintMap(); drawTree(); drawExts(); };
      bar.onpointermove = move; bar.onpointerup = up;
    };
  }

  /* ---- the view fills the window below the bar at the top (so the map bar and the status line are never cut off) */
  const fitHist = { key: "", l: [] };
  /* computer (pick D): the drive column and the right side get one height, from where they start to the bottom of the
     window. Only what is ABOVE them is measured, never their own size, so nothing can make them grow and shrink each
     other (that was the flicker of 1.80); the parts inside are laid out by the grid. */
  function fitD() {
    const d = $("wzD"), w = $("wz"); if (!d) return;
    if (w) { w.style.height = ""; w.style.minHeight = ""; }
    if (window.matchMedia && matchMedia("(max-width:1100px)").matches) { d.style.removeProperty("--wzdh"); return; }
    const own = getComputedStyle(document.body).overflowY !== "visible";
    const scrolled = own ? document.body.scrollTop : window.scrollY;
    const top = d.getBoundingClientRect().top + scrolled - (own ? document.body.getBoundingClientRect().top + document.body.scrollTop : 0);
    // down to the bar fixed at the bottom of the window (aGoldenHub's), or the window's bottom when there is none
    let bottom = window.innerHeight;
    try { for (const e of document.elementsFromPoint(window.innerWidth / 2, window.innerHeight - 3)) { let x = e; while (x && x !== document.body) { if (getComputedStyle(x).position === "fixed") { bottom = Math.min(bottom, x.getBoundingClientRect().top); break; } x = x.parentElement; } if (bottom < window.innerHeight) break; } } catch (e) {}
    const h = Math.max(480, Math.floor(bottom - top - 10));
    if (d.style.getPropertyValue("--wzdh") !== h + "px") d.style.setProperty("--wzdh", h + "px");
  }
  function fit() {
    if (document.body.classList.contains("wzwide")) { fitD(); return; }
    const w = $("wz"); if (!w || w.hidden) return;
    if (window.matchMedia && matchMedia("(max-width:820px)").matches) { w.style.height = ""; w.style.minHeight = ""; return; }      // the narrow layout stacks its parts and scrolls
    // whichever of <body> or the page itself scrolls: the view is sized so that nothing is left to scroll. First from
    // where the view starts, then (because margins, the bottom padding, the aGoldenHub bar or a line under the view
    // can still push the page past the window) by what the page really overflows by.
    // the left column is put at its smallest first, so it can't push the page longer while the view is measured (it then
    // ends where the view ends). Measured with it at full height, the view and the column took turns shrinking and
    // growing each other: the screen flickered between two sizes (owner 12-08 01:11, six drives)
    const own = getComputedStyle(document.body).overflowY !== "visible", sc = own ? document.body : document.documentElement;
    const br = own ? document.body.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    const top = w.getBoundingClientRect().top - br.top + (own ? document.body.scrollTop : window.scrollY);
    const pad = parseFloat(getComputedStyle(document.body).paddingBottom) || 0, FLOOR = 320;
    let h = Math.max(FLOOR, Math.floor(br.bottom - br.top - top - pad - 2));
    w.style.minHeight = FLOOR + "px"; w.style.height = h + "px";
    for (let i = 0; i < 3; i++) { const over = sc.scrollHeight - sc.clientHeight; if (over <= 0 || h <= FLOOR) break; h = Math.max(FLOOR, h - over); w.style.height = h + "px"; }
    // never swing back and forth: when the height goes back to the one before last (two sizes taking turns, e.g. a
    // scroll bar showing and hiding), the smaller one is kept until the window itself changes size
    const key = innerWidth + "x" + innerHeight;
    if (fitHist.key !== key) { fitHist.key = key; fitHist.l = []; }
    const l = fitHist.l; if (l.length >= 2 && l[l.length - 2] === h && l[l.length - 1] !== h) { h = Math.min(h, l[l.length - 1]); w.style.height = h + "px"; }
    l.push(h); if (l.length > 6) l.shift();
  }
  // the left column ends where the view ends (its own scroll bar when it has more)
  function fitAside() { const a = $("wzAside"); if (a) a.style.height = ""; }      // its height comes from the grid now
  // whatever sits above the view can change height after it was fitted (the scan line, the selection details, a wrapped row)
  let fitting = false, fitQ = 0;
  const fitSoon = () => { if (fitting || fitQ) return; fitQ = requestAnimationFrame(() => { fitQ = 0; fitting = true; try { fit(); } finally { setTimeout(() => { fitting = false; }, 0); } }); };
  try { const ro = new ResizeObserver(fitSoon); document.querySelectorAll(".wztop, .tabs, #ag-namebar").forEach((e) => ro.observe(e)); ro.observe(document.body); } catch (e) {}
  window.addEventListener("resize", () => { fit(); fitAside(); });
  /* ---- what's shown: columns of each list, and the parts of the page (kept on this device) */
  const SHOWABLE = {
    "Parts of the page": [["p-map", "Map (right)"], ["p-big", "Biggest files (bottom)"], ["p-ext", "Kinds of files (bottom right)"], ["p-sel", "Selection details (top)"], ["p-status", "Path under the mouse (bottom line)"]],
    "Tree view columns": [["t-pct", "% of Parent"], ["t-s", "Size"], ["t-a", "Allocated"], ["t-diff", "Difference"], ["t-items", "Items"], ["t-f", "Files"], ["t-dc", "Folders"], ["t-m", "Modified"]],
    "File view columns": [["f-dir", "Folder"], ["f-s", "Size"], ["f-a", "Allocated"], ["f-diff", "Difference"], ["f-m", "Modified"]],
    "Extension columns": [["e-kind", "File type"], ["e-pct", "Percent"], ["e-s", "Size"], ["e-a", "Allocated"], ["e-n", "Files"]],
  };
  let hiddenCols = new Set(store.get("wzHidden", []) || []);
  function applyShown() {
    let css = ""; for (const k of hiddenCols) if (/^[tfe]-/.test(k)) css += '#wz [data-col="' + k + '"]{display:none!important}';
    let st = $("wzHiddenCss"); if (!st) { st = document.createElement("style"); st.id = "wzHiddenCss"; document.head.appendChild(st); } st.textContent = css;
    const w = $("wz"); if (!w) return;
    w.classList.toggle("noext", hiddenCols.has("p-ext")); w.classList.toggle("nobig", hiddenCols.has("p-big"));
    document.querySelectorAll("#wzShowBar [data-show]").forEach((b) => { b.hidden = !hiddenCols.has(b.dataset.show); }); w.classList.toggle("nostatus", hiddenCols.has("p-status"));
    const sb = $("wzSel"); if (sb) sb.hidden = hiddenCols.has("p-sel");
    const mapOff = hiddenCols.has("p-map"); if (mapOff !== w.classList.contains("nomap")) mapShown(!mapOff, true);
    drawSetParts();
    if (S) setTimeout(() => { fit(); layout(); paintMap(); drawTree(); drawExts(); }, 0);
  }
  // Settings → Space view: the same switches as ☰ Columns & panels for the parts of the page (owner rule: every on/off is in Settings)
  function drawSetParts() {
    const box = $("oParts"); if (!box) return; box.textContent = "";
    for (const [k, label, hint] of [["p-map", "Show the map", "Off: it folds into a thin strip on the right, with its Show button."], ["p-big", "Show the biggest files", "The list under the tree. Off: its Show button waits in the bottom line."], ["p-ext", "Show the kinds of files", "The list beside the biggest files. Off: its Show button waits in the bottom line."], ["p-sel", "Show the selection details", "Size, room used and free, at the top."], ["p-status", "Show the path under the mouse", "The bottom line."]]) {
      const r = el("div", "sw"), t = el("div", "t", label); t.appendChild(el("small", null, hint));
      const l = el("label", "tg"), c = el("input"); c.type = "checkbox"; c.checked = !hiddenCols.has(k); c.onchange = () => setShown(k, c.checked); l.append(c, el("i")); r.append(t, l); box.appendChild(r);
    }
  }
  function setShown(k, on) { if (on) hiddenCols.delete(k); else hiddenCols.add(k); store.set("wzHidden", [...hiddenCols]); applyShown(); }
  function shownMenu(btn) {
    const old = $("wzShown"); if (old) { old.remove(); return; }
    const m = el("div", "wzmenu wzshown"); m.id = "wzShown";
    for (const [group, items] of Object.entries(SHOWABLE)) {
      m.appendChild(el("div", "wzmhead", group));
      for (const [k, label] of items) { const l = el("label", "wzmchk"); const c = el("input"); c.type = "checkbox"; c.checked = !hiddenCols.has(k); c.onchange = () => setShown(k, c.checked); l.append(c, el("span", null, label)); m.appendChild(l); }
    }
    const reset = el("button", null, "Show everything again"); reset.type = "button"; reset.onclick = () => { hiddenCols.clear(); store.set("wzHidden", []); applyShown(); m.remove(); }; m.appendChild(reset);
    document.body.appendChild(m); const r = btn.getBoundingClientRect();
    const pz = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    m.style.left = Math.max(6, Math.min(r.left / pz, innerWidth / pz - m.offsetWidth - 6)) + "px"; m.style.top = Math.max(0, Math.min(r.bottom / pz + 4, innerHeight / pz - m.offsetHeight - 6)) + "px";
    setTimeout(() => document.addEventListener("click", function off(e) { if (!m.contains(e.target) && e.target !== btn) { m.remove(); document.removeEventListener("click", off); } }), 0);
  }
  function collapseAll() { if (!S) return; open.clear(); open.add(S.tree); flatten(); $("wzTree").scrollTop = 0; drawTree(); }
  /* ---- the map can be put away (the lists get the room) and brought back; kept on this device */
  function mapShown(on, fromMenu) {
    $("wz").classList.toggle("nomap", !on); store.set("wzMapOff", !on);
    if (!fromMenu) { if (on) hiddenCols.delete("p-map"); else hiddenCols.add("p-map"); store.set("wzHidden", [...hiddenCols]); drawSetParts(); }
    $("wzMapToggle").textContent = on ? "▸ Hide map" : "◂ Show map";
    $("wzMapToggle").title = on ? "Hide the map (the lists get the room); press again, or drag the line above, to bring it back" : "Show the map again";
    if (on) setTimeout(() => { layout(); paintMap(); }, 0);
    setTimeout(() => { drawTree(); drawExts(); }, 0);
  }
  /* ---- wiring */
  function bind() {
    const box = $("wz"); if (!box) return;
    // the first start with the new layout: the map shown and the split lines where the mock-up has them (a map hidden or
    // lines moved in the old layout made the new one look nothing like it)
    if (!store.get("wzLayoutD", false)) { store.set("wzLayoutD", true); store.set("wzMapOff", false); store.set("wz--left", null); store.set("wz--map", null);
      const hc = new Set(store.get("wzHidden", []) || []); hc.delete("p-map"); hc.delete("p-ext"); store.set("wzHidden", [...hc]); hiddenCols = hc; }
    const dm = document.querySelector("#wzD .wzdm");
    for (const p of ["--left", "--map"]) { const v = store.get("wz" + p, null); if (v) { box.style.setProperty(p, v + "%"); if (dm) dm.style.setProperty(p, v + "%"); } }
    splitter($("wzSplitV"), "--left", 30, 85, true);
    $("wzMapToggle").onclick = () => mapShown($("wz").classList.contains("nomap"));
    if (store.get("wzMapOff", false)) { $("wz").classList.add("nomap"); $("wzMapToggle").textContent = "◂ Show map"; hiddenCols.add("p-map"); }
    $("wzCollapse").onclick = collapseAll;
    if ($("wzScanAll")) $("wzScanAll").onclick = () => scanAll();
    document.querySelectorAll("#wz [data-hide]").forEach((b) => { b.onclick = () => setShown(b.dataset.hide, false); });
    document.querySelectorAll("#wzShowBar [data-show]").forEach((b) => { b.onclick = () => setShown(b.dataset.show, true); });
    $("wzShownBtn").onclick = (e) => { e.stopPropagation(); shownMenu($("wzShownBtn")); };
    applyShown();
    splitter($("wzSplitH"), "--map", 15, 75, false);
    $("wzViews").onclick = (e) => { const b = e.target.closest("button[data-v]"); if (b && S) setView(b.dataset.v); };
    $("wzFilter").oninput = () => { filter = $("wzFilter").value.trim(); if (S) drawFiles(); };
    $("wzScan").onclick = () => { const p = $("wzDrive").value; if (p) scanHere(p); };
    // picking a drive or folder that was scanned before shows that scan right away (Scan brings it up to date)
    $("wzDrive").onchange = () => {
      const p = $("wzDrive").value; if (!p || (S && same(S.root, p))) return;
      if (typeof savedOf === "function" && savedOf(p)) viewScan(p);
      else status((S ? "Still showing " + S.root + ". " : "") + p + " hasn't been scanned yet: press Scan.");
    };
    $("wzFolder").onclick = () => $("scanFolder").click();
    $("wzUp").onclick = () => { if (S && mapRoot !== S.tree) zoom(parent.get(mapRoot) || S.tree); };
    const cv = $("wzMap");
    cv.onmousemove = (e) => { if (!S) return; const b = hit(e); if (b !== hover) { hover = b; paintMap(); } $("wzStatus").textContent = b ? pathOf(b.n) + "  ·  " + fmtSize(b.n.s) + (b.file ? "  ·  " + kindName(extOf(b.n.n)) + "  ·  " + when(b.n.m) : b.dir ? "  ·  " + (b.n.f || 0).toLocaleString() + " files" : "") : ""; };
    cv.onmouseleave = () => { hover = null; if (S) paintMap(); };
    cv.onclick = (e) => { const b = S && hit(e); if (b) select(b.n, true); };
    cv.ondblclick = (e) => { const b = S && hit(e); if (!b) return; let n = b.n; if (!isDir(n)) n = parent.get(n); while (n && parent.get(n) !== mapRoot && n !== mapRoot && parent.get(n)) n = parent.get(n); if (n && isDir(n) && n !== mapRoot) zoom(n); };
    cv.oncontextmenu = (e) => { e.preventDefault(); const b = S && hit(e); if (b) { select(b.n, true); menu(e.clientX, e.clientY, b.n); } };
    let t = 0; const ro2 = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { if (S && !$("tab-space").hidden) { layout(); paintMap(); drawTree(); drawExts(); } }, 120); }); ro2.observe(box); if (dm) ro2.observe(dm);
  }
  function show(scan, ro) {
    S = scan; S.__ro = !!ro; prep(S); mapRoot = S.tree; sel = null; extSel = ""; open.clear(); open.add(S.tree);
    $("wz").hidden = false; fit(); flatten(); setView(view); drawExts(); layout(); paintMap(); selInfo(); drawAside(); drawBig();
  }
  function status(msg, pct) { $("wzMsg").textContent = msg; $("wzMsg").title = msg; const b = $("wzBar"); if (pct == null) b.hidden = true; else { b.hidden = false; b.firstChild.style.width = Math.max(2, Math.min(100, pct)) + "%"; } }
  function redraw() { if (!S) return; fit(); layout(); paintMap(); drawTree(); drawExts(); }
  function back() { if (S && mapRoot !== S.tree) { zoom(parent.get(mapRoot) || S.tree); return true; } return false; }
  function scanAllBusy(on) { const b = $("wzScanAll"); if (b) { b.disabled = on; b.textContent = on ? "Scanning all…" : "Scan all drives"; } }
  return { bind, show, status, setDrives, redraw, back, scanAllBusy, has: () => !!S };
})();
