# aGoldenStorage

What takes room on your drives, and cleaning it up. For Windows and Linux. Everything stays on your computer: nothing
is sent anywhere.

> ⚠️ **Removing files can't always be undone, and removing the wrong one can break a program or lose your data.** aGoldenStorage never ticks anything for you and sends removed files to the Recycle Bin by default, but you decide what goes. Look at what you tick, and keep a backup of anything important before a big clean-up.

## Special thanks

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-clean-light.png"><img src="docs/screenshots/storage-clean-light.png" width="420" alt="Clean up → Big & old (nothing ticked)"></a><br><b>Clean up → Big & old (nothing ticked)</b></td><td align="center" valign="top"><a href="docs/screenshots/storage-settings-dark.png"><img src="docs/screenshots/storage-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/storage-space-dark.png"><img src="docs/screenshots/storage-space-dark.png" width="420" alt="Space (Detailed, a made-up folder)"></a><br><b>Space (Detailed, a made-up folder)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code, taken in a preview mode. Paths and files shown are made up (`C:\Users\You\…`).</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## Space

Pick a drive (or **Scan a folder…**) and press **Scan**. Two views (the **Basic / Detailed** switch, also in Settings):

- **Basic:** a map of the folder you're in (each box as big as the room it takes) and a list of what's in it, biggest first.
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

## Clean up

**Be careful here.** Each kind has its own risk, for example:
- **Junk:** programs rebuild these by themselves, but the first start after a clean-up can be slower (caches, shader caches), and some programs or websites may sign you out.
- **Leftovers:** a folder can look unused and still belong to something: a portable program, a game's saves, a program installed without an uninstall entry. Use **Look inside** first.
- **Big & old:** an old file can still be one you need (a disk image, an installer you can't download again, a video you never backed up).
- **Duplicates:** a program may need its own copy of a file in its own folder. Remove duplicates among your own files (pictures, videos, downloads), not inside program or game folders.
- **Remove for good** (off) skips the Recycle Bin: nothing can be brought back after that.

**Nothing is removed without its list of files, and nothing in a list is ticked until you tick it.** Removed files go
to the Recycle Bin (Linux: the Trash), unless you turn on **Settings → Remove for good** (off). Windows itself deletes
for good a file it can't put in the Recycle Bin (on a USB stick or a network drive, or bigger than the Recycle Bin can
hold); aGoldenStorage doesn't decide that.

- **Junk:** caches and leftovers programs rebuild by themselves, each with its size: temporary files (only ones
  untouched for a day), Windows Update downloads, Delivery Optimization, crash dumps and error reports, the full memory
  dump, the thumbnail cache, graphics shader caches (NVIDIA, AMD, Intel, DirectX), Brave's, Chrome's and Edge's caches,
  Discord's cache, Steam's download leftovers (Linux: the thumbnail cache, ~/.cache, Steam's leftovers). Ticking a place
  opens the list of every file it holds, all unticked: tick the ones to remove (**Tick all** and a search box help).
  Windows' temporary files, Windows Update downloads, Delivery Optimization and the full memory dump need administrator
  rights (see above); without them they're listed but can't be cleaned. The Recycle Bin / Trash itself isn't on the list:
  empty it from Windows or your file manager.
- **Leftovers:** folders left behind by things that aren't installed any more: Steam game folders, shader caches, Proton
  data (saves may be inside!), unfinished downloads and Workshop items of games that are gone; on Windows, folders in
  AppData, ProgramData and Program Files that no installed program or Start menu entry matches (folders changed in the
  last 30 days are left out unless you turn that on). **Look inside** before removing one: nothing is ticked for you.
  On Windows, finding installed programs reads the uninstall list in the registry (`reg query`, read-only).
- **Big & old:** the big files from the last scan, by size and by how long since they changed, plus old installers,
  disk images and archives in Downloads. Nothing ticked.
- **Duplicates:** files with exactly the same content (same size, then the same first 64 KB, then the same whole file),
  in a folder you choose. Only files of 1 MB or more are compared (the screen says so; **Settings → Duplicates**
  changes it, down to 100 KB). **Keep the newest** or **Keep the oldest** ticks all but one of each when you press it; it
  never lets you remove every copy.

Not in aGoldenStorage: registry cleaning, removing preinstalled apps, System Restore points, Windows.old, the page file
and the hibernation file. It doesn't touch any of those.

## Settings

Every switch starts off: Remove for good, showing leftovers used in the last 30 days, Minimize and Close to the system
tray, Start with Windows (Linux: Start when I sign in), Ask before quitting, Check for updates when the app opens, and
Install right away when I press Check for updates. The theme follows your system's light or dark setting until you
pick one.

## What it writes on this computer

- Its settings and saved scans, in its own settings folder (`%APPDATA%\aGoldenStorage` on Windows,
  `~/.config/aGoldenStorage` on Linux). Files you choose to save go to Documents/aGoldenStorage unless you pick
  another folder.
- Start with Windows (only if you turn it on): one entry in the "run at sign-in" list of your Windows account.

## What it connects to

Only GitHub, and only when you press **Check for updates** (or turn on the automatic check): `api.github.com` for the
newest version of this page's release and, when you choose to update, the file itself from GitHub.

## Programs it starts

No PowerShell and no script. On Windows: `net.exe session` once (does the app run as administrator?), `reg.exe query`
(read-only, for Leftovers), both without a window, and, only when you choose to update, one visible command window
("Updating aGoldenStorage") that waits for the app to close, puts the new .exe in place of the old one and starts it. On Linux: `df` (the drives) and `flatpak list` (for Leftovers).

## Removing it

> ⚠️ **Reset the app** and **Uninstall and delete its settings** can't be undone: they delete your saved scans and its settings. Plain **Uninstall** keeps them, so you get them back if you install the app again.

Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app asks once more;
nothing happens unless you say Yes. **Reset the app** deletes its settings folder (settings and saved scans) and opens
it again; **Uninstall** removes its shortcuts and its "start with Windows" entry, then a small visible command window
deletes the app; **Uninstall and delete its settings** does both. Files you saved yourself are never deleted.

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

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). A hobby project, provided as is, without warranty.
