/* aGoldenStorage: the Find tab (Windows and Linux). Every file and folder name on the drives you choose, searched as you
 * type, like Everything. The lists themselves live on the app's side (desktop/find.js); this draws the box, the results
 * (only the rows on screen are drawn, so 20,000 results scroll as smoothly as 20) and the lists of each drive. */
"use strict";
window.FINDUI = (() => {
  if (!DESK && !PHONE) { const t = $("tabFind"); if (t) t.hidden = true; return { shown() {}, changed() {}, watch() {} }; }     // the page alone: no app to read with
  // the phone: no keeping lists up to date, no Open / Show in folder (Copy path stays); Space scans don't make lists there
  if (PHONE) { for (const id of ["fdOpen", "fdShow"]) { const b = $(id); if (b) b.hidden = true; } for (const id of ["oFindScan", "oFindWatch"]) { const c = $(id); const row = c && c.closest(".sw"); if (row) row.hidden = true; } }
  const ROW = 26, LIMIT = 20000;
  const KINDS = [["", "All"], ["folder", "Folders"], ["picture", "Pictures"], ["video", "Videos"], ["audio", "Music"], ["document", "Documents"], ["archive", "Archives"], ["program", "Programs"]];
  const COLS = [["n", "Name", "nm"], ["path", "Folder", "fo"], ["size", "Size", "sz"], ["a", "On disk", "sz"], ["m", "Modified", "dt"]];
  let kind = store.get("findKind", ""), sort = store.get("findSort", "name"), desc = !!store.get("findDesc", false);
  let rows = [], total = 0, ms = 0, sel = -1, seq = 0, status = { drives: [], total: 0 }, words = [], timer = 0, building = "";
  const list = $("fdList"), inner = el("div"); inner.style.position = "relative"; list.appendChild(inner);
  const dateTxt = (t) => (t ? new Date(t).toLocaleString([], { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }) : "");
  const folderOf = (p) => p.replace(/[\\/][^\\/]*$/, "") || p;
  const num = (n) => Number(n || 0).toLocaleString();

  // ---- the search box's plain words (for marking them in the names)
  function plainWords(q) {
    const out = []; String(q).replace(/(-?)(\w+:)?"([^"]*)"|(\S+)/g, (_, neg, key, quoted, plainW) => {
      if (quoted !== undefined) { if (!neg && !key) out.push(quoted.toLowerCase()); return ""; }
      if (plainW.startsWith("-") || /^[a-z]+:/i.test(plainW) || /[*?]/.test(plainW)) return "";
      for (const a of plainW.split("|")) if (a) out.push(a.toLowerCase()); return "";
    });
    return out.filter(Boolean).sort((a, b) => b.length - a.length);
  }
  function marked(name) {
    const span = el("span"), low = name.toLowerCase();
    let hit = -1, len = 0; for (const w of words) { const i = low.indexOf(w); if (i >= 0 && (hit < 0 || i < hit)) { hit = i; len = w.length; } }
    if (hit < 0) { span.textContent = name; return span; }
    span.append(document.createTextNode(name.slice(0, hit)), el("mark", null, name.slice(hit, hit + len)), document.createTextNode(name.slice(hit + len)));
    return span;
  }

  // ---- the column heads (click: sort by it; again: the other way)
  function drawHead() {
    const h = $("fdHead"); h.textContent = "";
    for (const [k, label, cls] of COLS) {
      const on = sort === k || (k === "n" && sort === "name");
      const c = el("div", "wzh " + cls + (on ? " on" : ""), label + (on ? (desc ? " ▾" : " ▴") : ""));
      c.onmousedown = (e) => e.preventDefault();      // the box keeps the typing cursor
      c.onclick = () => { const key = k === "n" ? "name" : k; if (sort === key) desc = !desc; else { sort = key; desc = key === "size" || key === "a" || key === "m"; } store.set("findSort", sort); store.set("findDesc", desc); drawHead(); run(); };
      h.appendChild(c);
    }
  }
  function drawKinds() {
    const b = $("fdKinds"); b.textContent = "";
    for (const [k, label] of KINDS) { const x = btn(label, k === kind ? "on" : "", () => { kind = k; store.set("findKind", k); drawKinds(); run(); }); b.appendChild(x); }
  }

  // ---- the results: only the rows in view are drawn
  function paint() {
    inner.textContent = "";
    if (!rows.length) {
      const q = $("fdQ").value.trim();
      inner.style.height = "auto";
      inner.appendChild(el("div", "fdempty", job && job.state === "run" && !status.total ? "The first search list is being made (see above). Search as soon as it's done."
        : !status.total ? "No search lists yet. Make one for a drive below (or scan a drive in Space), then type here."
        : q ? "Nothing found." : "Type to search " + num(status.total) + " names" + (status.drives.length ? " on " + status.drives.map((d) => d.root.replace(/[\\/]+$/, "")).join(", ") : "") + "."));
      return;
    }
    inner.style.height = rows.length * ROW + "px";
    const top = list.scrollTop, from = Math.max(0, Math.floor(top / ROW) - 10), to = Math.min(rows.length, Math.ceil((top + list.clientHeight) / ROW) + 10);
    for (let i = from; i < to; i++) {
      const r = rows[i], row = el("div", "fdr" + (i === sel ? " sel" : "")); row.style.top = i * ROW + "px"; row.dataset.i = i;
      const nm = el("div", "c nm"); nm.style.display = "flex"; nm.style.alignItems = "center"; nm.style.gap = "6px";
      nm.append(el("span", "ic" + (r.dir ? " dir" : "")), marked(r.n)); nm.title = r.n;
      const fo = el("div", "c fo"); fo.appendChild(el("span", null, folderOf(r.p))); fo.title = r.p;
      // on the disk: the room it really takes (compressed files take less, tiny files kept in the file table none, others a whole last cluster)
      const od = el("div", "c sz" + (r.a < r.s && !(r.c & 16) ? " less" : ""), r.dir && !r.a ? "" : fmtSize(r.a == null ? r.s : r.a));
      if (r.c & 16) od.title = "Another name of a file listed elsewhere (hard link): its room on the disk counts once";
      else if (r.a != null && r.a !== r.s) od.title = (r.a < r.s ? "Takes " + fmtSize(r.s - r.a) + " less than its size" : "Takes " + fmtSize(r.a - r.s) + " more than its size") + (r.c & 2 ? " (compressed)" : r.c & 4 ? " (sparse: the empty parts take no room)" : r.c & 8 ? " (kept inside the drive's file table)" : "");
      if (r.c & 2) nm.classList.add("cmp"); if (r.c & 4) nm.classList.add("spa");
      const sz = el("div", "c sz", r.dir && !r.s ? "" : fmtSize(r.s)); if (!(r.dir && !r.s)) sz.title = Math.round(r.s || 0).toLocaleString() + " bytes";
      row.append(nm, fo, sz, od, el("div", "c dt", dateTxt(r.m)));
      inner.appendChild(row);
    }
  }
  list.addEventListener("scroll", () => requestAnimationFrame(paint), { passive: true });
  window.addEventListener("resize", () => requestAnimationFrame(paint));
  list.onclick = (e) => { const r = e.target.closest(".fdr"); if (r) { pick(+r.dataset.i); list.focus({ preventScroll: true }); } };
  list.ondblclick = (e) => { const r = e.target.closest(".fdr"); if (r && !PHONE) { pick(+r.dataset.i); act("open"); } };
  function pick(i, scroll) {
    sel = Math.max(-1, Math.min(rows.length - 1, i));
    for (const b of ["fdOpen", "fdShow", "fdCopy"]) $(b).disabled = sel < 0;
    if (scroll && sel >= 0) { const y = sel * ROW; if (y < list.scrollTop) list.scrollTop = y; else if (y + ROW > list.scrollTop + list.clientHeight) list.scrollTop = y + ROW - list.clientHeight; }
    paint();
  }
  async function act(what) {
    if (PHONE && what !== "copy") return;              // the phone: no opening from here
    const r = rows[sel]; if (!r) return;
    try {
      if (what === "open") { const err = await st("open", { path: r.p }); if (err) toast(String(err), true); }
      else if (what === "show") await st("show", { path: r.p });
      else { if (PHONE) await navigator.clipboard.writeText(r.p); else await st("copyText", { text: r.p }); toast("Copied: " + r.p); }
    } catch (e) { toast(plain(e), true); }
  }
  $("fdOpen").onclick = () => act("open"); $("fdShow").onclick = () => act("show"); $("fdCopy").onclick = () => act("copy");

  // ---- searching (each keystroke; an older answer that comes back late is ignored)
  async function run() {
    const q = $("fdQ").value.trim(), me = ++seq; words = plainWords(q);
    if (!q && !kind) { rows = []; total = 0; sel = -1; pick(-1); line(); return; }
    let r; try { r = await st("findSearch", { q, kind, sort, desc, limit: LIMIT }); } catch (e) { if (me === seq) { $("fdStatus").textContent = plain(e); } return; }
    if (me !== seq) return;
    rows = r.rows || []; total = r.total || 0; ms = r.ms || 0; list.scrollTop = 0; pick(rows.length ? 0 : -1); line();
  }
  function line() {
    const q = $("fdQ").value.trim();
    $("fdStatus").textContent = building ? building : !q && !kind ? (status.total ? num(status.total) + " names listed" : "") :
      num(total) + (total === 1 ? " result" : " results") + (total > rows.length ? " (the first " + num(rows.length) + " shown)" : "") + " · " + ms + " ms";
  }
  $("fdQ").addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(run, 60); });
  list.tabIndex = 0;
  const keys = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); pick(sel + 1, true); }
    else if (e.key === "ArrowUp") { e.preventDefault(); pick(sel - 1, true); }
    else if (e.key === "PageDown") { e.preventDefault(); pick(sel + Math.floor(list.clientHeight / ROW), true); }
    else if (e.key === "PageUp") { e.preventDefault(); pick(sel - Math.floor(list.clientHeight / ROW), true); }
    else if (e.key === "Enter") { e.preventDefault(); act(e.ctrlKey ? "show" : "open"); }
    else if (e.key === "Escape" && $("fdQ").value) { e.preventDefault(); $("fdQ").value = ""; run(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "c" && sel >= 0 && (e.target !== $("fdQ") || $("fdQ").selectionStart === $("fdQ").selectionEnd)) { e.preventDefault(); act("copy"); }
    else if (e.target === list && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { $("fdQ").focus(); }      // typing on the list goes to the box
  };
  $("fdQ").addEventListener("keydown", keys); list.addEventListener("keydown", keys);
  $("fdHelpBtn").onclick = () => { $("fdHelp").hidden = !$("fdHelp").hidden; };
  // Ctrl+F anywhere: Find, ready to type
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "f") { e.preventDefault(); if (tab !== "find") show("find"); $("fdQ").focus(); $("fdQ").select(); }
  });

  // ---- the lists of each drive
  const same = (a, b) => String(a).replace(/[\\/]+$/, "").toLowerCase() === String(b).replace(/[\\/]+$/, "").toLowerCase();
  async function refresh() {
    try { status = await st("findStatus"); } catch (e) { status = { drives: [], total: 0 }; }
    drawDrives(); drawSet(); line(); if (!rows.length) paint();
  }
  function drawDrives() {
    const box = $("fdDrives"); box.textContent = "";
    const roots = (INFO.drives || []).map((d) => ({ root: d.path, label: (d.label ? d.label + " " : "") + "(" + d.path.replace(/[\\/]+$/, "") + ")" }));
    for (const d of status.drives) if (!roots.some((x) => same(x.root, d.root))) roots.push({ root: d.root, label: d.root, folder: true });
    for (const x of roots) {
      const L = status.drives.find((d) => same(d.root, x.root)), row = el("div", "fddrive"), t = el("div", "t");
      t.append(el("b", null, x.label), el("small", null, L && L.count ? num(L.count) + " names · listed " + ago(L.at) : x.folder ? "" : "No search list yet"));
      row.appendChild(t);
      row.appendChild(btn(L && L.count ? "Update the list" : "Make the list", L && L.count ? "ghost small" : "small", () => make([x.root])));
      if (L && L.count) row.appendChild(btn("Forget", "ghost small", async () => { await st("findForget", { root: L.root }); toast("Forgot the search list of " + x.label + "."); refresh(); run(); }));
      box.appendChild(row);
    }
    const missing = (INFO.drives || []).filter((d) => !status.drives.some((x) => same(x.root, d.path)));
    if (missing.length > 1) { const r = el("div", "acts"); r.style.marginTop = "8px"; r.appendChild(btn("Make the lists of all drives", "small", () => make(missing.map((d) => d.path)))); box.appendChild(r); }
  }
  /* Making a list: shown while it runs (drive, names so far, time, Stop) on the Find tab, under Search lists and in
     Settings → Find; when it ends it says how it went (names, when, how long), or plainly why it didn't, until ✕ */
  let stopAll = false, job = null;       // job: { root, count, at, t0, state: "run" | "ok" | "stop" | "bad", why, done }
  const dur = (ms) => { const s = Math.round(ms / 1000); return s < 60 ? s + " s" : Math.floor(s / 60) + " min " + (s % 60) + " s"; };
  const hhmm = (t) => new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const short = (r) => String(r).replace(/[\\/]+$/, "") || r;
  function drawJob() {
    for (const id of ["fdJob", "fdJobSet", "fdJobList"]) {
      const b = $(id); if (!b) continue;
      b.hidden = !job; if (!job) continue;
      b.className = "fdjob" + (job.state === "ok" ? " ok" : job.state === "bad" || job.state === "stop" ? " bad" : ""); b.textContent = "";
      if (job.state === "run") b.appendChild(el("i", "spin"));
      const t = el("div", "t"), d = short(job.root);
      if (job.state === "run") t.textContent = "Making the list of " + d + " … " + num(job.count) + " names so far · " + dur(Date.now() - job.t0) + (job.at ? " · " + job.at : "");
      else if (job.state === "ok") t.textContent = d + " — " + num(job.count) + " names, made " + hhmm(job.done) + " (took " + dur(job.done - job.t0) + ").";
      else if (job.state === "stop") t.textContent = d + " — stopped after " + num(job.count) + " names. The list wasn't kept (Make the list to start again).";
      else t.textContent = "Couldn't make the list of " + d + " — " + job.why;
      b.appendChild(t);
      if (job.state === "run") b.appendChild(btn("Stop", "ghost small", () => { stopAll = true; st("stop", { kind: "find" }); }));
      else b.appendChild(btn("✕", "ghost small", () => { job = null; drawJob(); }, "Hide this"));
    }
  }
  let tick = 0;
  async function make(roots) {
    stopAll = false;
    for (const root of roots) {
      if (stopAll) break;
      job = { root, count: 0, at: "", t0: Date.now(), state: "run" }; building = "Making the search list of " + short(root) + "…"; drawJob(); line();
      clearInterval(tick); tick = setInterval(drawJob, 1000);      // the time keeps moving even while the drive is read in silence
      try {
        const r = jobOf(await st("findBuild", { path: root, read: OPT.readFast ? "fast" : "normal" }));
        job.done = Date.now();
        if (!r) { job.state = "bad"; job.why = "the app didn't answer."; }
        else if (r.stopped || stopAll) { job.state = "stop"; job.count = r.count || job.count; }
        else { job.state = "ok"; job.count = r.count || 0; if (job.count <= 1) { job.state = "bad"; job.why = "no names could be read (the drive may be empty, gone, or not readable by this account)."; } }
      } catch (e) { job.done = Date.now(); job.state = "bad"; job.why = plain(e) || "unknown reason"; }
      clearInterval(tick); drawJob();
    }
    building = ""; await refresh(); if (OPT.findWatch) watch(); run();
  }
  progress.find = (p) => { if (!p || !job || job.state !== "run") return; if (p.count) job.count = p.count; job.at = p.at || ""; building = "Making the search list… " + num(job.count) + " names"; drawJob(); line(); };

  // ---- Settings → Find
  function drawSet() {
    const n = status.drives.length;
    $("fdSetInfo").textContent = n ? n + (n === 1 ? " search list" : " search lists") + ", " + num(status.total) + " names, in this app's settings folder (find)." + (status.watching ? " Kept up to date while the app runs." : "") : "No search lists yet.";
    $("fdForgetAll").hidden = !n;
  }
  let forgetArmed = 0;
  $("fdForgetAll").onclick = async () => {
    if (Date.now() - forgetArmed > 4000) { forgetArmed = Date.now(); $("fdForgetAll").textContent = "Press again to forget them all"; setTimeout(() => { $("fdForgetAll").textContent = "Forget all search lists"; }, 4000); return; }
    forgetArmed = 0; $("fdForgetAll").textContent = "Forget all search lists";
    await st("findForgetAll"); toast("All search lists forgotten."); rows = []; await refresh(); run();
  };
  async function watch() { try { status = await st("findWatch", { on: !!OPT.findWatch }); drawSet(); } catch (e) {} }

  drawHead(); drawKinds();
  let first = true;
  if (OPT.findWatch) setTimeout(() => { if (first) { first = false; refresh().then(watch); } }, 5000);      // kept up to date from the start, not only once Find is opened
  return {
    async shown() { if (first) { first = false; await refresh(); if (OPT.findWatch) watch(); } else refresh(); setTimeout(() => $("fdQ").focus(), 0); },
    changed() { if (!first) refresh(); },
    watch,
  };
})();
