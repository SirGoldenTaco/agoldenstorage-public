/* Shared page code.
 * The page sets window.APPCFG = {name, key} before loading this file and gives the
 * elements #upd (update bar) and #signin (sign-in card). */
"use strict";
const CFG = window.APPCFG;
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
// rounded down, the way Windows' Properties shows sizes (352,878 bytes: 344 KB), so the numbers match what people compare with
const fmtDown = (v, d) => { const f = Math.pow(10, d); return (Math.floor(v * f + 1e-9) / f).toFixed(d); };
const fmtSize = (n) => n >= 1073741824 ? fmtDown(n / 1073741824, 2) + " GB" : n >= 1048576 ? fmtDown(n / 1048576, n >= 104857600 ? 0 : 1) + " MB" : n >= 1024 ? Math.floor(n / 1024) + " KB" : Math.round(n || 0) + " B";
const fmtTime = (s) => { s = Math.max(0, s || 0); const m = Math.floor(s / 60); return m + ":" + (s - m * 60).toFixed(2).padStart(5, "0"); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------------------------------------------------------- saved settings */
/* Secrets (sign-in tokens, API keys, passwords: any setting named …token / …key / …pass / …secret) never go into the
   page's storage in plain text: on Windows and Linux they're kept encrypted by the app (window.agVault, see home.js).
   One saved in plain text by an older version is moved into it the first time it's read. */
const SECRET = /(token|tok|key|pass|password|secret)$/i;
const vault = () => (typeof window !== "undefined" && window.agVault) || null;
const store = {
  get(k, d) {
    const V = SECRET.test(k) && vault();
    if (V) {
      try { const s = V.get(CFG.key + ":" + k); if (s != null) return JSON.parse(s); } catch (e) {}
      try { const old = localStorage.getItem(CFG.key + ":" + k); if (old != null) { if (V.set(CFG.key + ":" + k, old)) localStorage.removeItem(CFG.key + ":" + k); return JSON.parse(old); } } catch (e) {}
      return d;
    }
    try { const v = localStorage.getItem(CFG.key + ":" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
  },
  set(k, v) {
    const V = SECRET.test(k) && vault();
    if (V) { try { V.set(CFG.key + ":" + k, v === "" || v == null ? "" : JSON.stringify(v)); localStorage.removeItem(CFG.key + ":" + k); } catch (e) {} return; }
    try { localStorage.setItem(CFG.key + ":" + k, JSON.stringify(v)); } catch (e) {}
  },
};

/* ---------------------------------------------------------------- error log (kept on this device only) */
const LOG_URL = "", LOG_KEY = "";
let logBuf = [], logTimer = null, appVersion = "";
function alog(line, urgent) {
  const d = new Date(), z = (n) => String(n).padStart(2, "0");
  logBuf.push(d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + " " + z(d.getHours()) + ":" + z(d.getMinutes()) + ":" + z(d.getSeconds()) + "  " + String(line).slice(0, 3000));
  if (logBuf.length > 300) logBuf.splice(0, logBuf.length - 300);
  clearTimeout(logTimer); logTimer = setTimeout(() => flushLog(urgent), urgent ? 500 : 15000);
}
function flushLog(urgent) {
  if (!LOG_URL) return;
  if (!logBuf.length) return;
  const lines = logBuf.splice(0);
  fetch(LOG_URL, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ app: CFG.key, device: NATIVE.kind === "a" ? "Android" : NATIVE.kind === "e" ? "Windows" : "browser", version: appVersion, lines, urgent: !!urgent }) })
    .catch(() => { logBuf = lines.concat(logBuf).slice(-300); });
}
addEventListener("error", (e) => alog("JS error: " + (e.message || "") + " at " + (e.filename || "").split("/").pop() + ":" + e.lineno, true));
addEventListener("unhandledrejection", (e) => alog("Unhandled: " + ((e.reason && (e.reason.stack || e.reason.message)) || e.reason), true));
document.addEventListener("visibilitychange", () => { if (document.hidden) flushLog(); });

/* ---------------------------------------------------------------- the app around the page (Windows or Android) */
let cbSeq = 0; const cbs = {};
window.__nativeCb = (id, ok, text) => { const p = cbs[id]; if (p) { delete cbs[id]; let o = null; try { o = JSON.parse(text); } catch (e) { o = text; } p(ok ? o : null); } };
window.__saveProgress = (id, pct) => { const p = cbs["p" + id]; if (p) p(pct); };
function callAndroid(fn, args, ms, onPct) {
  return new Promise((res) => {
    const id = "c" + (++cbSeq); cbs[id] = res;
    if (onPct) cbs["p" + id] = onPct;
    setTimeout(() => { if (cbs[id]) { delete cbs[id]; res(null); } delete cbs["p" + id]; }, ms || 30000);
    window.AndroidNative[fn].apply(window.AndroidNative, (args || []).concat([id]));
  });
}
const NATIVE = {
  kind: window.native ? "e" : window.AndroidNative ? "a" : null,
  async version() { try { return this.kind === "e" ? await window.native.version() : this.kind === "a" ? window.AndroidNative.version() : "web"; } catch (e) { return "?"; } },
  checkUpdate() { return this.kind === "e" ? window.native.checkUpdate().catch(() => null) : this.kind === "a" ? callAndroid("checkUpdate", [], 30000) : Promise.resolve(null); },
  installUpdate() { return this.kind === "e" ? window.native.installUpdate().catch(() => null) : callAndroid("installUpdate", [], 600000); },
  /** Saves a finished file from the server: Windows → Downloads\<App>, Android → Download/<App>. */
  async save(url, name, mime, onPct) {
    if (this.kind === "e") {
      const id = "s" + (++cbSeq);
      const off = window.native.onSaveProgress((sid, pct) => { if (sid === id && onPct) onPct(pct); });
      try { return await window.native.saveUrl(id, url, name); } catch (e) { return { ok: false, error: String(e) }; } finally { if (off) off(); }
    }
    if (this.kind === "a") return (await callAndroid("saveUrl", [url, name, mime || ""], 6 * 3600 * 1000, onPct)) || { ok: false, error: "The app didn't answer." };
    const a = el("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    return { ok: true, browser: true };
  },
  open(r, mime) { if (this.kind === "e") window.native.openPath(r.path); else if (this.kind === "a") window.AndroidNative.openUri(r.uri, mime || ""); },
  show(r) { if (this.kind === "e") window.native.showPath(r.path); },
  share(r, mime) { if (this.kind === "a") window.AndroidNative.shareUri(r.uri, mime || ""); },
  folder() { if (this.kind === "e") window.native.openFolder(); },
  sharedFiles() { try { return this.kind === "a" && window.AndroidNative.sharedFiles ? JSON.parse(window.AndroidNative.sharedFiles() || "[]") : []; } catch (e) { return []; } },
};
/** Files shared to the app from another Android app ("Share → aGoldenX"). */
async function takeSharedFiles() { return []; }      // (files shared from other phone apps: only in the phone app)

/* ---------------------------------------------------------------- updates (always at the top) */
const updUI = { box: null, txt: null, btn: null, go: null, busy: false, latest: "" };
function showUpd(text, mode) {
  updUI.txt.textContent = text;
  updUI.box.classList.toggle("avail", mode === "avail");
  updUI.go.hidden = mode !== "avail";
}
/* The "Check for updates" button says what it's doing: "Checking for updates…", then "✓ Up to date" (or "Update
   available", "Couldn't check") for a couple of seconds, then fades back to "Check for updates". */
const updRest = () => (updUI.latest && updUI.availNow ? "Update to v" + updUI.latest : "Check for updates");
function updBtnFlash(text, ms) {
  const b = updUI.btn; if (!b) return;
  clearTimeout(updUI.flashT); b.disabled = false; b.textContent = text; b.style.transition = "opacity .35s"; b.style.opacity = "1";
  updUI.flashT = setTimeout(() => { b.style.opacity = "0"; updUI.flashT = setTimeout(() => { b.textContent = updRest(); b.style.opacity = "1"; }, 350); }, ms || 2500);
}
// why an update check didn't work, in plain words (the Windows side says which: GitHub's hourly limit, no release, a refused key)
function updWhy(r) {
  const e = r.error || "";
  if (e === "no-token") return "Update checks aren't set up in this build.";
  if (e === "rate-limit") return "GitHub's limit on update checks from this network is reached for now. Try again in an hour.";
  if (e === "http-404") return "GitHub has no release to check right now (a new version may be being published). Try again in a few minutes.";
  if (/^http-(401|403)$/.test(e)) return r.keyed === false ? "GitHub refused the update check for now. Try again later." : "GitHub refused the update check. The app's update key may have expired.";
  return "Couldn't check for updates. Check your connection.";
}
async function checkUpdates(manual) {
  if (!NATIVE.kind) { if (manual) showUpd("Updates come through the Windows or Android app."); return; }
  if (updUI.busy) return;
  if (manual) showUpd("Checking for updates…");
  if (manual && updUI.btn) { clearTimeout(updUI.flashT); updUI.btn.style.opacity = "1"; updUI.btn.disabled = true; updUI.btn.textContent = "Checking for updates…"; }
  const r = (await NATIVE.checkUpdate()) || { ok: false, error: "network" };
  if (!r.ok) {
    if (manual) updBtnFlash("Couldn't check");
    if (manual) showUpd(updWhy(r));
    else showUpd(CFG.name + " " + appVersion);
    return;
  }
  if (r.available) { updUI.latest = r.latest; updUI.availNow = true; if (updUI.btn && !updUI.btn.hidden) { if (manual) updBtnFlash("Update available", 1200); else updUI.btn.textContent = updRest(); } showUpd(CFG.name + " " + r.latest + " is available (you have " + r.current + ").", "avail"); }
  else { updUI.availNow = false; showUpd(manual ? "You're on the latest version (" + r.current + ")." : CFG.name + " " + r.current); if (manual) updBtnFlash("✓ Up to date"); }
}
async function installUpdate() {
  updUI.busy = true; updUI.go.disabled = true; showUpd("Downloading the update…", "busy");
  if (updUI.btn) { clearTimeout(updUI.flashT); updUI.btn.style.opacity = "1"; updUI.btn.disabled = true; updUI.btn.textContent = "Downloading the update…"; }
  const r = await NATIVE.installUpdate();
  updUI.busy = false; updUI.go.disabled = false; if (updUI.btn) updUI.btn.disabled = false;
  if (!r || !r.ok) { if (updUI.btn) updBtnFlash("Couldn't download it", 4000); showUpd(r && r.error === "permission" ? "Allow " + CFG.name + " to install apps in the screen that opened, then tap Update again." : r && r.error === "not-portable" ? "Updates install by themselves only from " + CFG.name + ".exe." : "The update couldn't be downloaded. Try again later.", "avail"); return; }
  showUpd(NATIVE.kind === "e" ? "Installing. " + CFG.name + " will reopen in a moment." : "Opening the installer…");
  alog("installing update " + updUI.latest, true);
}
window.__updateProgress = (pct) => { if (updUI.busy) { showUpd("Downloading the update… " + pct + "%", "busy"); if (updUI.btn) updUI.btn.textContent = "Downloading… " + pct + "%"; } };
const agAutoCheck = () => { try { return localStorage.getItem("ag-autocheck") === "1"; } catch (e) { return false; } };   // Settings → Updates: off unless turned on
async function initUpdates() {
  const box = $("upd");
  box.className = "upd";
  box.innerHTML = '<span class="t">…</span><button class="ghost small" type="button">Check for updates</button><button class="small" type="button" hidden>Update</button>';
  updUI.box = box; updUI.txt = box.children[0]; updUI.btn = box.children[1]; updUI.go = box.children[2];
  updUI.btn.onclick = () => (updUI.availNow && !updUI.busy ? installUpdate() : checkUpdates(true));
  updUI.go.onclick = installUpdate;
  if (window.native && window.native.onUpdateProgress) window.native.onUpdateProgress(window.__updateProgress);
  appVersion = await NATIVE.version();
  showUpd(CFG.name + " " + appVersion);
  if (NATIVE.kind === "a") { updUI.btn.hidden = true; showUpd(CFG.name + " " + appVersion + " · pull down to check for updates"); pullToCheck(); }
  if (NATIVE.kind && agAutoCheck()) setTimeout(() => checkUpdates(false), 1200);
  let hiddenAt = 0;
  document.addEventListener("visibilitychange", () => { if (document.hidden) hiddenAt = Date.now(); else if (hiddenAt && Date.now() - hiddenAt > 30 * 60 * 1000 && agAutoCheck()) checkUpdates(false); });
}

/** Phones: pull down at the top of the page to check for updates (no button). */
function pullToCheck() {
  const tip = el("div", null, "Pull to check for updates");
  tip.style.cssText = "position:fixed;left:50%;top:0;transform:translate(-50%,-60px);background:#1e2127;border:1px solid #e3b341;color:#e3b341;font-size:13px;font-weight:600;padding:8px 14px;border-radius:999px;z-index:99;pointer-events:none;opacity:0;transition:none";
  document.body.appendChild(tip);
  const READY = 70; let y0 = null, d = 0;
  const put = (px) => { tip.style.transform = "translate(-50%," + (px - 60) + "px)"; tip.style.opacity = String(Math.min(1, px / 50)); };
  addEventListener("touchstart", (e) => {
    y0 = !updUI.busy && scrollY <= 0 && e.touches.length === 1 && !e.target.closest("#editor,.stage,.tl,.crop,input,select,textarea") ? e.touches[0].clientY : null; d = 0;
    tip.style.transition = "none";
  }, { passive: true });
  addEventListener("touchmove", (e) => {
    if (y0 === null) return;
    d = e.touches[0].clientY - y0;
    if (d <= 0 || scrollY > 0) { put(0); return; }
    put(Math.min(d * 0.55, 110)); tip.textContent = d > READY ? "Release to check for updates" : "Pull to check for updates";
  }, { passive: true });
  addEventListener("touchend", () => {
    if (y0 === null) return;
    const go = d > READY && scrollY <= 0; y0 = null;
    tip.style.transition = "transform .25s, opacity .25s";
    if (!go) { put(0); return; }
    tip.textContent = "Checking for updates…"; put(70);
    checkUpdates(true).finally(() => setTimeout(() => put(0), 600));
  });
}

const S = { token: "", user: "" };
let onSignedIn = () => {}, onSignedOut = () => {};

/* ---------------------------------------------------------------- start-up */
function boot(signedIn, signedOut) {
  onSignedIn = signedIn; onSignedOut = signedOut || (() => {});
  initUpdates();
  // dropping a file anywhere must never open it in place of the app
  ["dragover", "drop"].forEach((t) => document.addEventListener(t, (e) => e.preventDefault()));
  onSignedIn();
  alog("opened" + (NATIVE.kind === "a" ? " on Android" : NATIVE.kind === "e" ? " on Windows" : ""));
}
