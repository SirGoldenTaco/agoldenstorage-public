// Never removed by Storage, however the path is written (owner 12-17 sweep): a whole drive, the system's own folders, the
// Users folder, your own folder and its main folders. Anything inside them (a file in Downloads, Windows\Temp's contents) can go.
const path = require("path"), os = require("os");
function keepAlways(p0, home = os.homedir()) {
  const W = process.platform === "win32", P = W ? path.win32 : path.posix;
  let p = String(p0 || ""); if (!p || !P.isAbsolute(p)) return true;
  p = P.normalize(p).replace(/[\\/]+$/, ""); if (!p || P.parse(p + P.sep).root === p + P.sep || P.parse(p).root === p) return true;
  const h = P.normalize(home).replace(/[\\/]+$/, ""), same = (a, b) => (W ? a.toLowerCase() === b.toLowerCase() : a === b);
  if (same(p, h) || (W ? h.toLowerCase() : h).startsWith((W ? p.toLowerCase() : p) + P.sep)) return true;      // your folder, or above it
  const homeKeep = ["Desktop", "Documents", "Downloads", "Pictures", "Music", "Videos", "AppData", "AppData\\Local", "AppData\\Roaming", "AppData\\LocalLow", "OneDrive", ".config", ".local", ".local/share", ".cache"];
  if (homeKeep.some((k) => same(p, P.join(h, k)))) return true;
  if (W) {
    const sys = process.env.SystemRoot || "C:\\Windows", drive = P.parse(p).root;
    const keep = [sys, P.join(sys, "System32"), P.join(sys, "SysWOW64"), P.join(sys, "WinSxS"), P.join(drive, "Program Files"), P.join(drive, "Program Files (x86)"), P.join(drive, "ProgramData"), P.join(drive, "Users"), P.join(drive, "Users", "Public"), P.join(drive, "Users", "Default")];
    if (keep.some((k) => same(p, k))) return true;
    if (/^[a-z]:\\windows\\(system32|syswow64|winsxs)(\\|$)/i.test(p)) return true;      // the system itself, all of it
  } else if (/^\/(bin|boot|dev|etc|lib|lib32|lib64|opt|proc|root|run|sbin|srv|sys|usr|var|home|mnt|media)$/.test(p) || /^\/(bin|boot|dev|etc|lib|lib64|proc|sbin|sys|usr)\//.test(p)) return true;
  return false;
}
module.exports = keepAlways;
