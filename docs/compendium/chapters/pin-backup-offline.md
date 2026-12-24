---
title: The PIN, backups, installing and working offline
summary: What the PIN protects and what it doesn't, keeping a backup, installing the app, and how it works with no signal.
shots: 390-light-0-pin
---
## The PIN

The app asks for a 4-digit PIN when it opens, and again after two minutes away ([[app/1040-pin-lock.js]]). It keeps the history private from anyone else **using the app on this phone**. It is a privacy screen, **not encryption**: the history itself is stored as plain text, and the PIN is stored as a hash, which is quick to check.

Quick to check means quick to guess, too. There are only 10,000 four-digit PINs, so someone with the stored hash could simply try them all:

```try
id: pin-guess
title: How long 10,000 guesses take
kind: logic
show: h53, hashPin
ideas: Make the hash slower: wrap the work in a loop that hashes 1000 times, and see how long all the guesses take then | Try a 6-digit PIN: change `10000` to `1000000`
---
const salt = 'k3j9x2ab', secret = '2512';
const stored = hashPin(secret, salt);
const t0 = performance.now();
let found = null;
for (let i = 0; i < 10000 && !found; i++) {
  const pin = String(i).padStart(4, '0');
  if (hashPin(pin, salt) === stored) found = pin;
}
print(`Found ${found} after ${Number(found) + 1} tries in ${(performance.now() - t0).toFixed(1)} ms.`);
```

That's fine for what it's for, but it's why the PIN shouldn't be thought of as a lock on the data.

## Backups

**Save a backup** downloads the whole history as a file (`light-of-advent-backup-2026-12-24.json`). **Restore a backup** reads one back: on this phone, or on a new one. The PIN, the theme and today's progress aren't in it ([[app/1010-backup.js]]). Restoring replaces what's on the phone.

## Installing

On Android the Install button shows the browser's own prompt; on an iPhone it shows how to use **Share → Add to Home Screen** ([[app/1030-install.js]]). Installed, the app opens full screen with the crown of light as its icon.

## Working offline

The **service worker** ([[sw.js]]) keeps a copy of the app's files on the phone the first time it's opened, so it opens with no signal. Its cache is named after the version, so a new version is fetched as soon as the phone is online, and the old copy is thrown away. It leaves the compendium (`compendium/`) to its own service worker.

## Two copies to share

The build also makes two single files that open straight from a phone's files, with no web address: the **standalone** copy (icons inside, with the PIN lock) and the **blank** copy, for giving to someone else: no history, and no PIN until they choose one.
