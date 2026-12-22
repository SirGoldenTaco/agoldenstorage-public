## What changed

- **Fixed: Check for updates works while Internet is off.** Internet (Settings → AI/Internet) starts off, and while it was off the update check was refused too, though the app says update checks still work.
- **Fixed: on Linux, Update installs the new version.** The downloaded AppImage was taken for an incomplete file and thrown away, so nothing was installed.
- **Big text:** text size is the window's real zoom now, so a narrow-window layout is picked for 150%/200% text as for a smaller window; the update line in the top row stays inside a narrow window.
- **Phone and tablet:** tabs four to a row on a phone (three at big text on a small phone), a list row's buttons go under its name at big text, the drives sit side by side on a tablet and the map next to its list on a wide one.
- **Clean-up:** the app's files no longer carry the private build's own look-check tool, two code notes that named another app of the author's, or two unused text lines ("Sign in", "Username") left from a feature that isn't in this app.
- **Languages:** many messages, tooltips and settings that still showed in English are now translated in all 14 other languages (with a local AI model, then checked).

No new internet connections, and every setting stays off.
