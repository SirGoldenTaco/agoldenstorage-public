/* aGoldenStorage → Split (step by step).
 * One question per step: what to split, part size, where the parts go; then it splits and checks.
 * "Your split files" lists the ones the app knows (found by themselves on your drives) with Join, Check and Delete. */
"use strict";
(function () {
  const root = document.getElementById("tab-split"); if (!root) return;
  if (typeof DESK === "undefined" || !DESK) { root.innerHTML = '<div class="card"><div class="kv">Split is in the Windows and Linux app for now. Parts made there are plain slices: on a phone they can be put back end to end with any file tool, in order.</div></div>'; return; }
  const sec = (num, name) => { const d = document.createElement("div"); d.className = "sec"; d.style.marginTop = "0"; d.append(document.createTextNode(num + " · "), Object.assign(document.createElement("span"), { textContent: name })); return d; };
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const nw = (n, word) => { const f = el("span"); f.append(document.createTextNode((typeof n === "number" ? n.toLocaleString() : n) + " "), el("span", null, word)); return f; };      // "14 parts": the number and the word apart, so the word has its own line in every language
  const pieces = (list, tag) => { const sm = el(tag || "small"); list.filter(Boolean).forEach((x, i) => { if (i) sm.append(document.createTextNode(" · ")); sm.append(typeof x === "string" ? el("span", null, x) : x); }); return sm; };
  const many = (n, one, more) => (n === 1 ? nw(1, one) : nw(n, more));
  const btn = (label, fn, cls) => { const b = el("button", cls == null ? "ghost small" : cls, label); b.type = "button"; b.onclick = fn; return b; };
  const O = (k, d) => { try { const v = JSON.parse(localStorage.getItem("agSplit") || "{}"); return v[k] === undefined ? d : v[k]; } catch { return d; } };
  const setO = (k, v) => { try { const o = JSON.parse(localStorage.getItem("agSplit") || "{}"); o[k] = v; localStorage.setItem("agSplit", JSON.stringify(o)); } catch {} syncSettings(); };
  /* every switch (also on the Settings tab). All off until you turn them on. */
  const OPTS = [
    ["verify", "Read the parts back after writing them", "Slower (everything is read once more), but a part a drive wrote badly is found now and not on the day you need it."],
    ["trash", "Move the original to the Recycle Bin when done", "Only after every part was read back and matched. Off: the original is never touched."],
    ["openAfter", "Open the parts' folder when done", "Shows the first folder that got parts."],
  ];
  const GB = 1073741824, MB = 1048576, FAT_PART = 4290772992;
  const PRESETS = [["fat", "4 GB · fits a FAT32 key", FAT_PART], ["25", "25 GB", 25 * 1000 * 1000 * 1000], ["fill", "Fill each drive", 0], ["count", "A number of equal parts", 0], ["custom", "Custom", 0]];
  const STEPS = ["What to split", "Part size", "Where the parts go", "Splitting", "Checked · done"];
  const S = { view: "wizard", step: 0, src: null, preset: O("preset", "fat"), custom: O("custom", 1), unit: O("unit", "GB"), count: O("count", 4), spread: O("spread", "fill"), places: [], ticked: new Set(O("ticked", [])), hand: {}, plan: null, run: null, done: null, sets: [], q: "", open: "", busy: false, err: "" };
  const want = () => S.preset === "fill" ? { mode: "fill" } : S.preset === "count" ? { mode: "count", count: +S.count || 2, spread: S.spread, hand: S.hand } : { mode: "size", partSize: S.preset === "custom" ? Math.round((+S.custom || 0) * (S.unit === "MB" ? MB : GB)) : PRESETS.find((p) => p[0] === S.preset)[2], spread: S.spread, hand: S.hand };
  const dests = () => S.places.filter((d) => S.ticked.has(d.path) && !d.missing).map((d) => d.path);
  const big = (n) => n >= 1024 * GB ? fmtDown(n / (1024 * GB), 2) + " TB" : fmtSize(n);      // a drive's room: terabytes from 1024 GB
  const eta = (p) => { if (!p || !p.secs || !p.done) return ""; const rate = p.done / p.secs, left = (p.total - p.done) / rate; return fmtSize(rate) + "/s, " + (left > 90 ? Math.round(left / 60) + " min left" : Math.max(1, Math.round(left)) + " s left"); };

  /* ------------------------------------------------------------ the frame */
  const head = el("div", "sph"), steps = el("div", "spsteps"), body = el("div", "spbody"), side = el("div", "spside"), grid = el("div", "spgrid");
  grid.append(body, side); root.append(head, steps, grid);
  async function replan() {
    if (!S.src) { S.plan = null; return; }
    try { S.plan = await st("spPlan", { want: want(), dests: dests() }); if (S.plan && S.plan.places) S.places = S.plan.places; } catch (e) { S.plan = { error: String(e.message || e), count: 0, per: {} }; }
  }
  async function loadPlaces() { try { S.places = await st("spDrives"); } catch { S.places = []; } if (!S.ticked.size) { /* nothing ticked for you */ } }
  async function loadSets(again) {
    S.busy = true; draw();
    try { const r = await st("spSets", { again: !!again }); if (r && r.ok) S.sets = r.r || []; } catch {}
    S.busy = false; draw();
  }
  async function pick(p) {
    if (!p) return; S.err = ""; S.src = null; S.busy = true; draw();
    const r = await st("spMeasure", { path: p }).catch((e) => ({ ok: false, error: String(e.message || e) }));
    S.busy = false;
    if (!r.ok) { S.err = r.error || "It couldn't be read."; draw(); return; }
    S.src = r.r; S.step = 1; S.placesAsked = false; await replan(); draw();
  }

  function drawHead() {
    head.textContent = "";
    const shown = S.sets.filter((s) => !s.hidden).length;
    if (S.view === "wizard") { head.append(el("b", "spt", "Split a file or a folder"), el("span", "spgrow"), btn("Your split files (" + shown + ")", () => { S.view = "sets"; S.open = ""; draw(); loadSets(false); }), btn("Join…", joinFromPart)); }
    else { head.append(btn("‹ Split a file or a folder", () => { S.view = "wizard"; draw(); }), el("b", "spt", S.open ? "" : "Your split files"), el("span", "spgrow"), btn("Join…", joinFromPart)); }
    steps.hidden = S.view !== "wizard"; steps.textContent = "";
    STEPS.forEach((n, i) => { const s = el("span", i < S.step ? "spok" : i === S.step ? "spon" : ""); s.append(document.createTextNode(i < S.step ? "✓ " : (i + 1) + " "), el("span", null, n)); if (i < S.step && S.step < 3) { s.classList.add("go"); s.onclick = () => { S.step = i; draw(); }; } steps.append(s); });
  }

  /* ------------------------------------------------------------ steps */
  function stepWhat() {
    const c = el("div", "card"); c.append(sec(1, "What to split"));
    const drop = el("div", "spdrop"); drop.append(el("b", null, S.busy ? "Reading its size…" : "Drop a file or a folder here"), el("div", "kv", "A folder is turned into one stream (a standard .tar, never written to the disk) and that is what gets cut."));
    const row = el("div", "acts"); row.append(btn("Choose a file…", async () => pick(await st("spPickFile")), ""), btn("Choose a folder…", async () => pick(await st("spPickFolder")), "ghost")); drop.append(row);
    drop.ondragover = (e) => { e.preventDefault(); drop.classList.add("over"); }; drop.ondragleave = () => drop.classList.remove("over");
    drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove("over"); const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; const p = f && (f.path || (window.native && window.native.pathOf && window.native.pathOf(f))); if (p) pick(p); else toast("Use Choose a file… or Choose a folder… for this one.", true); };
    c.append(drop);
    if (S.err) c.append(el("div", "sperr", S.err));
    if (S.src) { const r = el("div", "acts"); r.append(el("span", "spgrow"), btn("Part size ›", () => { S.step = 1; draw(); }, "")); c.append(r); }
    return c;
  }
  function planLine() {
    const p = S.plan; if (!p) return "";
    if (p.error && !p.count) return p.error;
    return fmtSize(S.src.size) + " → " + p.count + " parts" + (p.count > 1 && p.last !== p.first ? " · the last one " + fmtSize(p.last) : "");
  }
  function stepSize() {
    const c = el("div", "card"); c.append(sec(2, "Part size"));
    const chips = el("div", "chips");
    for (const [k, label] of PRESETS) { const b = el("button", S.preset === k ? "on" : "", label); b.type = "button"; b.onclick = async () => { S.preset = k; setO("preset", k); await replan(); draw(); }; chips.append(b); }
    c.append(chips);
    if (S.preset === "custom") {
      const r = el("div", "sprow"), i = el("input"); i.type = "number"; i.min = "1"; i.step = "any"; i.value = S.custom; i.style.width = "110px";
      i.oninput = async () => { S.custom = +i.value || 0; setO("custom", S.custom); await replan(); sum.textContent = planLine(); nextB.disabled = !canNext(); };
      const u = el("div", "chips"); for (const x of ["MB", "GB"]) { const b = el("button", S.unit === x ? "on" : "", x); b.type = "button"; b.onclick = async () => { S.unit = x; setO("unit", x); await replan(); draw(); }; u.append(b); }
      r.append(i, u); c.append(r);
    }
    if (S.preset === "count") {
      const r = el("div", "sprow"), i = el("input"); i.type = "number"; i.min = "2"; i.max = "9999"; i.step = "1"; i.value = S.count; i.style.width = "110px";
      i.oninput = async () => { S.count = Math.max(2, Math.floor(+i.value || 2)); setO("count", S.count); await replan(); sum.textContent = planLine(); nextB.disabled = !canNext(); };
      r.append(i, el("span", "kv", "parts of the same size")); c.append(r);
    }
    c.append(el("div", "kv", S.preset === "fat" ? "FAT32 (most USB keys and memory cards) can't hold a file of 4 GB or more: these parts stay just under." : S.preset === "fill" ? "Each ticked drive gets one part as big as its free room allows (several on a FAT32 drive). The sizes are known once the drives are ticked, in the next step." : S.preset === "count" ? "The file is cut into that many parts." : S.preset === "25" ? "25 GB each: a Blu-ray disc, or a round size for big drives." : "Any size from 1 MB."));
    const sum = el("b", "spsum", S.preset === "fill" ? "" : planLineNoDest()); c.append(sum);
    const canNext = () => S.preset === "fill" || partCount() >= 2;
    const r = el("div", "acts"), nextB = btn("Where the parts go ›", async () => { S.step = 2; await loadPlaces(); await replan(); draw(); }, "");
    nextB.disabled = !canNext();
    r.append(btn("‹ What to split", () => { S.step = 0; draw(); }), el("span", "spgrow"), nextB); c.append(r);
    return c;
  }
  const partCount = () => { const w = want(); if (w.mode === "count") return w.count; if (w.mode === "fill") return 0; return w.partSize >= MB ? Math.ceil(S.src.size / w.partSize) : 0; };
  function planLineNoDest() {
    const w = want(), n = partCount(); if (w.mode === "size" && !(w.partSize >= MB)) return "A part must be at least 1 MB.";
    if (n < 2) return "It fits in one part: choose a smaller part size."; if (n > 9999) return "That would make more than 9 999 parts: choose a bigger part size.";
    const each = w.mode === "count" ? Math.ceil(S.src.size / n) : w.partSize, last = S.src.size - each * (n - 1);
    return "= " + n + " parts" + (w.mode === "count" ? " of " + fmtSize(each) : last !== each ? " · the last one " + fmtSize(last) : "");
  }
  function stepWhere() {
    const c = el("div", "card"); c.append(sec(3, "Where the parts go"));
    if (S.preset !== "fill") {
      const chips = el("div", "chips");
      for (const [k, label] of [["fill", "By free space (fills the first one, then the next)"], ["even", "Evenly"], ["hand", "By hand"]]) { const b = el("button", S.spread === k ? "on" : "", label); b.type = "button"; b.onclick = async () => { S.spread = k; setO("spread", k); await replan(); draw(); }; chips.append(b); }
      c.append(chips);
    }
    const list = el("div", "spplaces");
    if (!S.places.length) list.append(el("div", "kv", "No drive was found. Add a folder below."));
    for (const d of S.places) {
      const on = S.ticked.has(d.path) && !d.missing, per = S.plan && S.plan.per && S.plan.per[d.path];
      const row = el("div", "spd" + (d.missing ? " off" : "")), ck = el("span", "spck" + (on ? " on" : ""));
      const nm = el("div", "nm"); nm.append(el("b", null, d.kind === "folder" ? d.path : (d.label ? d.label + " (" + (d.path.replace(/[\\/]$/, "") || d.path) + ")" : d.path.replace(/[\\/]$/, "") || d.path)), pieces(d.missing ? ["Not there now"] : [d.kind === "removable" ? "Removable" : d.kind === "network" ? "Network" : d.kind === "folder" ? (d.on ? "Folder on " + d.on : "Folder") : "Drive", d.fs, d.fat ? "files up to 4 GB" : ""]));
      const bar = el("div", "spbar"), used = d.total ? Math.round((d.total - d.free) / d.total * 100) : 0, take = d.total && per ? Math.max(0.6, per.bytes / d.total * 100) : 0;
      const u = el("i"); u.style.width = used + "%"; bar.append(u); if (take) { const y = el("u"); y.style.left = used + "%"; y.style.width = Math.min(100 - used, take) + "%"; bar.append(y); }
      const fr = el("small", "fr", d.missing ? "—" : big(d.free) + " free of " + big(d.total));
      let pn;
      if (S.preset !== "fill" && S.spread === "hand" && on) { pn = el("input", "pn"); pn.type = "number"; pn.min = "0"; pn.value = S.hand[d.path] || 0; pn.title = "Parts on this one"; pn.onclick = (e) => e.stopPropagation(); pn.onchange = async () => { S.hand[d.path] = Math.max(0, Math.floor(+pn.value || 0)); await replan(); draw(); }; }
      else { pn = el("b", "pn"); if (per) pn.append(many(per.parts, "part", "parts")); }
      row.append(ck, nm, bar, fr, pn);
      if (d.kind === "folder") { const x = btn("✕", async (e) => { e.stopPropagation(); await st("spDropPlace", { path: d.path }); S.ticked.delete(d.path); await loadPlaces(); await replan(); draw(); }); x.title = "Take this folder off the list (nothing is deleted)"; row.append(x); } else row.append(el("span"));
      if (!d.missing) row.onclick = async () => { if (S.ticked.has(d.path)) S.ticked.delete(d.path); else S.ticked.add(d.path); setO("ticked", [...S.ticked]); await replan(); draw(); };
      list.append(row);
    }
    c.append(list);
    const r0 = el("div", "sprow"); r0.append(btn("Add a folder…", async () => { const p = await st("spAddPlace"); if (p) { S.ticked.add(p); setO("ticked", [...S.ticked]); await loadPlaces(); await replan(); draw(); } }), el("span", "kv", "Yellow: the room the parts will take. On each one the parts go in a folder named after the file, ending in .agsplit. Nothing is ticked for you."));
    c.append(r0);
    const ok = S.plan && !S.plan.error && S.plan.count >= 1 && dests().length;
    const go = el("div", "spgo"), t = el("div");
    t.append(el("b", null, !dests().length ? "Tick at least one drive or folder." : S.plan && S.plan.error ? S.plan.error : S.plan ? fmtSize(S.src.size) + " → " + S.plan.count + " parts on " + (Object.keys(S.plan.per).length === 1 ? "1 place" : Object.keys(S.plan.per).length + " places") : ""));
    t.append(el("small", null, O("trash", false) ? "The original goes to the Recycle Bin once every part has been read back." : "The original is kept."));
    const b = btn("Split", start, ""); b.disabled = !ok; b.classList.add("spbig");
    go.append(btn("‹ Part size", () => { S.step = 1; draw(); }), t, b); if (S.plan && S.plan.error && dests().length) go.classList.add("bad");
    c.append(go);
    return c;
  }
  function stepRun() {
    const c = el("div", "card"), p = S.run || {}; c.append(sec(4, p.phase === "check" ? "Reading the parts back" : "Splitting"));
    const pct = p.total ? Math.min(100, p.done / p.total * 100) : 0;
    c.append(el("b", "spbigt", (p.part ? "Part " + p.part + " of " + p.parts + " · " : "") + pct.toFixed(pct < 10 ? 1 : 0) + " %"));
    const bar = el("div", "bar"), i = el("i"); i.style.cssText = "display:block;height:100%;background:var(--gold);width:" + pct + "%"; bar.append(i); c.append(bar);
    c.append(pieces([p.total ? fmtSize(p.done) + " / " + fmtSize(p.total) : "Starting…", eta(p)], "div"));
    const r = el("div", "acts"); r.append(el("span", "spgrow"), btn("Stop", async () => { if (await ask("Stop the split? The parts written so far are removed; the original isn't touched.", "Stop it", "Keep going")) st("stop", { kind: "split" }); })); c.append(r);
    return c;
  }
  function stepDone() {
    const c = el("div", "card"), d = S.done || {}; c.append(sec(5, d.checked ? "Checked · done" : "Done"));
    c.append(el("b", "spbigt", d.name + " → " + d.parts + " parts"));
    for (const line of [fmtSize(d.size) + " · " + Math.max(1, Math.round(d.secs)) + " s", d.checked ? "Every part was read back and matches." : "Each part has its checksum; they weren't read back (Options: Read the parts back after writing them).", d.trashed ? "The original is in the Recycle Bin." : d.trashError ? "The original couldn't be moved to the Recycle Bin: it is still where it was." : "The original is where it was."]) c.append(el("div", "kv", line));
    const l = el("div", "spwhere"); for (const f of d.folders || []) { const r = el("div", "sprow"); r.append(el("span", "mono", f), btn("Open", () => st("spOpen", { path: f, inside: true }))); l.append(r); } c.append(l);
    const r = el("div", "acts"); r.append(btn("Split another", () => { S.step = 0; S.src = null; S.plan = null; S.done = null; draw(); }, ""), btn("Your split files", () => { S.view = "sets"; S.open = d.id; draw(); loadSets(false); }));
    c.append(r);
    return c;
  }
  async function start() {
    const w = want(), ds = dests();
    if (O("trash", false) && !(await ask("When every part has been read back and matches, \"" + S.src.name + "\" is moved to the Recycle Bin. Go on?", "Split", "Cancel"))) return;
    S.step = 3; S.run = { done: 0, total: S.src.size }; draw();
    progress.split = (x) => { S.run = x; if (S.view === "wizard" && S.step === 3) { body.textContent = ""; body.append(stepRun()); } };
    const r = await st("spStart", { want: w, dests: ds, verify: !!O("verify", false), trashOriginal: !!O("trash", false) }).catch((e) => ({ ok: false, error: String(e.message || e) }));
    progress.split = null; S.run = null;
    if (!r.ok || r.stopped) { S.step = 2; await loadPlaces(); await replan(); draw(); toast(r.ok ? "Stopped. Nothing was left behind." : (/Stopped/.test(r.error) ? "Stopped. Nothing was left behind." : r.error), !r.ok && !/Stopped/.test(r.error || ""), 9000); return; }
    S.done = r.r; S.step = 4; draw(); loadSets(false);
    if (O("openAfter", false) && r.r.folders && r.r.folders[0]) st("spOpen", { path: r.r.folders[0], inside: true });
  }

  /* ------------------------------------------------------------ the side: so far, options */
  function drawSide() {
    side.textContent = "";
    if (S.view === "wizard") {
      const c = el("div", "card"); c.append(el("div", "sec", "So far")); c.firstChild.style.marginTop = "0";
      const kv = (k, v) => { const r = el("div", "spkv"), b = el("b"); b.append(v); r.append(el("span", null, k), b); c.append(r); };
      if (!S.src) c.append(el("div", "kv", "Nothing picked yet."));
      else { kv(S.src.folder ? "Folder" : "File", pieces([S.src.name, fmtSize(S.src.size), S.src.folder ? many(S.src.files, "file", "files") : ""], "span")); kv("From", S.src.at); if (S.step >= 1) kv("Part size", S.preset === "fill" ? "Fill each drive" : planLineNoDest().replace(/^= /, "")); if (S.step >= 2 && S.plan && !S.plan.error) kv("Parts", S.plan.count + " parts on " + (Object.keys(S.plan.per).length === 1 ? "1 place" : Object.keys(S.plan.per).length + " places")); }
      side.append(c);
    }
    const o = el("div", "card"); o.append(el("div", "sec", "Options")); o.firstChild.style.marginTop = "0";
    for (const [k, label, hint] of OPTS) o.append(swRow(k, label, hint));
    o.append(el("div", "kv", "Always: a SHA-256 checksum for every part and for the whole, checked again before joining. Nothing is deleted without asking."));
    side.append(o);
  }
  function swRow(k, label, hint) {
    const r = el("div", "sw"), t = el("div", "t", label); t.append(el("small", null, hint));
    const lab = el("label", "tg"), i = el("input"); i.type = "checkbox"; i.checked = !!O(k, false); i.dataset.sp = k; i.onchange = () => { setO(k, i.checked); if (S.view === "wizard" && S.step === 2) draw(); };
    lab.append(i, el("i")); r.append(t, lab); return r;
  }
  function syncSettings() { for (const i of document.querySelectorAll("input[data-sp]")) i.checked = !!O(i.dataset.sp, false); }
  function settingsCard() {
    const set = document.getElementById("tab-set"); if (!set || document.getElementById("spSetCard")) return;
    const c = el("div", "card"); c.id = "spSetCard"; c.append(el("div", "sec", "Split")); c.firstChild.style.marginTop = "0";
    for (const [k, label, hint] of OPTS) c.append(swRow(k, label, hint));
    const anchor = document.getElementById("unSetCard") || document.getElementById("fdSetCard");
    if (anchor && anchor.parentNode === set) anchor.after(c); else set.insertBefore(c, set.children[1] || null);
  }

  /* ------------------------------------------------------------ your split files */
  const stateOf = (s) => s.missing.length ? ["bad", s.missing.length === 1 ? "Part " + s.missing[0] + " missing" : s.missing.length + " parts missing (" + s.missing.slice(0, 6).join(", ") + (s.missing.length > 6 ? "…" : "") + ")"] : s.wrongSize.length ? ["bad", "Part " + s.wrongSize.join(", ") + " has the wrong size"] : ["ok", "All " + s.total + " parts found"];
  function setsList() {
    const c = el("div", "card spsets");
    const top = el("div", "sprow"), q = el("input"); q.type = "search"; q.placeholder = "Search your split files"; q.value = S.q; q.style.flex = "1"; q.oninput = () => { S.q = q.value; paint(); };
    top.append(q, btn(S.busy ? "Looking…" : "Look on all drives again", () => loadSets(true))); c.append(top);
    const list = el("div"); c.append(list);
    const paint = () => {
      list.textContent = ""; const ql = S.q.trim().toLowerCase();
      const shown = S.sets.filter((s) => (!s.hidden || S.showHidden) && (!ql || s.name.toLowerCase().includes(ql) || s.folders.some((f) => f.toLowerCase().includes(ql))));
      if (!shown.length) list.append(el("div", "kv", S.sets.length ? "Nothing matches." : "No split file is known yet. Look on all drives again finds the ones on drives that are plugged in (folders named ….agsplit, up to two folders deep), and Join… takes any part you point at."));
      for (const s of shown) {
        const [cls, text] = stateOf(s), row = el("div", "spset" + (s.hidden ? " hid" : ""));
        const nm = el("div", "nm"); const nb = el("b", null, s.name); if (s.folder) nb.append(document.createTextNode(" "), el("span", null, "(folder)")); nm.append(nb, pieces([fmtSize(s.size), many(s.total, "part", "parts"), many(s.folders.length, "place", "places")]));
        const x = btn(s.hidden ? "Show" : "✕", async (e) => { e.stopPropagation(); await st("spHide", { id: s.id, hide: !s.hidden }); s.hidden = !s.hidden; draw(); }); x.title = s.hidden ? "Put it back in the list" : "Hide it from this list (nothing is deleted)";
        const go = () => { S.open = s.id; S.result = null; draw(); }, op = btn("Open", (e) => { e.stopPropagation(); go(); });      // the row opens it too; the button says so
        row.append(el("span", "dot " + cls), nm, el("small", "st " + cls, text), op, x); row.onclick = go;
        list.append(row);
      }
      const hid = S.sets.filter((s) => s.hidden).length;
      if (hid) { const r = el("div", "sprow"); r.append(btn(S.showHidden ? "Don't show the hidden ones" : "Show the " + hid + " hidden", () => { S.showHidden = !S.showHidden; paint(); })); list.append(r); }
    };
    paint();
    c.append(el("div", "kv", "The app remembers where it wrote parts and looks there by itself. A drive that isn't plugged in shows as parts missing, with where each one was."));
    return c;
  }
  function setDetail(s) {
    const wrap = el("div"), c = el("div", "card"), [cls, text] = stateOf(s);
    c.append(el("div", "sec", "Join back")); c.firstChild.style.marginTop = "0";
    const kv = (k, v, extra) => { const r = el("div", "spkv"); const b = el("b"); b.append(typeof v === "string" ? el("span", null, v) : v); if (extra) b.append(" ", extra); r.append(el("span", null, k), b); c.append(r); };
    kv(s.folder ? "Folder" : "File", pieces([s.name, fmtSize(s.size), s.folder && s.files ? many(s.files, "file", "files") : ""], "span"));
    kv("Parts", s.found + " of " + s.total + " found"); c.lastChild.lastChild.className = cls === "ok" ? "good" : "badt";
    if (!S.out) S.out = "";
    kv("Put it back in", S.out || "Not chosen yet", btn("Choose…", async () => { const p = await st("spPickOut"); if (p) { S.out = p; draw(); } }));
    const run = S.run;
    if (run) { const pct = run.total ? Math.min(100, run.done / run.total * 100) : 0; c.append(el("b", "spbigt", (run.phase === "join" ? "Joining" : "Checking the parts") + " · part " + (run.part || 1) + " of " + (run.parts || s.total) + " · " + pct.toFixed(0) + " %")); const bar = el("div", "bar"), i = el("i"); i.style.cssText = "display:block;height:100%;background:var(--gold);width:" + pct + "%"; bar.append(i); c.append(bar, el("div", "kv", eta(run))); }
    const acts = el("div", "acts");
    const j = btn("Join", () => doJoin(s), ""); j.disabled = !!run || !!s.missing.length || !S.out;
    const ch = btn("Check the parts", () => doCheck(s)); ch.disabled = !!run || !s.found;
    acts.append(j, ch, btn("Open folders", () => { for (const f of s.folders) st("spOpen", { path: f, inside: true }); }));
    if (run) acts.append(btn("Stop", () => st("stop", { kind: "split" })));
    else { const del = btn("Delete the parts…", async () => { if (!(await ask("Delete the " + s.found + " parts of \"" + s.name + "\" from every place they are in? This can't be undone, and the file can't be joined back afterwards.", "Delete the parts", "Cancel"))) return; const r = await st("spDeleteParts", { id: s.id }); toast(r.removed + " parts deleted."); S.open = ""; loadSets(false); }); del.classList.add("spdan"); acts.append(del); }
    c.append(acts);
    if (S.result) for (const line of S.result.lines || [S.result.text]) c.append(el("div", S.result.bad ? "sperr" : "spokt", line));
    c.append(el("div", "kv", "Join reads every part and compares its checksum first; if one is missing or damaged it says which one and where it was, before writing anything. The parts stay where they are."));
    wrap.append(c);
    const t = el("div", "card spparts"), hd = el("div", "spp hd"); hd.append(el("span", null, "Part"), el("span", null, "Where"), el("span", null, "Size"), el("span", null, "State")); t.append(hd);
    const res = S.checked && S.checked.id === s.id ? S.checked.map : null;
    for (const p of s.parts) { const r = el("div", "spp"), stt = res && res[p.n]; r.append(el("span", null, String(p.n).padStart(3, "0")), el("span", "mono", p.at || (p.was ? "Was in " + p.was : "")), el("span", null, fmtSize(p.size)), el("span", !p.at || stt === "damaged" || stt === "missing" ? "badt" : stt === "ok" ? "good" : "", !p.at ? "Missing" : stt === "ok" ? "✓ matches" : stt === "damaged" ? "Damaged" : stt === "missing" ? "Can't be read" : "Found")); t.append(r); }
    wrap.append(t);
    const back = el("div", "acts"); back.append(btn("‹ Your split files", () => { S.open = ""; S.result = null; draw(); })); wrap.prepend(back);
    return wrap;
  }
  async function doCheck(s) {
    S.result = null; S.run = { done: 0, total: s.size, phase: "check" }; draw();
    progress.split = (x) => { S.run = x; if (S.view === "sets" && S.open === s.id) draw(); };
    const r = await st("spCheck", { id: s.id }).catch((e) => ({ ok: false, error: String(e.message || e) })); progress.split = null; S.run = null;
    if (!r.ok || r.stopped) { S.result = { bad: !/Stopped/.test(r.error || ""), text: r.ok || /Stopped/.test(r.error || "") ? "Stopped." : r.error }; draw(); return; }
    const map = {}; for (const x of r.r) map[x.n] = x.state; S.checked = { id: s.id, map };
    const bad = r.r.filter((x) => x.state !== "ok");
    S.result = bad.length ? { bad: true, lines: bad.map((x) => x.state === "missing" ? (x.was ? "Part " + x.n + " is missing (it was in " + x.was + ")" : "Part " + x.n + " is missing.") : "Part " + x.n + " is damaged (" + x.at + ")") } : { bad: false, text: "Every part is there and matches its checksum." };
    draw();
  }
  async function doJoin(s) {
    S.result = null; S.run = { done: 0, total: s.size, phase: "check" }; draw();
    progress.split = (x) => { S.run = x; if (S.view === "sets" && S.open === s.id) draw(); };
    const r = await st("spJoin", { id: s.id, out: S.out }).catch((e) => ({ ok: false, error: String(e.message || e) })); progress.split = null; S.run = null;
    if (!r.ok || r.stopped) { S.result = { bad: !/Stopped/.test(r.error || ""), text: r.ok || /Stopped/.test(r.error || "") ? "Stopped. Nothing was left behind." : r.error }; draw(); return; }
    S.result = { bad: false, lines: ["Joined and checked: it is the same as the original.", r.r.path + " · " + Math.max(1, Math.round(r.r.secs)) + " s"] };
    draw(); st("spOpen", { path: r.r.path });
  }
  async function joinFromPart() {
    const r = await st("spPickPart"); if (!r) return; if (r.error) { toast(r.error, true, 12000); return; } if (!r.id) return;
    S.view = "sets"; S.open = r.id; S.result = null; await loadSets(false);
  }

  /* ------------------------------------------------------------ computer look I (owner 12-09, mock-up pick I)
     In a window 1200 px wide or more, the three questions are on one page: the file as a card on top; part size as preset
     cards; every drive and folder as a card with how many parts it takes; the options and your split files on the right;
     at the bottom what will happen, the parts drawn as blocks coloured by where they go, and Split. Splitting and Done stay
     as they were. Narrower: one step at a time, as before. */
  const isI = () => { const w = root.offsetWidth; return w ? w >= 1150 : innerWidth >= 1200; };
  const SVG = (d, z) => '<svg viewBox="0 0 24 24" width="' + z + '" height="' + z + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  const IFILE = '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>', IFOLD = '<path d="M3 6h6l2 2h10v11H3z"/>';
  const PCOL = ["#e3b341", "#58a6ff", "#56d364", "#a371f7", "#f778ba", "#ff8b3d"];
  function fileCard() {
    const c = el("div", "card spIfile"), i = el("span", "spIic"); i.innerHTML = SVG(S.src.folder ? IFOLD : IFILE, 34);
    const t = el("div", "spIt"); t.append(el("b", null, S.src.name), pieces([fmtSize(S.src.size), S.src.folder ? many(S.src.files, "file", "files") : "", S.src.at]));
    c.append(i, t, el("span", "spgrow"), btn("Choose another file…", async () => pick(await st("spPickFile"))), btn("Choose a folder…", async () => pick(await st("spPickFolder"))));
    return c;
  }
  function partsBar() {
    const w = el("div", "spIparts"), p = S.plan, ds = dests();
    if (!p || p.error || !p.count) return w;
    const per = p.per || {}, order = ds.filter((d) => per[d] && per[d].parts), n = p.count, shown = Math.min(n, 60), blocks = el("div", "spIblk");
    const colOf = (k) => { let a = 0; for (let j = 0; j < order.length; j++) { a += per[order[j]].parts; if (k < a) return j; } return 0; };
    for (let k = 0; k < shown; k++) { const at = Math.floor(k * n / shown), b = el("span", null, shown === n ? String(k + 1) : ""); b.style.background = PCOL[colOf(at) % PCOL.length]; if (k === shown - 1 && p.last && p.first && p.last < p.first) b.style.flex = String(Math.max(0.25, p.last / p.first)); b.title = "Part " + (at + 1); blocks.append(b); }
    const key = el("div", "spIkey"); order.forEach((d, j) => { const s0 = el("small"), dot = el("i"); dot.style.background = PCOL[j % PCOL.length]; const pl = S.places.find((x) => x.path === d); s0.append(dot, many(per[d].parts, "part", "parts"), document.createTextNode(" · " + ((pl && pl.label) || d))); key.append(s0); });
    w.append(blocks, key); return w;
  }
  function setsMini() {
    const c = el("div", "card"); c.append(el("div", "sec", "Your split files")); c.firstChild.style.marginTop = "0";
    const list = S.sets.filter((x) => !x.hidden).slice(0, 6);
    if (!list.length) c.append(el("div", "kv", S.busy ? "Looking…" : "None known yet."));
    for (const x of list) { const [cls] = stateOf(x), r = el("div", "spImini"); r.append(el("span", "dot " + cls), pieces([el("b", null, x.name), many(x.total, "part", "parts")], "span"), btn("Join", () => { S.view = "sets"; S.open = x.id; S.result = null; draw(); })); c.append(r); }
    const r = el("div", "acts"); r.append(btn("All your split files", () => { S.view = "sets"; S.open = ""; draw(); loadSets(false); }), btn("Join…", joinFromPart)); c.append(r);
    return c;
  }
  function drawI() {
    root.classList.add("spI"); steps.hidden = true;
    if (!S.src) { body.append(stepWhat()); }
    else {
      if (S.step < 2) S.step = 2;
      if (!S.placesAsked) { S.placesAsked = true; loadPlaces().then(replan).then(draw); }
      body.append(fileCard());
      const sz = stepSize(); sz.lastChild.remove(); sz.classList.add("spIsize");
      const wh = stepWhere(), go = wh.querySelector(".spgo"); go.remove(); go.firstChild.remove(); wh.classList.add("spIwhere");
      const two = el("div", "spItwo"); two.append(sz, wh); body.append(two);
      const bar = el("div", "card spIgo"); bar.append(go, partsBar()); grid.append(bar);
    }
    side.textContent = ""; drawSide(); side.firstChild && side.firstChild.querySelector(".sec") && side.firstChild.querySelector(".sec").textContent === "So far" && side.firstChild.remove(); side.append(setsMini()); requestAnimationFrame(fitI);
  }
  // the page never scrolls in look I: the middle and the right scroll inside, Split stays at the bottom of the middle
  function fitI() { if (!root.classList.contains("spI") || !root.offsetParent) { root.style.removeProperty("--spH"); return; }
    const top = grid.getBoundingClientRect().top, hb = document.getElementById("ag-hb"), hbH = hb && hb.offsetParent && getComputedStyle(hb).position === "fixed" ? hb.getBoundingClientRect().height : 0; let h = Math.max(320, Math.floor(innerHeight - top - 14 - hbH)); root.style.setProperty("--spH", h + "px");
    const g0 = grid.querySelector(":scope>.spIgo"); root.style.setProperty("--spGo", (g0 ? g0.getBoundingClientRect().height + 10 : 0) + "px");
    const over = document.scrollingElement.scrollHeight - innerHeight; if (over > 0) root.style.setProperty("--spH", Math.max(320, h - over) + "px"); }
  setInterval(fitI, 1500);
  addEventListener("resize", () => { fitI(); const on = isI(); if (on !== root.classList.contains("spI") && S.view === "wizard" && S.step < 3) draw(); });

  /* ------------------------------------------------------------ draw */
  function draw() {
    drawHead(); body.textContent = ""; root.classList.remove("spI"); for (const x of grid.querySelectorAll(":scope>.spIgo")) x.remove();
    if (S.view === "wizard" && S.step < 3 && isI()) { drawI(); return; }
    if (S.view === "wizard") body.append(S.step === 0 || !S.src ? stepWhat() : S.step === 1 ? stepSize() : S.step === 2 ? stepWhere() : S.step === 3 ? stepRun() : stepDone());
    else { const s = S.open && S.sets.find((x) => x.id === S.open); body.append(s ? setDetail(s) : setsList()); }
    drawSide();
  }
  window.SPUI = { shown() { settingsCard(); if (!S.sets.length && !S.looked) { S.looked = true; loadSets(false); } draw(); }, split(p) { S.view = "wizard"; pick(p); } };
  settingsCard(); draw();
})();
