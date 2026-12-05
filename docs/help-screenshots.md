# Help page screenshots

The help page (`/help`) shows a dashed placeholder for each screenshot below until the file exists. To add one:

1. Capture it for every locale in `src/assets/screenshots/<locale>/light/`, with the file name given here.
2. Add the name to `screenshotNames` and to the glob in `src/components/screenshots.ts`.
3. In each `src/components/help/content/<lang>.ts`, replace the `pendingScreenshot` block with a `shot` block, and write its `alt` text in that language from what the image shows.

Match the existing screenshots. Use light mode, the window size of `05-finished.png`, and the Trip photos sample folder. Crop to the window and compress before you commit.

Optional dark-mode captures go in `src/assets/screenshots/<locale>/dark/<file>.png` with matching dimensions and window crop. `<Screenshot>` picks them up automatically when present and falls back to `light/` otherwise.

| File | Section | What to show |
| --- | --- | --- |
| `11-export-folder-menu.png` | Where files go | Export Copies selected, with the folder menu open: Choose Another Folder…, Show in Finder, and Forget Folder. |
| `12-grant-access.png` | Where files go | The Mac App Store build after you drop a single HEIC file with Balanced JPEG and Replace Originals. The open panel shows "To save converted images next to the originals, Underpressured needs access to…" and the Grant Access button. |
| `13-conversion-hint.png` | Formats and codecs | The Web preset (Original output) after you drop two or three HEIC files. The rows are skipped with "Can't write HEIC yet. Choose JPEG or PNG to convert". |
| `14-settings-support.png` | Settings | Settings, Support tab, with all links: Documentation, Email, Report an Issue on GitHub…, Contribute a Translation…, and Privacy Policy. |
| `15-settings-updates.png` | Privacy and updates | The GitHub (direct distribution) build, Settings > General, scrolled to the Updates section with Automatically check for updates. |

`10-settings-general.png` doesn't show the Presets section with Reset Presets…. If you retake it, include that section so the page can drop the text-only description.
