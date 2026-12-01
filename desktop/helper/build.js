/* Builds aGoldenStorage's reader (native/agsread.exe) from its source, helper/AgsRead.cs, with the C# compiler that comes
 * with Windows (.NET Framework 4). Run by the app's own build, from the desktop folder: node helper/build.js
 * (Windows' paths are passed as they are: the old compiler misreads a "/" inside a file path as the start of an option.) */
const path = require("path"), fs = require("fs");
if (process.platform !== "win32") { console.log("reader: Windows only (skipped)"); process.exit(0); }
const root = path.join(__dirname, ".."), csc = path.join(process.env.WINDIR || "C:\\Windows", "Microsoft.NET", "Framework64", "v4.0.30319", "csc.exe");
fs.mkdirSync(path.join(root, "native"), { recursive: true });
require("child_process").execFileSync(csc, ["/nologo", "/optimize", "/target:exe", "/platform:x64", "/out:" + path.join(root, "native", "agsread.exe"),
  path.join(__dirname, "AgsRead.cs")], { stdio: "inherit" });
if (!fs.existsSync(path.join(root, "native", "agsread.exe"))) { console.error("reader: agsread.exe wasn't made"); process.exit(1); }
console.log("reader built from helper/AgsRead.cs");
