/* aGoldenStorage: the Split tab's calls (the work itself is in splitcore.js).
 *   spDrives      the drives and folders parts can go to: free room, and whether they are FAT32 (files of 4 GB at most)
 *   spPick…       Windows' own file and folder pickers
 *   spMeasure     what was picked: its size (a folder: the size of everything in it, as one stream)
 *   spPlan        which part would go where, or why it can't be done
 *   spStart       split (progress as st-progress "split"; st("stop", { kind: "split" }) stops it and removes what it wrote)
 *   spSets        the split files known: the places remembered, plus (again: true) a look on every drive
 *   spCheck / spJoin / spDeleteParts / spHide / spOpen   for one of them
 * Remembered in the settings folder (split.json, this device only): the folders where parts were written or found, the
 * folders you added, the split files you hid, and where each part was last seen. The file written beside the parts
 * (agsplit.json) holds names, sizes and checksums only. */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), { execFile } = require("child_process");
const C = require("./splitcore");
const tx = (s) => { try { return require("./i18n-main").t(s); } catch { return s; } };      // Windows' own dialogs in the app's language
const WIN = process.platform === "win32";

module.exports = (app, shell, dialog, getWin, job) => {
  const file = () => path.join(app.getPath("userData"), "split.json");
  let mem = null;
  const load = () => { if (mem) return mem; try { mem = JSON.parse(fs.readFileSync(file(), "utf8")); } catch { mem = {}; } mem.folders = Array.isArray(mem.folders) ? mem.folders : []; mem.hidden = Array.isArray(mem.hidden) ? mem.hidden : []; mem.places = Array.isArray(mem.places) ? mem.places : []; mem.was = mem.was && typeof mem.was === "object" ? mem.was : {}; return mem; };
  const save = () => { try { fs.writeFileSync(file(), JSON.stringify(mem)); } catch { } };
  const remember = (dirs) => { const m = load(); let ch = false; for (const d of dirs) if (!m.folders.includes(d)) { m.folders.push(d); ch = true; } if (ch) save(); };

  function drives() {
    return new Promise((res) => {
      if (WIN) {
        // the app's own reader tells each drive's label, room and file system (FAT32 can't hold a 4 GB file). Without it
        // (not built yet), Node's own reading of each drive letter: the room only, the file system stays unknown.
        require("./reader").drives().then((list) => {
          if (list) { res(list.filter((d) => d.kind !== "cd")); return; }
          const out = [];
          for (let c = 65; c <= 90; c++) { const p = String.fromCharCode(c) + ":\\"; try { const f = fs.statfsSync(p); if (f.blocks > 0) out.push({ path: p, label: "", total: f.blocks * f.bsize, free: f.bavail * f.bsize, kind: "disk", fs: "", fat: false }); } catch { } }
          res(out);
        });
      } else {
        execFile("df", ["-B1", "--output=target,size,avail,fstype"], { timeout: 20000 }, (_err, out) => {
          const seen = new Set();
          const list = String(out || "").split("\n").slice(1).map((l) => l.trim().split(/\s+/))
            .filter((a) => a.length >= 4 && /^(ext\d|btrfs|xfs|zfs|ntfs|ntfs3|fuseblk|vfat|exfat|f2fs)$/.test(a[3]) && !/^\/(boot|snap|opt)\b/.test(a[0]) && !seen.has(a[0]) && seen.add(a[0]))
            .map((a) => ({ path: a[0], label: a[0] === "/" ? "System" : path.basename(a[0]), total: +a[1], free: +a[2], kind: "disk", fs: a[3], fat: a[3] === "vfat" }));
          res(list);
        });
      }
    });
  }
  /* a folder you added: the room of the drive it is on */
  function place(p, ds) {
    const d = ds.filter((x) => (WIN ? p.toLowerCase().startsWith(x.path.toLowerCase()) : p === x.path || p.startsWith(x.path.replace(/\/$/, "") + "/"))).sort((a, b) => b.path.length - a.path.length)[0];
    let free = d ? d.free : 0, total = d ? d.total : 0;
    try { const s = fs.statfsSync(p); free = s.bavail * s.bsize; total = s.blocks * s.bsize; } catch { }
    return { path: p, label: path.basename(p) || p, total, free, kind: "folder", fs: d ? d.fs : "", fat: d ? d.fat : false, on: d ? d.path : "", missing: !fs.existsSync(p) };
  }
  const allPlaces = async () => { const ds = await drives(); return ds.concat(load().places.map((p) => place(p, ds))); };

  let cur = null;                                  // what is picked to split (with a folder's list of files)
  const summary = (s) => ({ id: s.id, name: s.name, folder: s.folder, size: s.size, files: s.files, created: s.created, total: s.parts.length, found: s.found, missing: s.missing, wrongSize: s.wrongSize, folders: s.folders,
    parts: s.parts.map((p) => ({ n: p.n, file: p.file, size: p.size, at: p.at, was: p.was })), hidden: load().hidden.includes(s.id) });
  let known = new Map();
  const refresh = () => { const m = load(); const live = m.folders.filter((d) => fs.existsSync(d)); const sets = C.gather(live, m.was); known = new Map(sets.map((s) => [s.id, s]));
    // where each part was last seen, kept here (this device only) so a part on a drive that isn't plugged in can be named with its place
    let ch = false; for (const s of sets) for (const p of s.parts) if (p.at) { const w = m.was[s.id] || (m.was[s.id] = {}); if (w[p.n] !== p.at) { w[p.n] = p.at; ch = true; } }
    if (ch) save();
    return sets; };

  return {
    spDrives: async () => allPlaces(),
    spAddPlace: async () => { const r = await dialog.showOpenDialog(getWin(), { title: tx("A folder for the parts"), properties: ["openDirectory", "createDirectory"] }); if (r.canceled) return ""; const p = r.filePaths[0], m = load(); if (!m.places.includes(p)) { m.places.push(p); save(); } return p; },
    spDropPlace: async (_e, a) => { const m = load(); m.places = m.places.filter((p) => p !== String(a.path)); save(); return true; },
    spPickFile: async () => { const r = await dialog.showOpenDialog(getWin(), { title: tx("The file to split"), properties: ["openFile"] }); return r.canceled ? "" : r.filePaths[0]; },
    spPickFolder: async () => { const r = await dialog.showOpenDialog(getWin(), { title: tx("The folder to split"), properties: ["openDirectory"] }); return r.canceled ? "" : r.filePaths[0]; },
    spPickOut: async () => { const r = await dialog.showOpenDialog(getWin(), { title: tx("Where to put it back"), properties: ["openDirectory", "createDirectory"] }); return r.canceled ? "" : r.filePaths[0]; },
    spMeasure: (e, a) => job(e, "spmeasure", async (me) => { const info = await C.measure(String(a.path), () => me.stop); cur = info; return { path: info.src, name: info.name, folder: info.folder, size: info.size, files: info.files, mtime: info.mtime, at: path.dirname(path.resolve(info.src)) }; }),
    spPlan: async (_e, a) => {
      if (!cur) return { parts: [], error: "Choose a file or a folder first." };
      const all = await allPlaces(), dests = (a.dests || []).map((p) => all.find((d) => d.path === p)).filter(Boolean);
      const p = C.plan(cur.size, a.want || {}, dests);
      const per = {}; for (const x of p.parts) { const o = per[x.dest] || (per[x.dest] = { parts: 0, bytes: 0 }); o.parts++; o.bytes += x.size; }
      return { error: p.error, count: p.parts.length, last: p.parts.length ? p.parts[p.parts.length - 1].size : 0, first: p.parts.length ? p.parts[0].size : 0, per, places: all };
    },
    spStart: (e, a) => job(e, "split", async (me, say) => {
      if (!cur) throw new Error("Choose a file or a folder first.");
      const all = await allPlaces(), dests = (a.dests || []).map((p) => all.find((d) => d.path === p)).filter(Boolean);
      const p = C.plan(cur.size, a.want || {}, dests); if (p.error) throw new Error(p.error);
      const src = path.resolve(cur.src);
      for (const d of dests) { const inside = path.resolve(d.path); if (cur.folder && (inside === src || inside.startsWith(src + path.sep))) throw new Error("The parts can't go inside the folder being split: " + d.path); }
      let last = 0; const t0 = Date.now();
      const man = await C.split(cur, p.parts, { verify: !!a.verify || !!a.trashOriginal, stop: () => me.stop, onProgress: (x) => { const now = Date.now(); if (now - last < 150 && x.done < x.total) return; last = now; say(Object.assign({ secs: (now - t0) / 1000 }, x)); } });
      const dirs = [...new Set(man.parts.map((x) => x.at))]; remember(dirs); { const m = load(), w = m.was[man.id] = {}; for (const x of man.parts) w[x.n] = x.at; save(); }
      let trashed = false, trashError = "";
      if (a.trashOriginal) { try { await shell.trashItem(src); trashed = true; } catch (err) { trashError = String(err.message || err); } }
      cur = null;
      return { id: man.id, name: man.name, parts: man.parts.length, size: man.size, folders: dirs, checked: !!a.verify || !!a.trashOriginal, trashed, trashError, secs: (Date.now() - t0) / 1000 };
    }),
    // again: also looks on every drive (two folders deep) and in the folders you added
    spSets: (e, a) => job(e, "splook", async (me) => {
      if (a && a.again) { const all = await allPlaces(); const roots = all.filter((d) => !d.missing).map((d) => d.path).concat(load().folders.map((d) => path.dirname(d)).filter((d) => fs.existsSync(d))); remember(await C.look([...new Set(roots)], 2, () => me.stop)); }
      return refresh().map(summary);
    }),
    // Join… from a part or a description you pick: its folder becomes a known place
    spPickPart: async () => {
      const r = await dialog.showOpenDialog(getWin(), { title: tx("Any part of the split file, or its agsplit.json"), properties: ["openFile"] }); if (r.canceled) return { id: "" };
      const dir = path.dirname(r.filePaths[0]), m = C.readManifest(dir);
      if (!m) return { id: "", error: "There is no agsplit.json next to that file, so the app can't tell what it is a part of. The parts can still be put back end to end by hand, in order." };
      remember([dir]); refresh(); return { id: m.id };
    },
    spHide: async (_e, a) => { const m = load(), id = String(a.id); m.hidden = m.hidden.filter((x) => x !== id); if (a.hide) m.hidden.push(id); save(); return true; },
    spCheck: (e, a) => job(e, "split", async (me, say) => { refresh(); const s = known.get(String(a.id)); if (!s) throw new Error("That split file isn't known any more."); let last = 0; return C.check(s, { stop: () => me.stop, onProgress: (x) => { const now = Date.now(); if (now - last < 150) return; last = now; say(x); } }); }),
    spJoin: (e, a) => job(e, "split", async (me, say) => {
      refresh(); const s = known.get(String(a.id)); if (!s) throw new Error("That split file isn't known any more.");
      const out = String(a.out || ""); if (!out) throw new Error("Choose where to put it back.");
      try { const st = fs.statfsSync(out); if (st.bavail * st.bsize < s.size + C.RESERVE) throw new Error("Not enough room in " + out + " to put it back."); } catch (err) { if (/Not enough room/.test(String(err.message))) throw err; }
      let last = 0; const t0 = Date.now();
      const r = await C.join(s, out, { stop: () => me.stop, onProgress: (x) => { const now = Date.now(); if (now - last < 150 && x.done < x.total) return; last = now; say(Object.assign({ secs: (now - t0) / 1000 }, x)); } });
      return { path: r.path, files: r.files, folder: s.folder, secs: (Date.now() - t0) / 1000 };
    }),
    // the parts and their description, from every place they are in now; the .agsplit folders too when that leaves them empty
    spDeleteParts: async (_e, a) => {
      refresh(); const s = known.get(String(a.id)); if (!s) return { removed: 0 };
      let removed = 0;
      for (const p of s.parts) if (p.at) { try { fs.rmSync(path.join(p.at, p.file), { force: true }); removed++; } catch { } }
      for (const d of s.folders) { try { fs.rmSync(path.join(d, C.MANIFEST), { force: true }); fs.rmdirSync(d); } catch { } }
      const m = load(); m.folders = m.folders.filter((d) => fs.existsSync(d)); m.hidden = m.hidden.filter((x) => x !== s.id); delete m.was[s.id]; save(); refresh();
      return { removed };
    },
    spOpen: async (_e, a) => { const p = String(a.path || ""); if (p && fs.existsSync(p)) { if (a.inside) shell.openPath(p); else shell.showItemInFolder(p); return true; } return false; },
    spHome: async () => ({ home: os.homedir(), sep: path.sep }),
  };
};
