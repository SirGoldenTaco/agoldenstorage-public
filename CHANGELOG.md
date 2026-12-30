# What changed in aGoldenStorage

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.13.0

- **New window (Windows and Linux).** The app draws its own window now: the name, the menu and the window buttons hang from the frame, in place of the plain title bar. Moving it, resizing it and dragging it to an edge of the screen work as before. The one difference on Windows 11: resting the mouse on the maximize button no longer shows its layout choices; **Win + Z** still does.
- **New: Motion** (**Settings → Display → Motion**): Full, Calm or Off. Buttons light up as the mouse comes near, pages slide the way you go, and pop-ups open from the button you pressed. It starts **Off**, and stays off while your system's own animations are off.
- **New: Settings → Suggest or report a bug.** Two buttons open this app's page on GitHub in your browser, with the app's version and your system filled in. You write and send it yourself; the app sends nothing.
- **Languages:** the message shown while a drive's list is still being made is translated too.

No new internet connections, and every new setting starts off.

## 1.12.0

- **Fixed: Duplicates, "Recommend hard links" works.** The button was there but did nothing. It ticks the copies that are safe to turn into one file under several names (videos, pictures, music, archives, on one drive) and writes on every group why it is or isn't recommended. It only ticks; nothing is replaced until you press the other button.
- **A new version opens as the new version (Windows),** also when an older one is still open. Before, it started the old one again; now the app asks to close the older one first, and says which version is open.
- **Fixed (Windows): the taskbar icon no longer goes blank after an update.** Windows took the icon from a Start menu entry that pointed at the old version's temporary folder. The entry now follows the .exe you keep, and starts the app again when you click it.
- **Windows' firewall keeps its answer after an update** (from this version on): every version unpacks to the same folder, so it's asked at most once more.
- **Backup:** one button per copy; Bring back shows first what would change. With WebDAV / Nextcloud, your computers list each other's copies, and only the number of copies you chose is kept there.
- **Easier to read:** in the Light theme every button can be read, and the main button of a pop-up is gold in every theme.
- **Settings say things once:** doubled rows, buttons and lines are gone.
- **Languages:** the Junk page's places and reasons, leftover folders and hard links are translated in all 14 other languages.
- **Clean-up:** code nothing used any more is gone.

No new internet connections, and every new setting starts off.

## 1.11

- **Fixed: Check for updates works while Internet is off.** Internet (Settings → AI/Internet) starts off, and while it was off the update check was refused too, though the app says update checks still work.
- **Fixed: on Linux, Update installs the new version.** The downloaded AppImage was taken for an incomplete file and thrown away, so nothing was installed.
- **Big text:** text size is the window's real zoom now, so a narrow-window layout is picked for 150%/200% text as for a smaller window; the update line in the top row stays inside a narrow window.
- **Phone and tablet:** tabs four to a row on a phone (three at big text on a small phone), a list row's buttons go under its name at big text, the drives sit side by side on a tablet and the map next to its list on a wide one.
- **Clean-up:** the app's files no longer carry the private build's own look-check tool, two code notes that named another app of the author's, or two unused text lines ("Sign in", "Username") left from a feature that isn't in this app.
- **Languages:** many messages, tooltips and settings that still showed in English are now translated in all 14 other languages (with a local AI model, then checked).

No new internet connections, and every setting stays off.

## 1.10

- **New Space screen:** on a wide window the drives sit on the left as cards with a bar (a click shows the saved scan or scans it), with the drive at a glance, its biggest folders and the scans kept; a tool row over the folder tree in the middle; the map on the right with the biggest files and the kinds of files under it. **Hide map** folds the map into a strip, the biggest files and kinds of files can each be hidden, and **Scan all drives** scans them one after the other. In Basic, the folder path above the map is a row of buttons that go back up. The map's text stays sharp at any text size, and the screen no longer flickers.
- **Safer Leftovers:** never lists a folder with recent files inside, a Microsoft Store app's folder, a game folder in use, a folder a running program or a service runs from, or the game libraries of Epic, GOG, Ubisoft, EA and Xbox. The search runs in the background with its progress (the window stays usable), and **Stop** also works in the Steam part.
- **Never removed, however the path is written:** a whole drive, and Windows' and your own user folders.
- **Find:** forgetting a list sticks, and keeping lists up to date watches every drive (a second drive's change no longer stopped the first's).
- **New: Settings → AI/Internet** (replaces the Claude card and the Show AI features switch). **Internet** starts off: while it's off nothing in the app goes online except update checks (their own switches). **Who answers ✨** starts at **Off**; besides Claude (your own key) you can now pick **OpenRouter** (your own key), **Other service** (an OpenAI-compatible address and key you type) or **On this PC (Ollama)** (nothing leaves your computer). **✨ Ask Claude** is now **✨ Ask AI**: it still shows exactly what is sent, and to which AI, before anything goes.
- **New: Backup (off at first):** the save icon next to Settings. Copies of the app's settings go to a folder, a USB key or WebDAV / Nextcloud (only while Internet is on), each change, once a day or only when you press; **Lock with a password** encrypts the copy, **Compare** shows what a copy would change and **Bring back** restores it.
- **New: Settings → Logs.** The app keeps a short list of its own errors on this computer only; nothing is sent. **Export my logs** saves a copy with personal details taken out and shows it to you first.
- **New look, the same as the other aGolden apps:** the tabs as one row of joined buttons in the top row, Settings on the right. On a wide window Settings is a board: every group a card in 2 or 3 columns, one search on top that also finds near matches, Updates and the Danger zone across the bottom. **Where the app is** shows the .exe (AppImage) with **Show** and **Move…**.
- **Start setup:** a path of steps you can jump along, each step's settings as large cards with what you changed and Undo; fewer, fuller pages, and Back and Next always in view.
- **Check for updates** opens a screen with each step; what's happening now stays at the top. An update download that is cut off, isn't a program, or doesn't fit on a full disk is refused and says why.
- **Big text and narrow windows:** the top row stays one row (the app's own things shorten first, then Check for updates and Settings become icons), 150%/200% text counts as a narrower window when the layout is picked, pop-ups and messages stay inside the window, and the Settings chips no longer cover the page.
- **Touch screens:** swipe left or right to change tabs.
- **Fixed:** on Linux the top row said Windows. Restoring a backup only writes the app's own setting names.

New internet connections only when you turn them on: WebDAV backups (Internet starts off) and the AI choices you pick (AI starts at Off). Every setting stays off.

## 1.9

- **Split (new tab):** cuts one big file, or a whole folder, into parts that can sit on several drives or USB keys, and joins them back later. Part sizes: 4 GB (fits a FAT32 key), 25 GB, fill each drive, a number of equal parts, or your own. Every part and the whole have a SHA-256 checksum, checked again before joining; the parts are plain slices that can also be joined without the app. The small `agsplit.json` written beside the parts holds names, sizes and checksums only: no folder, drive or user name. The three options (read the parts back, move the original to the Recycle Bin, open the folder) start off. The drive list comes from the app's own reader (`agsread.exe drives`).
- **Languages:** the app now shows itself in 15 languages. It opens in your device's language when it has it, in English otherwise; Settings → Language changes it. Translated with a local AI model and checked; nothing is translated online.
- **Force close asks first:** if you open a second copy and choose Force close while the open copy runs as administrator, a pop-up now says Windows PowerShell would be started once, without a window, to ask Windows for administrator rights, and does it only after **Yes**. Since version 1.8 this step ran without that pop-up (Windows' own administrator prompt still asked first), and the page didn't mention it; the page now does.
- **Top row:** a thin line now sits after the platform name (Windows, Linux…), so the platform isn't taken for a tab. It stays halfway between the name and the first tab, also with bigger text.
- **Fixed: Settings could flicker.** Settings kept redrawing itself: the app rewrote its name and version in the top-left corner after every change on the page, and the rolling aGoldenHub line woke the Settings sections every few seconds. Both now happen only when something really changes, so Settings stays still.

No new internet connections, and every setting stays off.

## 1.8

- **New layout: nothing folds any more.** Every group of Settings and every card with a title is always open: no fold arrows, no Expand all / Collapse all. Two things stay folded on purpose: the Danger zone and the language list. Cards sit in columns, as many as fit (one on a narrow window, up to four on a wide one, never more columns than cards), and Settings uses the same columns, with its search box. Text and search boxes now have the app's own look instead of the system's.
- **New: Settings → Show AI features (off at first).** Until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off and nothing is sent to an AI; the start setup shows only this switch.
- **The app can be asked to close itself.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) updates, uninstalls or closes this app while it is open, it leaves a small note file (`quit.txt`) in this app's own `Settings` folder; the app sees it within half a second, deletes it and quits the normal way. **Force close**, when you open a second copy, uses the same note first, so it also works when the open copy runs as administrator. Nothing is read from the note and nothing goes online.
- **Update checks no longer count against GitHub's hourly limit.** The newest version is read from where this repo's plain "newest release" address on `github.com` points, and the download uses the file's plain link (before: `api.github.com`). If GitHub ever answers "too many", the app tells you the time to try again.
- **Removed:** unused code: the error-log calls, and code that handled the names of the developer's own copies of the apps. None of it did anything in this public copy.

No new internet connections (the update check now asks `github.com` instead of `api.github.com`), and every setting stays off.

## 1.7

- **Settings: search, Expand all, Collapse all.** Under the Settings title, a search box keeps only the groups of settings that hold the words you type (what you type stays in the app: nothing is saved or sent), and two buttons open or fold every group at once. While you search, a matching group is shown open even if it was folded.
- **Fixed: the aGoldenHub bar sat over the start setup.** With the bar turned on, it covered the setup's own buttons at the bottom. The bar now stays hidden until the start setup is closed.
- **Fixed: on a wide window, a start-setup step could squeeze into a narrow column,** with a second "Settings" title above it. In the start setup there is one column now, and no extra title or search row.
- **Fixed: on a wide window, Settings could leave a column almost empty.** A group of cards that the page keeps together counted as one block, so it all went to one column. Each card is placed by itself now.
- **(Windows) The open app can be asked to come to the front.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) is used and you click this app there while it is already open, and Windows won't let the Hub bring the window up itself (the app sits in the tray, for example), the Hub leaves a small note file, `raise.txt`, in this app's own settings folder; the app sees it within half a second, deletes it, and brings its window up. No second copy is started for it. Nothing is read from the note and nothing goes online.

No new internet connections, and every setting stays off.

## 1.6

- **The app uses the window's whole width** and adapts when you resize it, on every tab. Settings shows its cards in two or three columns on a wide window and in one on a narrow one.
- **Pop-ups are easier to read:** a line under the app's name, a bigger title and bigger buttons; files and folders are shown in their own boxes; a short text no longer gets a scroll bar.
- **Fixed: an empty tick box in pop-ups** that have no tick box.
- **The Quit question has a tick box: Don't ask again.** Ticking it and pressing Quit turns **Ask before quitting** off; Settings turns it back on. No other pop-up has it.
- **Fixed: Settings could show a group meant for another device** (a phone-only group on the PC).
- **Clean up: Hide.** **Hide** on a row (Leftovers, Big & old, Duplicates) leaves it out of the lists from now on; **Hide all: Safe / Usually safe / Careful / Don't unless you know** leaves out every file with that label. **Hidden (n)** lists what you hid, with a search, **Show again** and **Show all again**. Nothing is hidden until you do it; nothing changes on the disk; the list (full paths) stays in the app's settings on your device and is sent nowhere, not even with **Ask Claude**.
- **Duplicates: ✦ Recommend hard links.** Ticks the copies that are safe to turn into hard links (files that are only read, on the same drive) and writes why on every group, including why a group is left alone. It only ticks: nothing is replaced until you press **Replace with hard links** and say yes.
- **Fixed: the Space view could be taller than the window,** so the whole page scrolled.
- **Fixed: on the Space map, the block under the mouse and the right-click menu were off** when the text size wasn't 100%.

No new internet connections, and every setting stays off.

## 1.5

- **Changed: everything the app keeps is in one folder,** `C:\Users\<you>\aGolden\aGoldenStorage` (Linux `~/aGolden/aGoldenStorage`): `Settings`, `Files` and, if it needs one, its helper program in `bin` (checked against its SHA-256 before every start). Your settings are moved there once from `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`); the old folder is removed only after the copy is checked.
- **Changed:** the .exe and the AppImage run from any folder, and you can move them any time; the app never moves itself.
- **Changed: your Claude API key is kept encrypted** (Windows: DPAPI; Linux: the system keyring, or only while the app runs if there's none). One kept in plain text by an earlier version is encrypted the first time it's read.
- **Changed: Danger zone.** **Uninstall** now also removes the app's settings, and **keeps your saved files** unless you tick **Also delete my saved files (N files, X MB)** (unticked). **Reset the app** empties only its settings. A folder you picked yourself always stays.
- **Changed:** every pop-up is the app's own, in its look. A command window (while an update installs, or for Reset / Uninstall) is announced first by a pop-up saying what it does.
- **New: Settings → aGoldenHub:** a card showing one of the other public aGolden apps, with a link to [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), and **Show the aGoldenHub bar at the bottom of the app** (off). Plain links: nothing is loaded or sent.
- **Changed: Settings** is one panel with a card per group; each group's title folds it (remembered on this device).
- **Fixed:** opening the app right after closing it no longer says it's already open: it waits a few seconds and opens.

No new internet connections, and every setting stays off (the new aGoldenHub bar too).

## 1.4

- **New: how safe each item is.** Every junk place and every file in Big & old and Duplicates now shows one of four words, the same everywhere (**Safe**, **Usually safe**, **Careful** or **Don't unless you know**), and an **After:** line saying what happens after removing it. They're built in, work offline and never tick or untick anything. Junk's top line now says so.
- **New: Ask Claude (optional, off).** With your own Claude API key in **Settings → Claude**, an **Ask Claude** button shows on each item (as soon as the key is saved). It first shows exactly what will be sent: the kind of item, its size and a cut-down folder, never your user name, folder names of your own or file names. Nothing is sent until you press **Send to Claude**. Claude may search the web and answers what it is, how safe it is and what to do first, with the pages it used as links that open in your browser. The answer is advice only: nothing is ticked or removed by it. Each answer costs a little on your own Anthropic account.

New internet connection: `api.anthropic.com`, only with your own key and only when you press **Send to Claude**. Every setting stays off.

## 1.3

- **New: Find.** Every file and folder name on the drives you choose, searched as you type. **Make the list** reads a drive's names (or a Space scan does, if you turn on *Space scans also make the search list*, off); the lists are kept compressed in the app's own settings folder. Search words (exact, -leave out, a|b, `*` `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` and more), kind filters, sortable columns, Ctrl+F; Enter opens, Ctrl+Enter shows it in its folder, Ctrl+C copies the path. While a list is made, a line shows the drive, names so far, time and **Stop**; then it says how it went (✕ hides it).
- **New: exact room on the disk** (Windows): Allocated, Difference and On disk show each file's real room (compressed files take less, sparse files only their filled parts, the tiniest files none, others a whole last cluster). After a scan, a line says what compression saves and what's taken beyond the files' sizes. It comes from the app's own reader, `agsread.exe` (built from its source by the GitHub build; it only reads).
- **New: Settings → Reading the drives:** **Normal** (any user, the default) or **Fast** (reads a whole NTFS drive's file table directly, read-only; only when the app runs as administrator, otherwise Normal).
- **New: Duplicates → Replace with hard links** (Windows, Linux): each ticked copy becomes another name of the copy you keep. It asks first and warns: **only for files that are read and never changed**; the ticked copies' own data is replaced (not sent to the Recycle Bin); each is checked again byte for byte; same drive only.
- **New: more Junk places** (each listed with its files, nothing ticked until you tick it): Firefox and Vivaldi caches, Slack and Teams caches, VS Code caches, developer download caches (npm, pip, Yarn), Steam shader and web caches, the Epic Games Launcher web cache, NVIDIA driver installer leftovers and Windows' old setup logs (these two need administrator); Linux: npm's cache, Steam shader caches. Cleaning a browser's or chat app's cache can sign you out of some sites.
- **New:** Space columns can be made wider or narrower (drag a column edge; double-click it for the usual width); wide columns scroll sideways with their titles.
- **New:** Settings → **This app's folder** (where the app is installed), with **Open**.
- **Changed:** sizes are rounded down like Windows' Properties (352,878 bytes: 344 KB); hover a size for its exact bytes.
- **Changed:** hard links (one file under more than one name) take their room only once: other names show **link**, Duplicates no longer lists them as copies, and says when removing one frees nothing.
- **Changed:** **Check for updates** says why GitHub said no (its hourly limit for your network, no release yet, or a refused request) instead of a general error.
- **Changed:** Danger zone → Uninstall says that its search lists stay in the kept settings folder (if you keep its settings).
- **Fixed:** tiny files kept in the drive's file table showed a few bytes allocated; they take 0 B (like Explorer's *Size on disk*), also in the extensions panel and folder totals.
- **Fixed:** the scan summary line broke words in the middle.

Every new option is off, nothing is ticked for you, and *Remove for good* stays off. No new internet connections. See *What works only as administrator* on the app's page.

## 1.2

- **Fixed:** when opened from another app (for example [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), the app could take that app's file for its own: its Danger zone showed the wrong file, and Uninstall or a self-update could have acted on it. It now always checks and uses its own file.

## 1.1 — first public release

- **First public release:** see what takes room on your drives (a map, a tree, the biggest files and every extension, like WizTree) and clean it up.
- **Nothing is removed without its list of files, and nothing is ticked for you.** Removed files go to the Recycle Bin (Linux: the Trash) unless **Remove for good** is on (off). Windows itself deletes for good a file it can't put in the Recycle Bin (USB stick, network drive, too big).
- **Clean up:** Junk (temp files, caches, crash dumps…), Leftovers of uninstalled programs, Big & old files, and Duplicates (compared byte for byte; it says the smallest size it compares, 1 MB at first). It never touches the registry, Windows.old, restore points, the page file or the hibernation file.
- **Saved scans** keep full file paths, only in the app's own settings folder, never sent anywhere; Settings → Saved scans forgets them.
- **No administrator rights asked.** Some Windows folders can only be cleaned when you start it as administrator yourself; it says which.
- **Everything starts off**, with Start setup, **Settings → Danger zone** (3 presses, then a pop-up) and your files in `Documents\aGoldenStorage`.
- **Windows and Linux** (64-bit). No Android version yet.
