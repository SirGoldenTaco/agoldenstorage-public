/* aGoldenStorage: what each thing in Clean up is, how safe it is to remove, and what happens after — built in (no
 * internet, no Claude). With AI set up (Settings → AI/Internet), "✨ Ask AI" on one item asks it (Claude: with a web
 * search, for more about that kind of file; it shows first exactly what will be sent (no user name, no user folder,
 * no personal file names), and only when you press it. The answer is advice: nothing is ticked or removed by it.
 *   EX.junk(id)                 -> { level, what, after } for a Junk place (or null)
 *   EX.file(path, size)         -> { level, what, after } for one file (Big and old files, Duplicates)
 *   EX.badge(info)              -> the safety label
 *   EX.askButton(kind, about, box)  -> the "✨ Ask AI" button (only when AI is set up) */
"use strict";
const EX = (() => {
  // the same four words everywhere
  const LEVELS = {
    safe: ["Safe", "It comes back by itself or isn't needed any more."],
    usually: ["Usually safe", "Nothing is lost, but something is slower or downloaded again the first time."],
    careful: ["Careful", "Look at what it is first: some of it may be wanted."],
    dont: ["Don't unless you know", "Removing it can lose your own work or break a program."],
  };
  const J = (level, what, after) => ({ level, what, after });
  const JUNK = {
    temp: J("safe", "Files programs leave in your Temp folder while they work (only ones untouched for a day are listed).", "Programs make new ones when they need them."),
    wintemp: J("safe", "The same, for Windows itself and its services.", "Windows makes new ones when it needs them."),
    update: J("safe", "Update files Windows already installed.", "Windows downloads again anything it still needs; the next update check can take longer."),
    delivery: J("safe", "Pieces of Windows updates kept to share with other PCs.", "Windows downloads new pieces when it needs them."),
    dumps: J("careful", "Memory dumps and reports written when a program or Windows crashed.", "Nothing changes for your programs, but these are what a crash tool (aGoldenDiagnose, WinDbg) reads to find why something crashed: keep the recent ones if you're chasing a crash."),
    memdump: J("careful", "The big memory dump Windows writes after a blue screen.", "Nothing changes for Windows; it's only needed to find out why a blue screen happened."),
    thumbs: J("usually", "Small pictures Windows keeps for the thumbnails in File Explorer.", "Folders with many pictures and videos show their thumbnails a little slower the first time."),
    shaders: J("usually", "Graphics shaders your graphics driver saved for games and programs.", "Games rebuild them: the first start and the first minutes of a game can stutter or load longer."),
    brave: J("usually", "Pages, pictures and scripts Brave saved to open sites faster.", "Sites load a little slower the first time. You normally stay signed in (sign-ins are kept in cookies, which aren't removed); a few web apps that work offline load their files again."),
    chrome: J("usually", "Pages, pictures and scripts Chrome saved to open sites faster.", "Sites load a little slower the first time. You normally stay signed in (cookies aren't removed); a few web apps that work offline load their files again."),
    edge: J("usually", "Pages, pictures and scripts Edge saved to open sites faster.", "Sites load a little slower the first time. You normally stay signed in (cookies aren't removed); a few web apps that work offline load their files again."),
    firefox: J("usually", "Pages, pictures and scripts Firefox saved to open sites faster.", "Sites load a little slower the first time. You normally stay signed in (cookies aren't removed); a few web apps that work offline load their files again."),
    vivaldi: J("usually", "Pages, pictures and scripts Vivaldi saved to open sites faster.", "Sites load a little slower the first time. You normally stay signed in (cookies aren't removed); a few web apps that work offline load their files again."),
    discord: J("usually", "Pictures, videos and emojis Discord saved.", "Discord downloads them again as you scroll; close Discord first."),
    slack: J("usually", "Pictures and files Slack and Teams saved.", "They download again when you open the chats; close the app first."),
    vscode: J("usually", "VS Code's saved downloads and caches (not your settings or extensions).", "VS Code builds them again; close it first."),
    devcache: J("usually", "Packages npm, pip and Yarn downloaded before.", "Projects download them again the next time they install; nothing in your projects changes."),
    steamshaders: J("usually", "Shaders Steam keeps ready for your games.", "Games rebuild them: the first start can stutter or take longer."),
    steamweb: J("safe", "Store and community pages Steam saved.", "Steam's store opens a little slower the first time."),
    epicweb: J("safe", "Store pages the Epic Games Launcher saved.", "The launcher's store opens a little slower the first time; close it first."),
    nvinstall: J("safe", "Driver packages the NVIDIA app downloaded and already installed.", "Nothing; a new driver is downloaded when you update."),
    cbslogs: J("safe", "Logs Windows wrote while installing updates (only ones untouched for a day).", "Nothing, unless someone needs them to look into a failed update."),
    steamlogs: J("safe", "Downloads Steam started and left unfinished, and its old logs.", "An unfinished game download starts over if you resume it."),
    bin: J("careful", "Everything you deleted before, waiting in the Recycle Bin.", "It's gone for good: look inside it first if you might want something back."),
    trash: J("careful", "Everything you deleted before, waiting in the Trash.", "It's gone for good: look inside it first."),
    cache: J("usually", "Apps' own saved data they can make again.", "Apps start a little slower and download some things again."),
    appcache: J("usually", "Apps' own saved data they can make again.", "Apps start a little slower and download some things again."),
    crash: J("careful", "Reports Android wrote when apps or the system crashed.", "Nothing changes; they only help find why something crashed."),
    lost: J("careful", "Pieces of files found after a storage error.", "Almost never useful, but look first if you lost a file."),
  };
  // one file, by what kind it is and where it is
  const EXT = [
    [/\.(exe|msi|msix|appx)$/i, (p) => /[\\/]downloads[\\/]/i.test(p) ? J("usually", "An installer you downloaded.", "If the program is installed, you don't need it any more (you can download it again).") : J("dont", "A program file.", "The program it belongs to stops working. Uninstall programs from Windows' Settings instead.")],
    [/\.(iso|img|vhdx?|vmdk|dmg)$/i, () => J("careful", "A disk image (an installer disc, or a virtual machine's disk).", "A virtual machine that uses it stops working; an installer image can be downloaded again.")],
    [/\.(zip|7z|rar|tar|gz|xz|bz2)$/i, () => J("careful", "A compressed archive.", "Check whether you unpacked what you need from it, or whether it's your only copy (a backup).")],
    [/\.(mp4|mkv|mov|avi|webm|wmv|m4v|ts|mts|m2ts)$/i, () => J("careful", "A video.", "If it's a recording of your own, it may be the only copy.")],
    [/\.(jpe?g|png|gif|webp|heic|bmp|tiff?|raw|cr2|nef|arw|dng|psd)$/i, () => J("careful", "A picture.", "If it's your own photo, it may be the only copy.")],
    [/\.(mp3|flac|wav|m4a|aac|ogg|opus|wma)$/i, () => J("careful", "A sound or music file.", "If it's your own recording, it may be the only copy.")],
    [/\.(pak|vpk|bundle|assets?|bsa|ba2|ucas|utoc|forge|bin)$/i, () => J("dont", "A game's data file.", "The game breaks or downloads it again. Remove a game from its launcher instead.")],
    [/\.(dll|sys|so)$/i, () => J("dont", "A part of a program or driver.", "Something that uses it stops working.")],
    [/\.(dmp|mdmp|hdmp)$/i, () => J("careful", "A crash dump (memory written when something crashed).", "Only needed to find out why something crashed.")],
    [/\.(log|tmp|bak|old)$/i, () => J("usually", "A log, temporary or backup copy a program left.", "Usually nothing; a .bak may be the only older copy of something.")],
    [/\.(docx?|xlsx?|pptx?|pdf|odt|txt|md|epub)$/i, () => J("careful", "A document.", "It may be your own work.")],
    [/\.(apk|apks|xapk)$/i, () => J("usually", "An Android app installer.", "If the app is installed, you don't need it any more.")],
  ];
  function file(p) {
    p = String(p || "");
    if (/[\\/](windows|program files( \(x86\))?|programdata)[\\/]/i.test(p) && !/[\\/]temp[\\/]/i.test(p)) return J("dont", "A file in a Windows or program folder.", "Windows or a program may need it. Uninstall programs from Windows' Settings instead.");
    for (const [re, f] of EXT) if (re.test(p)) return f(p);
    return J("careful", "A file this app can't tell the kind of.", "Open it or its folder first to see what it is.");
  }
  function badge(info) {
    if (!info) return null;
    const L = LEVELS[info.level] || LEVELS.careful, b = document.createElement("span");
    b.className = "exb exb-" + info.level; b.textContent = L[0]; b.title = L[1];
    return b;
  }
  /* one line under an item: the safety label, what it is (for files), and what happens after */
  function line(info, withWhat) {
    if (!info) return null;
    const d = document.createElement("small"); d.className = "exl";
    d.appendChild(badge(info));
    d.appendChild(document.createTextNode(" " + (withWhat ? info.what + " " : "") + "After: " + info.after));
    return d;
  }

  /* ---- Claude (only when set up, only when pressed) ---- */
  // a path without the person: their user folder becomes %USERPROFILE% (or ~), their name never goes
  function generic(p) {
    let s = String(p || ""), home = (typeof INFO !== "undefined" && INFO.home) || "";
    const user = home.split(/[\\/]/).filter(Boolean).pop() || "";
    if (home) s = s.split(home).join(/\\/.test(home) ? "%USERPROFILE%" : "~");
    s = s.replace(/^[a-z]:\\users\\[^\\]+/i, "%USERPROFILE%").replace(/^\/home\/[^/]+/, "~").replace(/^\/storage\/emulated\/0/, "<phone storage>");
    if (user.length > 2) s = s.split(user).join("<you>");
    return s;
  }
  // a folder made safe to send: only well-known folder names are kept (Downloads, AppData\Local, Program Files,
  // steamapps…); from the first folder with a name of its own on, "…" (a folder you named can say something about you)
  const KNOWN = /^(%USERPROFILE%|~|<phone storage>|[a-z]:|downloads|documents|desktop|pictures|videos|music|appdata|local|locallow|roaming|temp|tmp|program files|program files \(x86\)|programdata|windows|users|public|steam|steamapps|common|shadercache|epic games|games|cache|caches|\.cache|\.config|\.local|share|node_modules|npm-cache|android|data|media|obb|dcim|download|movies|recordings|screenshots|onedrive)$/i;
  function safeFolder(p) {
    const parts = generic(p).split(/[\\/]/), out = [], sep = /\\/.test(generic(p)) ? "\\" : "/";
    for (const x of parts) { if (x === "" && !out.length) { out.push(""); continue; } if (KNOWN.test(x)) out.push(x); else { out.push("…"); break; } }
    return out.join(sep) || "…";
  }
  // what's sent for one item: its kind and a generic place; for a file, only its type and folder (never its name)
  function payload(kind, about) {
    const os = ({ windows: "Windows", android: "Android", linux: "Linux", web: "a web browser" })[about.platform] || about.platform;
    if (kind === "junk") return "A cleanup place on " + os + ": “" + about.name + "” (" + about.group + "). What the app says it is: " + about.why + " Its size: " + about.size + " in " + about.count + " files." + (about.where ? " Where: " + about.where + "." : "");
    const ext = (String(about.path).match(/\.[a-z0-9]{1,8}$/i) || [""])[0];
    const folder = safeFolder(String(about.path).replace(/[\\/][^\\/]*$/, ""));
    return "A file on " + os + ": type " + (ext || "(no extension)") + ", " + about.size + ", in the folder " + folder + ".";
  }
  async function askClaude(kind, about, box) {
    const sent = payload(kind, about);
    const web = AGC.can("web");
    const ok = await ask("✨ Ask AI about this\n\nThis is exactly what goes to " + AGC.name() + (web ? " (with a web search for more about it)" : "") + ":\n\n“" + sent + "”\n\nYour user name, your user folder, folder names of your own and file names aren't sent. The answer is advice only: nothing is ticked or removed by it.", "Send to Claude", "Cancel");
    if (!ok) return;
    let out = box.querySelector(".exai"); if (!out) { out = document.createElement("div"); out.className = "exai"; box.appendChild(out); }
    out.textContent = "Asking " + AGC.name() + "…";
    try {
      const j = await AGC.ask("agoldenstorage", { model: "claude-sonnet-5-5", max_tokens: 1200,
        tools: web ? [{ type: "web_search_20250305", name: "web_search", max_uses: 3 }] : undefined,
        messages: [{ role: "user", content: "Someone is cleaning up their drive with a storage cleaner and wants to know about this before removing it:\n\n" + sent +
          "\n\nIn plain words, short: what this kind of file or folder is, which program makes it, how safe it is to remove (one of: Safe / Usually safe / Careful / Don't unless you know), what happens after, and anything to do first (close a program, keep a copy). Search the web if it helps; name your sources at the end. Don't ask questions back." }] });
      out.innerHTML = '<div class="sec" style="margin:4px 0">✨ ' + AGC.name().replace(/[<>&]/g, '') + ' (advice only)</div>' + AGC.md(AGC.text(j));
      // the pages Claude's web search used: clickable, they open in your browser
      const seen = new Set(), src = [];
      for (const c of (j && j.content) || []) for (const ct of c.citations || []) if (ct.url && /^https?:\/\//.test(ct.url) && !seen.has(ct.url)) { seen.add(ct.url); src.push(ct); }
      if (src.length) {
        out.appendChild(Object.assign(document.createElement("div"), { className: "sec", textContent: "Sources", style: "margin:8px 0 2px" }));
        const ul = document.createElement("ul");
        for (const ct of src.slice(0, 8)) {
          const a = document.createElement("a"); a.href = ct.url; a.target = "_blank"; a.rel = "noopener noreferrer";
          a.textContent = ct.title || new URL(ct.url).hostname; a.title = ct.url;
          const li = document.createElement("li"); li.appendChild(a); ul.appendChild(li);
        }
        out.appendChild(ul);
      }
    } catch (e) { out.textContent = e.message || String(e); }
  }
  function askButton(kind, about, box) {
    if (typeof AGC === "undefined" || !AGC.ready()) return null;
    const b = document.createElement("button"); b.type = "button"; b.className = "ghost small"; b.textContent = "✨ Ask AI"; b.setAttribute("data-agai", "");
    b.title = "Ask the AI chosen in Settings → AI/Internet about this kind of file (shows what is sent first)";
    b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); askClaude(kind, about, box); };
    return b;
  }
  return { junk: (id) => JUNK[id] || null, file, badge, line, askButton, generic, safeFolder };
})();
