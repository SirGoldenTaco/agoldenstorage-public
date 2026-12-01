## What changed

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
