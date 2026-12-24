---
title: The service worker
summary: Works offline after the first visit, picks up new versions, and leaves the compendium alone.
---
See [[pin-backup-offline|The PIN, backups, installing and working offline]].

@@ ^
**`VERSION`** is the app's version, and the name of its cache. It's the one place the version is written: the build copies it into the footer. Changing it is what tells phones there's a new version. **`CORE`** is what's saved when the app is first opened: the page, the manifest and the icons.

@@ "self.addEventListener("install""
**Install**: save the core files, then take over at once (`skipWaiting`) rather than waiting for every open copy of the app to close.

**Activate**: delete every cache with an older version's name, and start handling the open pages (`clients.claim`).

@@ "self.addEventListener("fetch""
**Every request:**

- Anything but a GET passes straight through.
- Anything under `compendium/` is left alone: the Code Compendium has its own service worker, and without this the app's would save a compendium page as the app's offline copy.
- **The page**: network first, saving a fresh copy each time; with no connection, the saved copy.
- **The app's own files and Google Fonts**: the saved copy at once if there is one, while a fresh copy is fetched and saved in the background for next time ("stale while revalidate"). Fonts from Google arrive "opaque" (the page can't read them), and those are saved too.
