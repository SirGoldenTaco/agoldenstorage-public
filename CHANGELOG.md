# What changed in aGoldenStorage

Newest first. Each release on GitHub also lists the files changed since the one before.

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
