/* aGoldenStorage: junk (caches and leftovers that are safe to remove) and orphans (folders left behind by programs and
 * games that are no longer installed). Plain Node, no Electron. Nothing is removed here without a list of what was
 * chosen; junk is cleaned file by file as ticked (its folders stay), to the Recycle Bin / Trash unless Remove for good is on.
 *   junkList()            -> [{ id, group, name, why, size, count, admin, note }]
 *   junkClean(ids)        -> { freed, removed, failed }
 *   orphans(o)            -> [{ id, kind, path, name, size, m, why }]
 *   oldDownloads(days)    -> [{ p, s, m }]  installers, disk images and archives in Downloads not changed for that many days */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
const { execFile } = require("child_process");
const { sizeOf } = require("./scan");
const WIN = process.platform === "win32";
const E = (k) => process.env[k] || "";
const HOME = os.homedir();

/* ------------------------------------------------------------------ where junk is */
// paths may hold one "*" per part (a browser's profiles: "User Data\\*\\Cache"). in: empty what's inside (default);
// file: the path is one file; age: only what hasn't changed for that many hours (files a running program may use)
function junkPlaces() {
  if (WIN) {
    const L = E("LOCALAPPDATA"), R = E("APPDATA"), W = E("SystemRoot") || "C:\\Windows", PD = E("ProgramData") || "C:\\ProgramData";
    const browser = (dir) => ["Cache", "Code Cache", "GPUCache", "Service Worker\\CacheStorage", "Service Worker\\ScriptCache"].map((c) => path.join(dir, "User Data", "*", c));
    return [
      { id: "temp", group: "Windows", name: "Temporary files", why: "Files programs left in the temporary folder. Only ones untouched for a day are removed (a running program may still use newer ones).", paths: [os.tmpdir()], age: 24 },
      { id: "wintemp", group: "Windows", name: "Windows' temporary files", why: "The same, for Windows itself and services.", paths: [path.join(W, "Temp")], age: 24, admin: true },
      { id: "update", group: "Windows", name: "Windows Update downloads", why: "Update files Windows already installed. Windows downloads again anything it still needs.", paths: [path.join(W, "SoftwareDistribution", "Download")], admin: true },
      { id: "delivery", group: "Windows", name: "Delivery Optimization cache", why: "Update pieces Windows keeps to share with other PCs.", paths: [path.join(W, "ServiceProfiles", "NetworkService", "AppData", "Local", "Microsoft", "Windows", "DeliveryOptimization", "Cache")], admin: true },
      { id: "dumps", group: "Windows", name: "Crash dumps and error reports", why: "Memory dumps and reports written when a program or Windows crashed. Clean these after you looked at a crash.", paths: [path.join(L, "CrashDumps"), path.join(L, "Microsoft", "Windows", "WER"), path.join(W, "Minidump"), path.join(PD, "Microsoft", "Windows", "WER"), path.join(W, "LiveKernelReports")], adminSome: true },
      { id: "memdump", group: "Windows", name: "Full memory dump", why: "The big file Windows writes after a blue screen.", paths: [path.join(W, "MEMORY.DMP")], file: true, admin: true },
      { id: "thumbs", group: "Windows", name: "Thumbnail cache", why: "Small pictures Explorer keeps for folders; rebuilt by itself. Explorer keeps some in use, those stay.", paths: [path.join(L, "Microsoft", "Windows", "Explorer")], match: /^(thumbcache|iconcache)_.*\.db$/i },
      { id: "shaders", group: "Graphics", name: "Graphics shader caches", why: "Compiled shaders from the graphics driver and DirectX. Rebuilt by games as they run (the first start of a game can be a bit slower).", paths: [path.join(L, "NVIDIA", "DXCache"), path.join(L, "NVIDIA", "GLCache"), path.join(L, "D3DSCache"), path.join(L, "AMD", "DxCache"), path.join(L, "AMD", "DxcCache"), path.join(L, "AMD", "GLCache"), path.join(L, "Intel", "ShaderCache"), path.join(L, "NVIDIA Corporation", "NV_Cache")] },
      { id: "brave", group: "Browsers", name: "Brave's cache", why: "Copies of web pages and pictures Brave keeps to load them faster. Your sign-ins, history and settings stay. Close Brave first for everything to go.", paths: browser(path.join(L, "BraveSoftware", "Brave-Browser")) },
      { id: "chrome", group: "Browsers", name: "Chrome's cache", why: "The same, for Google Chrome.", paths: browser(path.join(L, "Google", "Chrome")) },
      { id: "edge", group: "Browsers", name: "Edge's cache", why: "The same, for Microsoft Edge.", paths: browser(path.join(L, "Microsoft", "Edge")) },
      { id: "firefox", group: "Browsers", name: "Firefox's cache", why: "The same, for Firefox. Your sign-ins, history and settings stay. Close Firefox first for everything to go.", paths: [path.join(L, "Mozilla", "Firefox", "Profiles", "*", "cache2")] },
      { id: "vivaldi", group: "Browsers", name: "Vivaldi's cache", why: "The same, for Vivaldi.", paths: browser(path.join(L, "Vivaldi")) },
      { id: "slack", group: "Apps", name: "Slack's and Teams' caches", why: "Pictures and pages Slack and the new Teams keep to load faster. Your messages stay (they're online). Close them first for everything to go.", paths: ["Cache", "Code Cache", "GPUCache"].map((c) => path.join(R, "Slack", c)).concat([path.join(L, "Packages", "MSTeams_8wekyb3d8bbwe", "LocalCache", "Microsoft", "MSTeams", "EBWebView", "Default", "Cache")]) },
      { id: "vscode", group: "Apps", name: "VS Code's caches", why: "What Visual Studio Code keeps to start faster. Your settings, extensions and open files stay. Close VS Code first.", paths: ["Cache", "CachedData", "Code Cache", "GPUCache"].map((c) => path.join(R, "Code", c)) },
      { id: "devcache", group: "Apps", name: "Developer download caches", why: "Packages npm, pip and Yarn downloaded once and keep in case they're needed again; downloaded again when needed.", paths: [path.join(L, "npm-cache", "_cacache"), path.join(L, "pip", "cache"), path.join(L, "Yarn", "Cache")] },
      { id: "steamshaders", group: "Games", name: "Steam shader caches", why: "Shaders Steam keeps for each game; rebuilt as you play (the first start of a game can be slower, and Steam may download some again).", paths: steamLibs().map((l) => path.join(l, "steamapps", "shadercache")) },
      { id: "steamweb", group: "Games", name: "Steam's web cache", why: "Store and community pages Steam keeps to load faster. Close Steam first for everything to go.", paths: [path.join(L, "Steam", "htmlcache")] },
      { id: "epicweb", group: "Games", name: "Epic Games Launcher's web cache", why: "Store pages the Epic Games Launcher keeps. Close the launcher first.", paths: [path.join(L, "EpicGamesLauncher", "Saved", "webcache"), path.join(L, "EpicGamesLauncher", "Saved", "webcache_4147"), path.join(L, "EpicGamesLauncher", "Saved", "webcache_4430")] },
      { id: "nvinstall", group: "Graphics", name: "NVIDIA driver installer leftovers", why: "Driver packages NVIDIA's app downloaded and already installed.", paths: [path.join(PD, "NVIDIA Corporation", "Downloader")], admin: true, age: 24 },
      { id: "cbslogs", group: "Windows", name: "Windows' old setup logs", why: "Logs Windows wrote while installing updates. Only ones untouched for a day.", paths: [path.join(W, "Logs", "CBS")], age: 24, admin: true },
      { id: "discord", group: "Apps", name: "Discord's cache", why: "Pictures and videos Discord keeps from chats. Close Discord first for everything to go.", paths: ["Cache", "Code Cache", "GPUCache"].map((c) => path.join(R, "discord", c)) },
      { id: "steamlogs", group: "Games", name: "Steam's download leftovers", why: "Pieces of updates Steam already finished.", paths: steamLibs().map((l) => path.join(l, "steamapps", "temp")) },
    ];
  }
  const C = E("XDG_CACHE_HOME") || path.join(HOME, ".cache"), D = E("XDG_DATA_HOME") || path.join(HOME, ".local", "share");
  return [
    { id: "thumbs", group: "System", name: "Thumbnail cache", why: "Small pictures of your files, rebuilt by itself.", paths: [path.join(C, "thumbnails")] },
    { id: "cache", group: "Apps", name: "App caches", why: "What programs keep to start or load faster (~/.cache), browsers' caches included. Programs rebuild it. Close your browser first for everything to go.", paths: [C], age: 24, keep: [path.join(C, "thumbnails")] },
    { id: "steamlogs", group: "Games", name: "Steam's download leftovers", why: "Pieces of updates Steam already finished.", paths: steamLibs().map((l) => path.join(l, "steamapps", "temp")) },
    { id: "steamshaders", group: "Games", name: "Steam shader caches", why: "Shaders Steam keeps for each game; rebuilt as you play (the first start of a game can be slower, and Steam may download some again).", paths: steamLibs().map((l) => path.join(l, "steamapps", "shadercache")) },
    { id: "devcache", group: "Apps", name: "Developer download caches", why: "Packages npm keeps in case they're needed again (pip's and Yarn's are under App caches); downloaded again when needed.", paths: [path.join(HOME, ".npm", "_cacache")] },
  ];
}
// "a\\*\\b" -> every matching folder
function expand(p) {
  const parts = p.split(/[\\/]/); let out = [parts[0] === "" ? path.sep : parts[0] + (WIN ? "\\" : "")];
  for (const seg of parts.slice(1)) {
    if (!seg) continue;
    const next = [];
    for (const base of out) {
      if (seg === "*") { try { for (const e of fs.readdirSync(base, { withFileTypes: true })) if (e.isDirectory() && !e.isSymbolicLink()) next.push(path.join(base, e.name)); } catch {} }
      else next.push(path.join(base, seg));
    }
    out = next;
  }
  return out.filter((x) => fs.existsSync(x));
}
// what one place holds (only what would be removed)
async function measure(pl) {
  let s = 0, c = 0, denied = false;
  const cut = pl.age ? Date.now() - pl.age * 3600000 : Infinity;
  for (const base of pl.paths.flatMap(expand)) {
    if (pl.file) { try { const st = fs.statSync(base); if (st.mtimeMs < cut) { s += st.size; c++; } } catch (e) { if (e.code === "EPERM" || e.code === "EACCES") denied = true; } continue; }
    let list; try { list = fs.readdirSync(base, { withFileTypes: true }); } catch (e) { if (e.code === "EPERM" || e.code === "EACCES") denied = true; continue; }
    for (const ent of list) {
      const p = path.join(base, ent.name);
      if (pl.match && !pl.match.test(ent.name)) continue;
      if (pl.keep && pl.keep.includes(p)) continue;
      if (pl.age) { try { if ((await fs.promises.lstat(p)).mtimeMs >= cut) continue; } catch { continue; } }
      const r = await sizeOf(p); s += r.s; c += r.c;
    }
  }
  return { s, c, denied };
}
async function junkList() {
  const out = [];
  for (const pl of junkPlaces()) {
    if (!pl.recycle && !pl.paths.flatMap(expand).length) continue;           // not on this computer
    const m = await measure(pl);
    out.push({ id: pl.id, group: pl.group, name: pl.name, why: pl.why, size: m.s, count: m.c, admin: !!(pl.admin && m.denied), note: m.denied ? "Some of it needs the app to run as administrator." : "" });
  }
  return out;
}
async function rmIn(p, cut, tally) {
  let st; try { st = await fs.promises.lstat(p); } catch { return; }
  if (st.isSymbolicLink()) { try { await fs.promises.unlink(p); } catch { tally.failed++; } return; }
  if (st.isDirectory()) {
    let list = []; try { list = await fs.promises.readdir(p); } catch { tally.failed++; return; }
    for (const n of list) await rmIn(path.join(p, n), cut, tally);
    try { await fs.promises.rmdir(p); } catch {}          // still holds files in use, or newer ones: kept
    return;
  }
  if (st.mtimeMs >= cut) return;
  try { await fs.promises.unlink(p); tally.freed += st.size; tally.removed++; } catch { tally.failed++; }
}
/* Every file one junk place would remove (path, size, last change), so each can be looked at and unticked; at most
   `max` (the biggest first when there are more). The Recycle Bin is emptied as a whole (Windows keeps its files under
   coded names), so it has no list. */
async function junkFiles(id, max) {
  const pl = junkPlaces().find((x) => x.id === id); if (!pl || pl.recycle) return { files: [], more: 0 };
  max = Math.max(100, Math.min(Number(max) || 200000, 500000));
  const cut = pl.age ? Date.now() - pl.age * 3600000 : Infinity, out = [];
  async function walk(p) {
    let st; try { st = await fs.promises.lstat(p); } catch { return; }
    if (st.isSymbolicLink()) return;
    if (st.isDirectory()) { let list = []; try { list = await fs.promises.readdir(p); } catch { return; } for (const n of list) await walk(path.join(p, n)); return; }
    if (st.mtimeMs >= cut) return;
    out.push({ p, s: st.size, m: st.mtimeMs });
  }
  for (const base of pl.paths.flatMap(expand)) {
    if (pl.file) { await walk(base); continue; }
    let list = []; try { list = await fs.promises.readdir(base); } catch { continue; }
    for (const n of list) { const q = path.join(base, n); if (pl.match && !pl.match.test(n)) continue; if (pl.keep && pl.keep.includes(q)) continue; await walk(q); }
  }
  out.sort((a, b) => b.s - a.s);
  return { files: out.slice(0, max), more: Math.max(0, out.length - max) };
}
/* Only the files ticked in a place's list: each must really belong to that place (inside one of its folders, not a kept one). */
// trash: when given (the app's "to the Recycle Bin"), each file goes through it instead of being removed for good
async function junkCleanFiles(id, files, trash) {
  const tally = { freed: 0, removed: 0, failed: 0 };
  const pl = junkPlaces().find((x) => x.id === id); if (!pl || pl.recycle) return tally;
  const bases = pl.paths.flatMap(expand).map((b) => path.resolve(b).toLowerCase());
  const cut = pl.age ? Date.now() - pl.age * 3600000 : Infinity;
  for (const f of files || []) {
    const r = path.resolve(String(f)), lr = r.toLowerCase();
    if (!bases.some((b) => lr === b || lr.startsWith(b + path.sep))) { tally.failed++; continue; }
    if (pl.keep && pl.keep.some((k) => lr === path.resolve(k).toLowerCase() || lr.startsWith(path.resolve(k).toLowerCase() + path.sep))) continue;
    let st; try { st = await fs.promises.lstat(r); } catch { continue; }
    if (!st.isFile() || st.mtimeMs >= cut) continue;
    try { if (trash) await trash(r); else await fs.promises.unlink(r); tally.freed += st.size; tally.removed++; } catch { tally.failed++; }
  }
  return tally;
}
async function junkClean(ids) {
  const tally = { freed: 0, removed: 0, failed: 0 };
  for (const pl of junkPlaces()) {
    if (!ids.includes(pl.id)) continue;
    const cut = pl.age ? Date.now() - pl.age * 3600000 : Infinity;
    for (const base of pl.paths.flatMap(expand)) {
      if (pl.file) { await rmIn(base, cut, tally); continue; }
      let list = []; try { list = await fs.promises.readdir(base); } catch { tally.failed++; continue; }
      for (const n of list) { const p = path.join(base, n); if (pl.match && !pl.match.test(n)) continue; if (pl.keep && pl.keep.includes(p)) continue; await rmIn(p, cut, tally); }
    }
  }
  return tally;
}

/* ------------------------------------------------------------------ Steam */
function steamRoot() {
  const c = WIN ? [path.join(E("ProgramFiles(x86)") || "C:\\Program Files (x86)", "Steam"), path.join(E("ProgramFiles") || "C:\\Program Files", "Steam")]
    : [path.join(HOME, ".local", "share", "Steam"), path.join(HOME, ".steam", "steam"), path.join(HOME, ".var", "app", "com.valvesoftware.Steam", ".local", "share", "Steam")];
  return c.find((p) => fs.existsSync(path.join(p, "steamapps"))) || "";
}
function steamLibs() {
  const root = steamRoot(); if (!root) return [];
  const libs = new Set([root]);
  try { const v = fs.readFileSync(path.join(root, "steamapps", "libraryfolders.vdf"), "utf8"); for (const m of v.matchAll(/"path"\s+"([^"]+)"/g)) libs.add(m[1].replace(/\\\\/g, "\\")); } catch {}
  return [...libs].filter((l) => fs.existsSync(path.join(l, "steamapps")));
}
async function steamInstalled() {
  const ids = new Set(), dirs = new Set();
  for (const lib of steamLibs()) {
    let list = []; try { list = await fs.promises.readdir(path.join(lib, "steamapps")); } catch {}
    for (const n of list) {
      const m = /^appmanifest_(\d+)\.acf$/.exec(n); if (!m) continue;
      ids.add(m[1]);
      try { const t = await fs.promises.readFile(path.join(lib, "steamapps", n), "utf8"); const d = /"installdir"\s+"([^"]+)"/.exec(t); if (d) dirs.add(d[1].toLowerCase()); } catch {}
    }
  }
  return { ids, dirs };
}

/* ------------------------------------------------------------------ orphans */
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
// folders that belong to Windows, drivers or many programs at once: never offered
const KEEP = new Set(["microsoft", "windows", "packages", "temp", "comms", "connecteddevicesplatform", "d3dscache", "nvidia", "nvidiacorporation", "crashdumps", "programs",
  "packagecache", "commonfiles", "windowsapps", "referenceassemblies", "internetexplorer", "modifiablewindowsapps", "intel", "amd", "ati", "usoshared", "usoprivate",
  "softwaredistribution", "applicationdata", "desktop", "documents", "startmenu", "templates", "ssh", "regidcommicrosoft", "regid19910802commicrosoft", "windowsdefender",
  "windowsdefenderadvancedthreatprotection", "windowspowershell", "windowsmail", "windowsmediaplayer", "windowsnt", "windowsphotoviewer", "windowssidebar", "msbuild",
  "dotnet", "microsoftnet", "microsoftupdatehealthtools", "uninstallinformation", "msecache", "google", "mozilla", "adobe", "java", "oracle", "realtek", "dell", "hp",
  "lenovo", "asus", "msi", "gigabyte", "logitech", "razer", "corsair", "steelseries", "steam", "valve", "epicgames", "ubisoft", "ea", "electronicarts", "origin",
  "gog", "goggalaxy", "battlenet", "blizzardentertainment", "riotgames", "nodejs", "npm", "npmcache", "python", "pip", "git", "github", "githubdesktop", "vlc",
  "7zip", "winrar", "obsstudio", "discord", "brave", "bravesoftware", "zoom", "spotify", "elevateddiagnostics", "diagnostics", "pcharoot", "wsl", "docker",
  "virtualstore", "history", "inetcache", "fonts", "squirreltemp", "electron", "crashpad", "cef", "certificates", "identities", "publishers", "sysinternals",
  "agoldenhub", "flipfuse", "eagames", "eadesktop", "eaapp", "rockstargames", "xboxgames", "amazongames", "amazongameslibrary", "itchio", "playnite",
  "heroicgameslauncher", "ubisoftgamelauncher", "bethesdanetlauncher", "gogcom"]);
function installedPrograms() {
  if (!WIN) return Promise.resolve([]);
  const keys = ["HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall", "HKLM\\SOFTWARE\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall", "HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall"];
  return Promise.all(keys.map((k) => new Promise((res) => execFile("reg.exe", ["query", k, "/s"], { windowsHide: true, maxBuffer: 1 << 26, timeout: 60000 }, (err, out) => res(err ? "" : String(out))))))
    .then((outs) => {
      const progs = []; let cur = null;
      for (const line of outs.join("\n").split(/\r?\n/)) {
        if (/^HKEY_/.test(line)) { cur = { key: line.split("\\").pop() }; progs.push(cur); continue; }
        const m = /^\s+(DisplayName|Publisher|InstallLocation|DisplayIcon|UninstallString)\s+REG_\w+\s+(.*)$/.exec(line);
        if (m && cur) cur[m[1]] = m[2].trim();
      }
      return progs.filter((p) => p.DisplayName);
    });
}
async function startMenuNames() {
  const out = new Set();
  const dirs = WIN ? [path.join(E("ProgramData") || "C:\\ProgramData", "Microsoft", "Windows", "Start Menu", "Programs"), path.join(E("APPDATA"), "Microsoft", "Windows", "Start Menu", "Programs")] : ["/usr/share/applications", path.join(HOME, ".local", "share", "applications")];
  await (async function walk(d, depth) { let l = []; try { l = await fs.promises.readdir(d, { withFileTypes: true }); } catch { return; } for (const e of l) { out.add(norm(e.name.replace(/\.(lnk|url|desktop)$/i, ""))); if (e.isDirectory() && depth < 2) await walk(path.join(d, e.name), depth + 1); } })(dirs[0], 0);
  await (async function walk(d, depth) { let l = []; try { l = await fs.promises.readdir(d, { withFileTypes: true }); } catch { return; } for (const e of l) { out.add(norm(e.name.replace(/\.(lnk|url|desktop)$/i, ""))); if (e.isDirectory() && depth < 2) await walk(path.join(d, e.name), depth + 1); } })(dirs[1], 0);
  return out;
}
/* What is in use right now: the programs running (Windows' own list) and the programs of every service, so a folder
   one of them runs from is never offered, however old its files look. One PowerShell call, the registry for services. */
function inUsePaths() {
  if (!WIN) return Promise.resolve([]);
  const ps = new Promise((res) => execFile("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", "Get-CimInstance Win32_Process | ForEach-Object { $_.ExecutablePath }"],
    { windowsHide: true, maxBuffer: 1 << 24, timeout: 60000 }, (err, out) => res(String(out || "").split(/\r?\n/))));
  const svc = new Promise((res) => execFile("reg.exe", ["query", "HKLM\\SYSTEM\\CurrentControlSet\\Services", "/s", "/v", "ImagePath"], { windowsHide: true, maxBuffer: 1 << 26, timeout: 60000 },
    (err, out) => res(String(out || "").split(/\r?\n/).map((l) => (/ImagePath\s+REG_\w+\s+(.*)$/.exec(l) || [])[1] || "").map((v) => { v = v.trim(); const q = /^"([^"]+)"/.exec(v); return q ? q[1] : v.split(/\s+-|\s+\//)[0]; }).map((v) => v.replace(/^\\\?\?\\/, "").replace(/%([^%]+)%/g, (m, k) => E(k) || m)))));
  return Promise.all([ps, svc]).then(([a, b]) => [...a, ...b].map((p) => p.trim()).filter((p) => /^[a-z]:\\/i.test(p)));
}
/* Where game launchers other than Steam installed their games (Epic, GOG, Ubisoft, EA, Xbox): a folder holding one of
   them is a game library, never a leftover. */
function gameLibPaths() {
  if (!WIN) return Promise.resolve([]);
  const out = [], reg = (key, value) => new Promise((res) => execFile("reg.exe", ["query", key, "/s", "/v", value], { windowsHide: true, maxBuffer: 1 << 24, timeout: 30000 },
    (err, o) => res(String(o || "").split(/\r?\n/).map((l) => (new RegExp("\\s" + value.replace(/ /g, "\\s") + "\\s+REG_\\w+\\s+(.*)$", "i").exec(l) || [])[1] || "").map((v) => v.trim().replace(/"/g, "")).filter(Boolean))));
  try {
    const man = path.join(E("ProgramData") || "C:\\ProgramData", "Epic", "EpicGamesLauncher", "Data", "Manifests");
    for (const n of fs.readdirSync(man)) if (/\.item$/i.test(n)) { try { const j = JSON.parse(fs.readFileSync(path.join(man, n), "utf8")); if (j.InstallLocation) out.push(j.InstallLocation); } catch {} }
  } catch {}
  for (let c = 67; c <= 90; c++) { const root = String.fromCharCode(c) + ":\\"; try { if (fs.existsSync(path.join(root, ".GamingRoot"))) out.push(path.join(root, "XboxGames")); } catch {} }
  return Promise.all([reg("HKLM\\SOFTWARE\\WOW6432Node\\GOG.com\\Games", "path"), reg("HKLM\\SOFTWARE\\WOW6432Node\\Ubisoft\\Launcher\\Installs", "InstallDir"),
    reg("HKLM\\SOFTWARE\\WOW6432Node\\Electronic Arts", "Install Dir"), reg("HKLM\\SOFTWARE\\WOW6432Node\\EA Games", "Install Dir")])
    .then((l) => [...out, ...l.flat()].map((p) => p.replace(/\//g, "\\")).filter((p) => /^[a-z]:\\/i.test(p)));          // Ubisoft writes D:/Games/…
}
/* When was anything in this folder last written? The folder's own date only changes when something is added or removed
   right inside it, so a program's data folder can look years old while its files change every day. A quick look inside
   (three levels, at most 800 entries) finds the newest date. */
async function newestIn(p) {
  let best = 0, left = 800;
  await (async function walk(d, depth) {
    let l = []; try { l = await fs.promises.readdir(d, { withFileTypes: true }); } catch { return; }
    // the dates of this folder's entries are asked for all at once (same entries, same order and limit as one by one)
    const sts = l.slice(0, Math.max(0, left)).map((e) => (e.isSymbolicLink() ? null : fs.promises.stat(path.join(d, e.name)).catch(() => null)));
    for (const [i, e] of l.entries()) { if (left-- <= 0) return; if (e.isSymbolicLink()) continue;
      const f = path.join(d, e.name), st = await sts[i]; if (!st) continue;
      if (st.mtimeMs > best) best = st.mtimeMs;
      if (e.isDirectory() && depth < 3) await walk(f, depth + 1); }
  })(p, 1);
  try { const st = await fs.promises.stat(p); if (st.mtimeMs > best) best = st.mtimeMs; } catch {}
  return best;
}
// a moment for the window (and the other jobs) between folders, so a long look never holds the app up
const breathe = () => new Promise((res) => setImmediate(res));
/* Apps from the Microsoft Store (and other "packaged" apps) aren't in Windows' list of installed programs, so their data
   folders looked like nobody's. Windows keeps their names in the registry: read there, no PowerShell. */
function packagedNames() {
  if (!WIN) return Promise.resolve([]);
  const k = "HKCU\\Software\\Classes\\Local Settings\\Software\\Microsoft\\Windows\\CurrentVersion\\AppModel\\Repository\\Packages";
  return new Promise((res) => execFile("reg.exe", ["query", k], { windowsHide: true, maxBuffer: 1 << 24, timeout: 30000 }, (err, out) => {
    const names = new Set();
    for (const line of String(err ? "" : out).split(/\r?\n/)) { const full = line.trim().split("\\").pop() || "", fam = full.split("_")[0]; if (!fam) continue;
      names.add(norm(fam)); for (const part of fam.split(".")) { const n = norm(part); if (n.length >= 4) names.add(n); } }
    res([...names]);
  }));
}
async function orphans(o) {
  o = o || {};
  const out = [], recent = Date.now() - (o.recentDays == null ? 30 : o.recentDays) * 86400000;
  // progress for the page: which part, how many folders looked at so far of how many, how many leftovers found
  let done = 0, total = 0, lastSay = 0; const say = (step, force) => { if (!o.say) return; const now = Date.now(); if (!force && now - lastSay < 250) return; lastSay = now; try { o.say({ step, done, total, found: out.length }); } catch {} };
  const add = async (kind, p, why) => {
    let st; try { st = await fs.promises.stat(p); } catch { return; }
    const r = await sizeOf(p, o.stop);
    if (r.s < (o.minBytes == null ? 1048576 : o.minBytes)) return;         // tiny leftovers aren't worth a look
    out.push({ id: kind + ":" + p, kind, path: p, name: path.basename(p), size: r.s, files: r.c, m: st.mtimeMs, why });
  };
  // Steam: game folders, shader caches and Proton data of games that aren't installed any more
  say("Steam", true);
  const inst = await steamInstalled(), using = (await inUsePaths()).map((p) => p.toLowerCase());
  const inUse = (folder) => { const low = folder.toLowerCase() + path.sep; return using.some((u) => u.startsWith(low)); };
  for (const lib of steamLibs()) {
    const sa = path.join(lib, "steamapps");
    for (const [sub, test, why] of [["common", (n) => !inst.dirs.has(n.toLowerCase()), "A game folder no installed Steam game uses (the game was uninstalled or moved)."],
      ["shadercache", (n) => /^\d+$/.test(n) && !inst.ids.has(n), "Shaders of a Steam game that isn't installed any more."],
      ["compatdata", (n) => /^\d+$/.test(n) && n !== "0" && !inst.ids.has(n), "Proton data (saves may be inside!) of a Steam game that isn't installed any more."],
      ["downloading", (n) => /^\d+$/.test(n) && !inst.ids.has(n), "An unfinished download of a Steam game that isn't installed."],
      ["workshop/content", (n) => /^\d+$/.test(n) && !inst.ids.has(n), "Workshop items of a Steam game that isn't installed any more."]]) {
      let list = []; try { list = await fs.promises.readdir(path.join(sa, sub), { withFileTypes: true }); } catch {}
      total += list.length;
      for (const e of list) { done++; say("Steam"); if (o.stop && o.stop()) return out; if (!e.isDirectory() || !test(e.name)) continue;
        const gp = path.join(sa, sub, e.name);
        // a game folder Steam has no record of but whose files changed lately is in use (a game being installed, moved or
        // run from there by another launcher): not offered unless "recent ones too" is asked for
        if (sub === "common" && !o.recentToo && await newestIn(gp) > recent) continue;
        if (inUse(gp)) continue;                                                // a program runs from it right now
        await add("steam", gp, why); }
    }
  }
  if (WIN) {
    // folders in AppData, ProgramData and Program Files that no installed program or Start menu entry matches
    say("Programs", true);
    const progs = await installedPrograms(), names = await startMenuNames(), packaged = await packagedNames();
    // what runs right now and where other launchers keep their games count as "known": a folder that holds any of them is kept
    const known = new Set(); const knownPaths = [...using, ...(await gameLibPaths()).map((p) => p.toLowerCase())];
    for (const p of progs) {
      for (const v of [p.DisplayName, p.Publisher, p.key]) { const n = norm(v); if (n.length >= 3) known.add(n); }
      for (const v of [p.InstallLocation, (p.DisplayIcon || "").replace(/,\d+$/, "").replace(/"/g, ""), (/"([^"]+)"/.exec(p.UninstallString || "") || [])[1]]) if (v) knownPaths.push(v.toLowerCase());
      // each word of the name too ("Riot Vanguard" -> "vanguard")
      for (const w of String(p.DisplayName).split(/[\s\-_.()]+/)) { const n = norm(w); if (n.length >= 5) known.add(n); }
    }
    for (const n of names) if (n.length >= 3) known.add(n);
    for (const n of packaged) if (n.length >= 4) known.add(n);
    const matches = (folder, full) => {
      const n = norm(folder); if (n.length < 2 || KEEP.has(n) || /^(microsoft|windows|nvidia|intel|amd|\{)/.test(folder.toLowerCase())) return true;
      const low = full.toLowerCase() + path.sep;
      if (knownPaths.some((k) => k.startsWith(low) || k === full.toLowerCase())) return true;
      for (const k of known) if (k.includes(n) || (n.length >= 5 && n.includes(k) && k.length >= 5)) return true;
      return false;
    };
    const L = E("LOCALAPPDATA"), R = E("APPDATA"), PD = E("ProgramData") || "C:\\ProgramData", PF = E("ProgramFiles") || "C:\\Program Files", PF86 = E("ProgramFiles(x86)") || "C:\\Program Files (x86)";
    const places = [[R, "AppData\\Roaming"], [L, "AppData\\Local"], [path.join(L, "Programs"), "AppData\\Local\\Programs"], [PD, "ProgramData"], [PF, "Program Files"], [PF86, "Program Files (x86)"]];
    const lists = await Promise.all(places.map(([base]) => fs.promises.readdir(base, { withFileTypes: true }).catch(() => [])));
    total += lists.reduce((a, l) => a + l.length, 0);
    for (const [i, [base, where]] of places.entries()) {
      const list = lists[i];
      for (const e of list) {
        done++; say(where); if (done % 20 === 0) await breathe();
        if (o.stop && o.stop()) return out;
        if (!e.isDirectory() || e.isSymbolicLink() || e.name.startsWith(".")) continue;
        const p = path.join(base, e.name);
        if (matches(e.name, p)) continue;
        let st; try { st = await fs.promises.stat(p); } catch { continue; }
        if (!o.recentToo && (st.mtimeMs > recent || await newestIn(p) > recent)) continue;              // used lately (the folder or anything inside it): most likely still needed
        await add("program", p, "In " + where + ", but no installed program or Start menu entry has this name. Often left by a program that was uninstalled. Look inside before removing it: it may hold settings or saves you still want.");
      }
    }
  } else {
    // Flatpak apps' data (~/.var/app) of apps that aren't installed any more
    const ids = await new Promise((res) => execFile("flatpak", ["list", "--app", "--columns=application"], { timeout: 20000 }, (err, out) => res(err ? null : new Set(String(out).split(/\s+/).filter(Boolean)))));
    if (ids) { const base = path.join(HOME, ".var", "app"); let list = []; try { list = await fs.promises.readdir(base, { withFileTypes: true }); } catch {} for (const e of list) if (e.isDirectory() && !ids.has(e.name)) await add("flatpak", path.join(base, e.name), "Data of a Flatpak app that isn't installed any more."); }
  }
  out.sort((a, b) => b.size - a.size);
  say("Done", true);
  return out;
}

/* ------------------------------------------------------------------ old downloads */
async function oldDownloads(days, dir) {
  const d = dir || path.join(HOME, "Downloads"), cut = Date.now() - (days || 30) * 86400000, out = [];
  let list = []; try { list = fs.readdirSync(d, { withFileTypes: true }); } catch { return out; }
  for (const e of list) {
    if (!e.isFile() || !/\.(exe|msi|msix|zip|7z|rar|iso|img|dmg|apk|appimage|deb|rpm|tar|gz|xz)$/i.test(e.name)) continue;
    const p = path.join(d, e.name); let st; try { st = fs.statSync(p); } catch { continue; }
    if (st.mtimeMs < cut) out.push({ p, s: st.size, m: st.mtimeMs });
  }
  return out.sort((a, b) => b.s - a.s);
}

module.exports = { junkFiles, junkCleanFiles, junkList, junkClean, orphans, oldDownloads, steamLibs };
