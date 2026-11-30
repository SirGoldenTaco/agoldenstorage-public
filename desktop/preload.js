const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("native", {
  version: () => ipcRenderer.invoke("app-version"),
  checkUpdate: () => ipcRenderer.invoke("update-check"),
  installUpdate: () => ipcRenderer.invoke("update-install"),
  onUpdateProgress: (cb) => ipcRenderer.on("update-progress", (_e, pct) => cb(pct)),
  // everything aGoldenStorage does: st("scan", {path}), st("junk"), st("remove", {paths})…
  st: (name, args) => ipcRenderer.invoke("st", name, args),
  onProgress: (cb) => { const f = (_e, kind, p) => cb(kind, p); ipcRenderer.on("st-progress", f); return () => ipcRenderer.removeListener("st-progress", f); },
});
contextBridge.exposeInMainWorld("trayOpt", (v) => ipcRenderer.invoke("tray-opt", v));
