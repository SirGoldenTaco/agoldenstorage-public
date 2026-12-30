<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenStorage" width="100%"></p>

# aGoldenStorage

What takes room on your drives, cleaning it up, and splitting a big file over several drives. For Windows and Linux. Everything stays on your computer: nothing
is sent anywhere.

> [!WARNING]
> **Used the wrong way, this can delete files you need or break a program.** Cleaning sends files to the Recycle Bin (Linux: the Trash) by default, but **Remove for good** and **Replace with hard links** skip it, Windows deletes for good what the Recycle Bin can't take (files on a USB stick or a network drive, or too big for it), and as administrator it can clean Windows' own folders. aGoldenStorage never ticks anything for you. Read what each item is and how safe it is to remove before you clean, untick anything you're not sure about, and keep a backup of files you can't lose.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. All but English were translated with a local AI model and then
checked: a few lines may stay in English or read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time: a menu you can fold, with a search box, each language written in its own name. Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded.

## Special thanks

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-cleanup-dark.png"><img src="docs/screenshots/storage-cleanup-dark.png" width="420" alt="Clean up → Big &amp; old (a made-up folder, nothing ticked)"></a><br><b>Clean up → Big &amp; old (a made-up folder, nothing ticked)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Space (Detailed, a made-up folder)"></a><br><b>Space (Detailed, a made-up folder)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-split-dark.png"><img src="docs/screenshots/storage-split-dark.png" width="420" alt="Split → what to split (nothing picked yet)"></a><br><b>Split → what to split (nothing picked yet)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code, taken in a preview mode. Paths and files shown are made up (`C:\Users\You\…`).</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## Space

Pick a drive (or **Scan a folder…**, or **Scan all drives**) and press **Scan**. On a wide window the screen has three parts: on the left the drives as cards with a bar (a click shows its saved scan, or scans it), the drive at a glance, its biggest folders and the scans kept; in the middle a tool row over the folder tree; on the right the map, with the biggest files and the kinds of files under it. **Hide map** folds the map into a strip with **Show map**, and the biggest files and kinds of files can each be hidden (the **Show** buttons in the bottom line, and Settings → Space view). Two views (the **Basic / Detailed** switch, also in Settings):

- **Basic:** a map of the folder you're in (each box as big as the room it takes) and a list of what's in it, biggest first. The folder path above the map is a row of buttons (the folder you're in in gold): each one goes back up.
- **Detailed** (laid out like WizTree): a folder tree with % of parent, size, allocated size, items, files, folders and
  last change; a file view of the 20,000 biggest files (with a filter box); every extension with its share; and the map
  of everything, files coloured by extension. Right-click anything: Open, Show in folder, Copy path, Scan only this
  folder, Remove….
- **Every drive and folder you scan is kept** (its last scan, compressed, in aGoldenStorage's own settings folder on
  this computer), so it shows again without scanning: **Scanned:** at the top lists them, one click shows one. They're
  only forgotten in Settings → **Saved scans** (nothing on the Space page removes one): **Forget** next to one (press it
  twice), or **Forget them** for all. **These saved scans hold the full paths and names of
  your files and folders. They never leave this computer** and nothing else reads them.
- Windows: drives are listed by letter (C:, D:…) without their names. A few folders that belong to Windows itself are
  left out of a drive scan (Recycle Bin, System Volume Information, update leftovers); folders it can't read are counted
  at the end. To read those too, close aGoldenStorage, right-click it and choose **Run as administrator** (Windows asks
  first). The app never asks for administrator rights by itself.
- **Room on the disk:** Allocated and **Difference** show each file's real room on the disk: compressed files (shown in
  blue) take less than their size, sparse files only their filled parts, the smallest files none (they're kept inside
  the drive's file table), and every other file the rest of its last cluster. After a scan, the bottom line says what
  compression saves and how much is taken beyond the files' sizes. On Windows this comes from the app's own reader
  (`agsread.exe`, see **Programs it starts**). **Settings → Reading the drives:** **Normal** (any user, the default)
  or **Fast** (reads a whole NTFS drive's file table directly, like WizTree; only when the app runs as administrator,
  otherwise the normal way).
- **Sizes** are rounded down the way Windows' Properties shows them (352,878 bytes: 344 KB); hover one for its exact
  bytes. **Columns:** drag a column title's right edge to make it wider or narrower (kept on this computer; double-click
  the edge for the usual width); wide columns scroll sideways with their titles.

## Find

- **Every file and folder name on the drives you choose,** searched as you type (like Everything). Press **Make the list** for a drive: the app reads its names once (or a Space scan does it, if you turn on *Space scans also make the search list*, off). The lists are kept compressed in the app's own settings folder; **Keep the search lists up to date** (off) remakes them by itself. **These lists hold the full paths and names of your files:** they never leave this computer. **Reset the app** (Danger zone) deletes them with its settings folder.
- **Search words:** exact words, `-word` to leave out, `a|b`, `*` and `?`, `ext:`, `size:`, `alloc:`, `path:`, `folder:` / `file:`, `case:`, `regex:` and more. Kind filters and sortable columns.
- **Keys:** Ctrl+F jumps to the box; Enter opens the file, Ctrl+Enter shows it in its folder, Ctrl+C copies its path.
- **While a list is made,** a line shows the drive, how many names so far, the time and **Stop**; then it says how it went (done, stopped, or why it failed). ✕ hides it.

## Clean up

**How safe each item is:** every junk place and every file in Big & old and Duplicates shows one of four words, the same everywhere: **Safe**, **Usually safe**, **Careful** or **Don't unless you know**, and an **After:** line (what happens after removing it). Junk places are labelled by what they are; files by their kind and where they are (an installer in Downloads is *Usually safe*; pictures, videos, documents, archives and disk images are *Careful*; program files, a game's data, `.dll` / `.sys` files and anything in Windows, Program Files or ProgramData is *Don't unless you know*). These labels are built in: they work offline and never tick or untick anything.

**✨ Ask AI (optional, AI starts at Off):** only when you pick an AI in **Settings → AI/Internet → Who answers ✨** (**Claude** with your own key, **OpenRouter** with your own key, **Other service**: an OpenAI-compatible address and key you type, or **On this PC (Ollama)**, where nothing leaves your computer), an **✨ Ask AI** button shows on each item. Pressing it first shows a pop-up with **exactly** what will be sent and to which AI, and nothing goes until you say yes. What's sent: the kind of item, its size and file count, and a cut-down folder (your user folder becomes `%USERPROFILE%` or `~`; only well-known folder names are kept, anything else becomes `…`). Your user name, folder names of your own and file names are never sent. The AI answers what it is (Claude may also search the web, up to 3 searches), which program makes it, how safe it is, what happens after and what to do first, with the pages it used as links that open in your browser. The answer is advice only: nothing is ticked or removed by it. With Claude, OpenRouter or another paid service, each answer (and each web search) costs a little on your own account there; On this PC (Ollama) costs nothing.

**Be careful here.** Each kind has its own risk, for example:
- **Junk:** programs rebuild these by themselves, but the first start after a clean-up can be slower (caches, shader caches), and some programs may need to load things again. Clearing a browser's cache normally keeps you signed in (cookies aren't removed); clearing a chat app's cache (Discord, Slack, Teams) makes it download pictures and files again as you scroll (close it first).
- **Leftovers:** a folder can look unused and still belong to something: a portable program, a game's saves, a program installed without an uninstall entry. Use **Look inside** first.
- **Big & old:** an old file can still be one you need (a disk image, an installer you can't download again, a video you never backed up).
- **Duplicates:** a program may need its own copy of a file in its own folder. Remove duplicates among your own files (pictures, videos, downloads), not inside program or game folders.
- **Replace with hard links:** the ticked copies' own data is replaced, not sent to the Recycle Bin. A program that later changes one name changes every name. Only for files that never change.
- **Remove for good** (off) skips the Recycle Bin: nothing can be brought back after that.

**Nothing is removed without its list of files, and nothing in a list is ticked until you tick it.** Removed files go
to the Recycle Bin (Linux: the Trash), unless you turn on **Settings → Remove for good** (off). Windows itself deletes
for good a file it can't put in the Recycle Bin (on a USB stick or a network drive, or bigger than the Recycle Bin can
hold); aGoldenStorage doesn't decide that.

- **Junk:** caches and leftovers programs rebuild by themselves, each with its size: temporary files (only ones
  untouched for a day), Windows Update downloads, Delivery Optimization, crash dumps and error reports, the full memory
  dump, the thumbnail cache, graphics shader caches (NVIDIA, AMD, Intel, DirectX), Brave's, Chrome's and Edge's caches,
  Firefox's and Vivaldi's caches, Discord's, Slack's and Teams' caches, VS Code's caches, developer download caches (npm,
  pip, Yarn), Steam's download leftovers and shader caches, Steam's and the Epic Games Launcher's web caches, NVIDIA driver
  installer leftovers, Windows' old setup logs (Linux: the thumbnail cache, ~/.cache, npm's cache, Steam's leftovers and
  shader caches). Ticking a place
  opens the list of every file it holds, all unticked: tick the ones to remove (**Tick all** and a search box help).
  Windows' temporary files, Windows Update downloads, Delivery Optimization, the full memory dump, NVIDIA driver
  installer leftovers and Windows' old setup logs need administrator
  rights (see above); without them they're listed but can't be cleaned. The Recycle Bin / Trash itself isn't on the list:
  empty it from Windows or your file manager.
- **Leftovers:** folders left behind by things that aren't installed any more: Steam game folders, shader caches, Proton
  data (saves may be inside!), unfinished downloads and Workshop items of games that are gone; on Windows, folders in
  AppData, ProgramData and Program Files that no installed program, Microsoft Store app or Start menu entry matches. A
  folder used in the last 30 days is left out unless you turn that on: its own date and the newest file up to three
  levels inside it are both looked at, because a data folder can look years old while its files change every day (the
  same goes for a Steam game folder Steam has no record of). Never listed: a folder with recent files inside, a Microsoft Store app's folder,
  a game folder in use, a folder a running program or a service runs from, and the game libraries of Epic, GOG, Ubisoft, EA and Xbox.
  The search runs in the background with its progress shown (the window stays usable) and **Stop** ends it. **Look inside** before removing one: nothing is ticked for you.
  On Windows, finding installed programs reads the uninstall list and the list of Store apps in the registry (`reg query`, read-only).
- **Big & old:** the big files from the last scan, by size and by how long since they changed, plus old installers,
  disk images and archives in Downloads. Nothing ticked.
- **Duplicates:** files with exactly the same content (same size, then the same first 64 KB, then the same whole file),
  in a folder you choose. Only files of 1 MB or more are compared (the screen says so; **Settings → Duplicates**
  changes it, down to 100 KB). **Keep the newest** or **Keep the oldest** ticks all but one of each when you press it; it
  never lets you remove every copy. Hard links (one file under more than one name) aren't counted as copies: each file
  is listed once, and one that has other names says that removing it frees nothing.
  **Replace with hard links** (Windows and Linux, beside **Remove the chosen ones**) makes each ticked copy another name
  of the copy kept in its group: one file on the disk under every name, every name in its place. It asks first and
  warns: **only for files that are read and never changed** (installers, pictures, videos, music, archives): a change
  made through one name shows under every name, and a program that saves by writing a new file splits them into copies
  again; not for documents you edit, game saves, settings or databases. Each is checked again first (still a plain file,
  byte for byte the same); the ticked copy's own data is replaced (not moved to the Recycle Bin / Trash) and it takes the
  kept copy's dates. Only on the same drive as the kept copy, and on drives that can (NTFS, Linux drives).
  **✦ Recommend hard links** ticks the copies that are good for this and writes why on every group. Recommended: groups
  where every copy is a file that is only read (videos, pictures, music, archives, installers, disc images, PDFs and
  e-books, fonts) and on the same drive. Left alone, with the reason shown: anything in a Windows or program folder, game
  and program data (an update can change it in place, which would change every copy), copies on different drives, and
  anything that may be edited. It keeps the copy that already has the most names, then the oldest. It only ticks:
  nothing is replaced until you press **Replace with hard links** and say yes.
- **Hide** (Leftovers, Big & old, Duplicates): **Hide** on a row leaves it out of the lists from now on, and **Hide
  all: Safe / Usually safe / Careful / Don't unless you know** leaves out every file with that label (press again to
  show them). **Hidden (n)** lists what you hid one by one, with a search, **Show again** and **Show all again**. Nothing
  is hidden until you do it, and hiding changes nothing on the disk.

Not in aGoldenStorage: registry cleaning, removing preinstalled apps, System Restore points, Windows.old, the page file
and the hibernation file. It doesn't touch any of those.

## Split

Cuts one big file, or a whole folder, into parts that can sit on several drives, and puts it back together later.
The tab goes step by step: **what to split**, **part size**, **where the parts go**, then it splits. Nothing is sent anywhere.

- **Part size**: 4 GB (just under what a FAT32 USB key or memory card can hold), 25 GB, **Fill each drive** (one part as big
  as each ticked drive's free room allows), a number of equal parts, or your own size (from 1 MB).
- **Where the parts go**: tick drives, or add folders. **By free space** fills the first one and goes on with the next,
  **Evenly** takes turns, **By hand** lets you type how many parts each one gets. A yellow stretch on each drive's bar shows
  the room the parts will take; 64 MB is always left free. Nothing is ticked for you.
- **What is written**: on each drive, a folder `<name>.agsplit` with that drive's parts (`<name>.001`, `<name>.002`…) and a
  small `agsplit.json` describing the whole set: its name, size and SHA-256 checksum, and each part's file name, size and
  SHA-256 checksum. Names only: no folder, no drive and no user name is in it, so the parts can be given to someone else
  as they are. The parts are plain slices: put end to end in order they are the file again, so they can be joined
  without this app (`copy /b` on Windows, `cat` on Linux). A folder is cut as one standard `.tar` stream (never
  written to the disk); links inside it are left out.
- **Your split files**: the app remembers where it wrote parts and looks there by itself; **Look on all drives again** also
  looks on every drive (folders named `….agsplit`, up to two folders deep). A drive that isn't plugged in shows as parts
  missing, with where each one was last seen on this computer. Search box; ✕ hides one from the list (nothing is deleted).
- **Join**: every part is read and compared with its checksum first; a missing or damaged part is named, with its place,
  before anything is written. The result is compared with the original's checksum, and never written over something that
  is already there. **Check the parts** does the reading without joining. **Join…** takes any part or `agsplit.json` you
  point at.
- **Options** (all off until you turn them on; also in Settings → Split): **Read the parts back after writing them**,
  **Move the original to the Recycle Bin when done** (Linux: the Trash; only after every part was read back and matched,
  otherwise the original is never touched), **Open the parts' folder when done**.
- Stopping a split removes the parts written so far. **Delete the parts…** asks first.
- Not there yet: a password, making it smaller first, a repair part, and moving parts between drives from the app.

## What works only as administrator

Everything works without administrator rights. As administrator (close aGoldenStorage, right-click it and choose **Run as
administrator**, or [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)'s **Run as administrator** switch on its card), aGoldenStorage can also:

- **Fast drive reading** (Settings → Reading the drives → Fast): a whole NTFS drive's file table is read directly (a whole
  drive in seconds).
- **Clean** Windows' temporary files, Windows Update downloads, the Delivery Optimization cache, the full memory dump
  (`MEMORY.DMP`), NVIDIA driver installer leftovers and Windows' old setup logs.
- **Read the folders only administrators can open**, so Space counts them too.

## Settings

Every switch starts off: Space scans also make the search list, Keep the search lists up to date, Remove for good, showing leftovers used in the last 30 days, Minimize and Close to the system
tray, Start with Windows (Linux: Start when I sign in), Ask before quitting, Check for updates when the app opens, and
Install right away when I press Check for updates. The theme follows your system's light or dark setting until you
pick one. **Reading the drives** is **Normal** (Fast works only as administrator). **Settings → AI/Internet:** **Internet** starts off (while it's off, nothing in the app goes online except update checks, which have their own switches) and **Who answers ✨** starts at **Off** (no ✨ button anywhere, nothing ever sent to an AI). **Backup** is off. Logs are kept on this computer only.

- **On a wide window** every group is a card, in 2 or 3 columns, with one search on top (it also finds near matches), and Updates and the Danger zone across the bottom. **Where the app is** shows the .exe (AppImage) with **Show** and **Move…** (Start with Windows and the shortcuts follow it).
- **Backup (optional, off):** the save icon next to Settings. A copy of the app's settings (your keys only in a copy locked with a password) goes to the places you pick: **a folder** (OneDrive, Google Drive or Dropbox folders work too), **a USB key** (copied when it's plugged in) or **WebDAV / Nextcloud** (only while Internet is on), each change, once a day or only when you press. **Lock with a password** encrypts the copy (AES-256-GCM, key from your password with scrypt); **Compare** shows what a copy would change and **Bring back** restores it. Copies are kept in `C:\Users\<you>\aGolden\aGoldenStorage\Backups` (Linux `~/aGolden/aGoldenStorage/Backups`) and the places you picked.
- **Logs:** the app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at most 512 KB, one older file kept; Reset empties it). Nothing is sent. **Export my logs** saves a copy with personal details taken out first (your user name, this computer's name, your home folder, e-mail and internet addresses, keys) and shows it before you save it.
- **Start setup:** a path of steps you can jump along, each step's settings as large cards with what you changed and **Undo**, Back and Next always in view.
- **Touch screens:** swipe left or right to change tabs.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenStorage`:
  `Settings` (its settings, saved scans, Find's search lists, your AI keys if you add any, encrypted, and `logs` with its own errors), `Files` (files you choose to save, unless you pick another folder) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenStorage`.
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenStorage` (Linux `~/.config/aGoldenStorage`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself).
- **Keys and passwords (your AI keys, and the WebDAV and Backup passwords) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time).
  One an earlier version kept in plain text is encrypted the first time it's read.
- **AI starts at Off and Internet starts off.** Until you pick an AI in Settings → AI/Internet, no ✨ button shows anywhere in the app and nothing is ever sent to an AI.
- **Download:** `aGoldenStorage.exe` (Windows) or `aGoldenStorage.AppImage` (Linux, allow it to run with `chmod +x`) from
  [Releases](https://github.com/SirGoldenTaco/agoldenstorage-public/releases), or install it from [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public). Nothing to install.

## What it writes on this computer

While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online.

- Its settings (with the list of files and folders you chose to hide in Clean up: their full paths, kept only here and sent nowhere, not even with **Ask AI**), saved scans, Find's search lists (`find\`), your AI keys if you add any (encrypted) and its error log (`logs\`), in its `Settings` folder
  (`C:\Users\<you>\aGolden\aGoldenStorage\Settings`, Linux `~/aGolden/aGoldenStorage/Settings`). Files you choose to save go to
  `C:\Users\<you>\aGolden\aGoldenStorage\Files` (Linux `~/aGolden/aGoldenStorage/Files`) unless you pick another folder.
- **Your files, only when you ask:** cleaning (Recycle Bin by default) and **Replace with hard links** (the ticked copies' own data is replaced).
- **Split, only when you ask:** the parts and their `agsplit.json`, in a folder `<name>.agsplit` on each drive or folder you ticked; the joined file, where you choose. What the app remembers about them is in its `Settings` folder, on this computer only and sent nowhere (`split.json`): the folders where parts were written or found, the folders you added to the list, the split files you hid, and the folder each part was last seen in (so a part on a drive that isn't plugged in can be named with its place). **Delete the parts…** removes that set's notes too.
- Start with Windows (only if you turn it on): one entry in the "run at sign-in" list of your Windows account.

## What it connects to

- **GitHub**, only when you press **Check for updates** (or turn on the automatic check): `github.com`, where this page's
  "newest release" address points (the newest version) and, when you choose to update, the file's plain download link.
  GitHub doesn't count either one against its hourly limit.
- **The AI you pick** (Settings → AI/Internet, starts at Off), only when you press **✨ Ask AI** and say yes to the pop-up: the text shown in it, with your key. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Other service:** the address you typed; **On this PC (Ollama):** `127.0.0.1:11434`, which never leaves your computer. Nothing else, and never by itself.
- A source link under the answer opens in your browser only when you click it.
- **WebDAV / Nextcloud**, only if you turned on Backup with a WebDAV place and Internet is on: the backup copy, to the address you typed.
- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

## Programs it starts

No script, and Windows PowerShell only for **Force close** after your **Yes** (see Pop-ups and command windows). On Windows: `agsread.exe` for each scan (the app's own reader, copied from the app into `C:\Users\<you>\aGolden\aGoldenStorage\bin` and checked against its SHA-256 before every start, built from
`desktop/helper/AgsRead.cs` with the C# compiler that comes with Windows: it only reads file sizes, without a window;
with **Fast** and administrator rights it opens the drive read-only to read its file table) and when the Split tab lists the drives (`agsread.exe drives`: each drive's letter, name, size, free room and file system; nothing on the drives is opened), `net.exe session` once (does the app run as administrator?), `reg.exe query`
(read-only, for Leftovers), both without a window, and, only when you choose to update, one visible command window
("Updating aGoldenStorage", announced first by an in-app pop-up) that waits for the app to close, puts the new .exe in place of the old one and starts it. On Linux: `df` (the drives) and `flatpak list` (for Leftovers).

## Removing it

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete your saved scans, Find's search lists and its settings, with your AI keys and its error log. **Files you saved stay** unless you tick the box below, and so do Backup's copies (`Backups`, and the places you picked): delete them yourself if you want them gone.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **Files you saved stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenStorage.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenStorage`
(its `Files` folder holds what you saved: keep it if you want it). If you turned on *Start with Windows*, turn it off first.

**Linux:** Close it (also from the tray) and delete `aGoldenStorage.AppImage`, then `~/aGolden/aGoldenStorage`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app.

## Pop-ups and command windows

Every question and message is the app's own pop-up, in its own look. A command window shows only in two cases, and an
in-app pop-up says so first, with what it does: while an update installs (**Update to v…**, **Force update**, or
**Install right away when I press Check for updates**: Windows' own command prompt waits for the app to close, puts the
new version in place of the old .exe, opens the app again and closes itself), and for **Reset the app** / **Uninstall**
in the Danger zone (it finishes the job once the app has closed).

**Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run. **No** leaves everything as it is.

The **Quit …?** question (shown when **Ask before quitting** is on) has a **Don't ask again** box: ticking it and pressing **Quit** turns **Ask before quitting** off, and Settings turns it back on. No other pop-up has such a box; the Danger zone and anything that moves or deletes files ask every time.

## Checking it yourself

- **The code:** everything the app runs is in this repo (`desktop/` and `web/`).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines (Windows and Linux); nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenStorage.exe -R SirGoldenTaco/agoldenstorage-public
  gh attestation verify aGoldenStorage.AppImage -R SirGoldenTaco/agoldenstorage-public
  ```
- **SHA-256 and VirusTotal:** every release lists each file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **No log server:** the app has no address to send logs or reports to.

## Build it yourself

```
cd desktop
xcopy /E /I ..\web web
npm install
npm run dist
```

## What changed

See [CHANGELOG.md](CHANGELOG.md). In the app: **Settings → Suggest or report a bug** (it opens this page; the app itself sends nothing).

## Licence

MIT, see [LICENSE](LICENSE). A hobby project, provided as is, without warranty.
