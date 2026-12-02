# What changed in aGoldenStorage

Newest first. Each release on GitHub also lists the files changed since the one before.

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
