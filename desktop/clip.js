/* Shared file: kept the same in every app that uses it (one source, copied out to each).
 * The clipboard, the same way on every Electron version. Electron 44 rebuilt it: readImage / writeImage /
 * readHTML / writeHTML are gone (read() and write() with a picture or HTML type instead), and read, write and
 * readText answer later (a Promise). These give one answer either way; always `await` them.
 *   const clipboard = require("./clip");   await clipboard.writeImage(img);   const t = await clipboard.readText();  */
const electron = require("electron"), { clipboard: C, nativeImage } = electron;
const Item = () => electron.ClipboardItem || globalThis.ClipboardItem;
async function readAs(re) {                 // the first item of a type matching re, as a Buffer (null if none)
  try {
    for (const it of (await C.read()) || []) {
      const t = (it.types || []).find((x) => re.test(x));
      if (t) return Buffer.from(await (await it.getType(t)).arrayBuffer());
    }
  } catch (e) { }
  return null;
}
exports.writeText = async (text) => { await C.writeText(String(text == null ? "" : text)); };
exports.readText = async () => { try { return String((await C.readText()) || ""); } catch (e) { return ""; } };
exports.writeImage = async (img) => {
  if (!img || (img.isEmpty && img.isEmpty())) return;
  if (typeof C.writeImage === "function") return C.writeImage(img);
  const I = Item(); await C.write([new I({ "image/png": new Blob([img.toPNG()], { type: "image/png" }) })]);
};
exports.readImage = async () => {
  if (typeof C.readImage === "function") return C.readImage();
  const b = await readAs(/^image\//i);
  return b ? nativeImage.createFromBuffer(b) : nativeImage.createEmpty();
};
exports.writeHTML = async (html) => {
  if (typeof C.writeHTML === "function") return C.writeHTML(String(html));
  const I = Item(); await C.write([new I({ "text/html": new Blob([String(html)], { type: "text/html" }) })]);
};
exports.readHTML = async () => {
  if (typeof C.readHTML === "function") return C.readHTML();
  const b = await readAs(/^text\/html/i); return b ? b.toString("utf8") : "";
};
exports.clear = async () => { try { await C.clear(); } catch (e) { } };
