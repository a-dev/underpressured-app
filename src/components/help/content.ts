/**
 * All help page text. Keep it plain data so an i18n pass can move it into
 * one file per locale. Inline markup uses the validated rich-text grammar.
 */

import { siteConfig } from "../../shared/config/site";
import type { Table } from "../../shared/types/table";
import type { ScreenshotName } from "../screenshots";

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: readonly string[] }
  | { type: "table"; table: Table }
  | { type: "shot"; name: ScreenshotName; alt: string }
  /** A screenshot that docs/help-screenshots.md asks for and the repo does not have yet. */
  | { type: "pending"; file: string; caption: string };

export type Section = { id: string; title: string; blocks: readonly Block[] };

export const meta = {
  title: "Underpressured help: presets, formats, and where files go",
  description:
    "How to use Underpressured on Mac: presets, Replace Originals and Export Copies, supported formats, results, settings, shortcuts, and what each message means.",
  socialTitle: "Underpressured help",
  socialDescription:
    "Learn how Underpressured compresses, converts, and resizes images on your Mac, and what to do when an image is skipped or fails.",
} as const;

export const intro = {
  title: "Underpressured help",
  whatsNew: { text: `What’s new in ${siteConfig.currentVersion} →`, href: "/#whats-new" },
  navLabel: "Help topics",
} as const;

export const sections: readonly Section[] = [
  {
    id: "how-it-works",
    title: "How it works",
    blocks: [
      {
        type: "p",
        text: "Choose a preset, choose where the results go, and drop images or folders onto the window. Underpressured scans the folders, skips what it can’t read, and processes several images at once within a fixed memory budget. You can keep dropping files while it works.",
      },
      {
        type: "shot",
        name: "04-processing",
        alt: "The Underpressured window during a batch. Balanced JPEG and Export Copies are selected, and each finished photo shows its old size, new size, and percentage saved. The footer reads 11 of 19, 13.8 MB saved.",
      },
      { type: "p", text: "You can add images in several ways:" },
      {
        type: "list",
        items: [
          "Drop files or folders onto the window, or onto the app’s icon in the Dock.",
          "Click the empty window, or choose File > Open… (<kbd>⌘O</kbd>).",
          "In Finder, Control-click an image and choose Open With > Underpressured.",
        ],
      },
      {
        type: "p",
        text: "Each drop becomes a batch. A batch keeps the preset and destination that were selected when you added it. So you can drop one folder with Web, switch to Small, and drop the next folder while the first one is still running.",
      },
      {
        type: "p",
        text: "Inside a dropped folder, the app skips hidden files, symbolic links, and packages such as app bundles. It also skips files that aren’t images and counts them in the summary. A hidden file that you drop by itself is processed. If a file is already waiting or processing, the second copy is skipped as “Already in the queue”.",
      },
      {
        type: "p",
        text: "While images are processing, the app keeps your Mac from falling asleep when idle.",
      },
      { type: "h3", text: "Cancel and quit" },
      {
        type: "p",
        text: "Click Cancel in the footer or press <kbd>⌘.</kbd> to stop the whole queue, including a folder scan in progress. Images that are already done keep their results. An image that is being saved finishes saving. The app deletes any half-written temporary files.",
      },
      {
        type: "p",
        text: "Closing the window quits the app. If images are still processing, the app asks first. <kbd>Return</kbd> chooses Cancel and Quit, and <kbd>Esc</kbd> keeps it running.",
      },
    ],
  },
  {
    id: "presets",
    title: "Presets",
    blocks: [
      {
        type: "p",
        text: "A preset is a named set of processing settings. The badges at the top of the window are your presets, and the blue one is active. Each preset stores these settings:",
      },
      {
        type: "list",
        items: [
          "Output format. Original keeps JPEG as JPEG and PNG as PNG. JPEG and PNG convert every image to that format.",
          "Quality, from 0 to 100. Higher quality keeps more detail, and lower quality makes smaller files.",
          "Lossless, which ignores Quality and keeps the image data intact where the format allows it.",
          "A resize rule that limits the width, the height, or the long edge.",
          "Keep metadata, which keeps EXIF, GPS, IPTC, and XMP data. Without it, the app removes them.",
        ],
      },
      {
        type: "p",
        text: "The destination isn’t part of a preset. You set it once in the bar below the presets, as [Where files go](#where-files-go) explains.",
      },
      {
        type: "shot",
        name: "03-preset-popover",
        alt: "The editor for the Screenshots PNG preset: name, Output Format set to PNG, a Quality slider at 70, a Lossless checkbox, Resize Rule set to None, Keep metadata checked, and Duplicate and Delete buttons.",
      },
      { type: "h3", text: "Starter presets" },
      {
        type: "p",
        text: "The app comes with four presets, and Balanced JPEG is active the first time you open it.",
      },
      {
        type: "table",
        table: {
          caption: "Starter presets",
          columns: ["Preset", "Quality", "Long edge", "Output", "Metadata"],
          rows: [
            ["Balanced JPEG", "80", "No limit", "JPEG", "Removed"],
            ["Web", "80", "2048 px", "Original", "Removed"],
            ["Small", "60", "1080 px", "Original", "Removed"],
            ["Screenshots PNG", "70", "No limit", "PNG", "Kept"],
          ],
        },
      },
      {
        type: "p",
        text: "Web and Small use Original, so they only accept JPEG and PNG files. For HEIC, WebP, and other formats, use Balanced JPEG or Screenshots PNG, or set a preset’s output format to JPEG or PNG.",
      },
      { type: "h3", text: "Edit and organize presets" },
      {
        type: "list",
        items: [
          "Click a preset to make it active. Click the active preset again, or choose Presets > Edit Active Preset…, to open its editor. Changes apply as you make them.",
          "Click <kbd>+</kbd> to copy the active preset. The copy becomes active, so you can rename it and change its settings.",
          "Use Duplicate and Delete at the bottom of the editor.",
          "Drag a preset to a new position, or choose Move Earlier or Move Later from its context menu or the Presets menu.",
          "Press <kbd>⌘1</kbd> to <kbd>⌘9</kbd> to switch to one of the first nine presets.",
        ],
      },
      {
        type: "p",
        text: "You can keep up to 20 presets, and two of them can have the same name. The app always keeps at least one. Editing a preset doesn’t change images that are already in the queue.",
      },
      {
        type: "p",
        text: "Undo (<kbd>⌘Z</kbd>) and Redo (<kbd>⇧⌘Z</kbd>) cover every preset change: adding, duplicating, deleting, moving, and editing a setting. One drag of the Quality slider is one step. Undo history lasts until you quit the app.",
      },
      {
        type: "p",
        text: "To go back to the four starters, open Settings > General and click Reset Presets…. This removes your own presets, and you can’t undo it.",
      },
      { type: "h3", text: "Resizing" },
      {
        type: "p",
        text: "Choose Max width, Max height, or Max long edge, and enter a limit in pixels. Images keep their aspect ratio and never get larger, so a small image passes through at its own size. The row shows the old and new dimensions.",
      },
      { type: "h3", text: "What Lossless does" },
      {
        type: "list",
        items: [
          "A PNG keeps every pixel. Only the file gets smaller.",
          "A JPEG that isn’t resized is rewritten without decoding it, so its image data stays exactly the same.",
          "A resized JPEG, or an image converted to JPEG, can’t stay exactly the same. The app saves it at visually lossless quality and says so on its row.",
          "JPEG has no transparency, so transparent areas still turn white.",
        ],
      },
    ],
  },
  {
    id: "where-files-go",
    title: "Where files go",
    blocks: [
      {
        type: "p",
        text: "The bar under the presets switches between Replace Originals and Export Copies. A change applies to images you add next, not to images already in the queue.",
      },
      {
        type: "shot",
        name: "09-replace-originals",
        alt: "Replace Originals is selected in the bar under the presets, and the Move original to Trash checkbox is turned on.",
      },
      { type: "h3", text: "Replace Originals" },
      {
        type: "p",
        text: "The compressed image is saved in place of the original, with the same name. Turn on Move original to Trash if you want to keep the originals in the Trash instead of overwriting them. Some network drives and external disks have no Trash. There, the image fails with “No Trash on this volume”, and the original stays where it is.",
      },
      {
        type: "p",
        text: "When a preset converts the format, the app saves `photo.jpg` next to `photo.heic` and then removes `photo.heic`, or moves it to the Trash.",
      },
      { type: "h3", text: "Export Copies" },
      {
        type: "p",
        text: "The originals stay as they are, and the results go to an Export folder you choose. A dropped folder keeps its subfolders inside the Export folder. Files you drop on their own go to the top level of the Export folder. The app doesn’t scan the Export folder, even if it is inside a folder you drop.",
      },
      {
        type: "p",
        text: "The folder button next to Export Copies opens a menu with Choose Another Folder…, Show in Finder, and Forget Folder. Forget Folder switches back to Replace Originals. If the Export folder is on a disk that is disconnected, images fail with “Export folder unavailable”. Reconnect the disk, or choose another folder.",
      },
      {
        type: "pending",
        file: "11-export-folder-menu.png",
        caption:
          "The Export folder menu: Choose Another Folder…, Show in Finder, and Forget Folder.",
      },
      {
        type: "p",
        text: "If the Export folder already has a file with the same name, the new file gets a number, as in `photo-2.jpg`. The app overwrites only an unchanged file that it exported earlier, never one of your other files.",
      },
      {
        type: "p",
        text: "An image that is already as small as it can get is still copied to the Export folder unchanged, so the folder ends up complete. Unsupported files aren’t copied.",
      },
      { type: "h3", text: "How files are saved" },
      {
        type: "p",
        text: "The app writes each result to a temporary file first. Right before it saves, it checks that the original hasn’t changed since processing started. If another app edited the original in the meantime, the image fails with “File changed while processing”, and both files stay as they were. Saved files keep the original’s dates, Finder tags, and permissions.",
      },
      { type: "h3", text: "Folder access in the Mac App Store version" },
      {
        type: "p",
        text: "The Mac App Store version runs in the macOS sandbox. When you drop a single file, macOS lets the app change that file but not create new files in its folder. A conversion such as HEIC to JPEG creates a new file, so the app first asks for access to the folder. Click Grant Access. If you cancel, conversions in that folder fail with “No permission to access this file or folder”.",
      },
      {
        type: "p",
        text: "The app doesn’t ask when you drop a whole folder, when you use Export Copies, or when the format stays the same. It asks for the Export folder only once, if it can’t write to the folder you used before, for example after you move from the GitHub version.",
      },
      {
        type: "pending",
        file: "12-grant-access.png",
        caption:
          "The panel that asks for access to a folder, with the message “To save converted images next to the originals, Underpressured needs access to…” and the Grant Access button.",
      },
    ],
  },
  {
    id: "formats",
    title: "Formats and codecs",
    blocks: [
      {
        type: "p",
        text: "Underpressured reads seven formats and saves JPEG or PNG. The output depends on the preset’s output format:",
      },
      {
        type: "table",
        table: {
          caption: "Output format by input format",
          columns: ["You drop", "Original", "JPEG", "PNG"],
          rows: [
            ["JPEG", "JPEG", "JPEG", "PNG"],
            ["PNG", "PNG", "JPEG, transparent areas turn white", "PNG"],
            ["HEIC, WebP, TIFF, AVIF, JPEG XL", "Skipped, with a hint to convert", "JPEG", "PNG"],
          ],
        },
      },
      {
        type: "p",
        text: "With Original, a HEIC or WebP image is skipped with a message such as “Can’t write HEIC yet. Choose JPEG or PNG to convert”. Pick a preset that saves JPEG or PNG and drop the image again.",
      },
      {
        type: "pending",
        file: "13-conversion-hint.png",
        caption:
          "The file list with the Web preset after dropping HEIC photos. The rows are skipped with “Can’t write HEIC yet. Choose JPEG or PNG to convert”.",
      },
      {
        type: "p",
        text: "GIF, RAW camera files, animated images, and multi-page TIFFs aren’t supported. They appear as skipped, with the reason on the row.",
      },
      {
        type: "p",
        text: "A converted file gets a `.jpg` or `.png` extension. With Original, the extension stays as it was, so `IMG_0042.JPG` keeps its capital letters.",
      },
      { type: "h3", text: "Codecs" },
      {
        type: "list",
        items: [
          "JPEG files are saved with [jpegli], a JPEG encoder from Google. It writes progressive JPEGs at the preset’s quality.",
          "Lossy PNG uses quantizr to reduce the number of colors. The app keeps the reduced version only if it stays above a quality floor set by Quality. Otherwise the PNG keeps all its colors, and the row says “kept full color”. At Quality 98 or higher, PNG output is lossless.",
          "Lossless PNG uses [oxipng], which makes the file smaller without changing any pixels.",
          "Resizing uses Apple’s vImage with a Lanczos filter in linear light.",
        ],
      },
      {
        type: "p",
        text: "The [benchmarks page](/benchmarks) compares these codecs with Apple’s ImageIO on real photos and screenshots.",
      },
      { type: "h3", text: "Color and metadata" },
      {
        type: "p",
        text: "The app keeps each image’s color profile. When it re-encodes a CMYK image, it converts it to sRGB. Only lossless PNG keeps 16 bits per color channel. HDR gain maps are removed, and the row shows “HDR removed”.",
      },
      {
        type: "p",
        text: "Photos stay upright whether or not you keep metadata. When the app changes the pixels, it rotates them to match the camera’s orientation tag.",
      },
    ],
  },
  {
    id: "results",
    title: "Results and previews",
    blocks: [
      {
        type: "p",
        text: "Each row shows a preview, the file name and folder, the size before and after, and the change in percent. Most rows show a negative number, which is the share of the original size you saved. A positive number means the file got larger, which can happen when you convert or resize.",
      },
      {
        type: "shot",
        name: "07-missing-output",
        alt: "Results for a Trip photos folder. Each row has a thumbnail, the size before and after, and the percentage saved. One row has a gray info icon because its file was moved.",
      },
      {
        type: "p",
        text: "Until a preview is ready, the slot at the start of the row shows the status:",
      },
      {
        type: "table",
        table: {
          caption: "Row status icons",
          columns: ["Icon", "Meaning"],
          rows: [
            ["Clock", "Waiting"],
            ["Spinner", "Processing"],
            ["Thumbnail", "Optimized"],
            ["Faded thumbnail", "Skipped, already optimized with these settings"],
            ["Gray circle", "Skipped for another reason, or cancelled"],
            ["Orange warning", "Failed. The reason is on the right side of the row."],
            ["Gray info icon", "The saved file was moved or deleted after processing."],
          ],
        },
      },
      {
        type: "p",
        text: "To turn previews off, open Settings > General and turn off Show previews in the file list.",
      },
      { type: "h3", text: "Summary and filters" },
      {
        type: "p",
        text: "When the queue is done, the footer shows the number of images and the total space saved. Click Optimized, Skipped, Failed, or Cancelled to show only those rows.",
      },
      {
        type: "shot",
        name: "08-filter-failed",
        alt: "The file list filtered to failed files. One row, damaged.jpg, shows an orange warning and the reason it failed.",
      },
      { type: "h3", text: "Open, Quick Look, and Show in Finder" },
      {
        type: "list",
        items: [
          "Press <kbd>Space</kbd> to see the selected files in Quick Look. The arrow keys move through the list while Quick Look is open.",
          "Press <kbd>Return</kbd> or double-click to open the files.",
          "Control-click a row and choose Show in Finder.",
        ],
      },
      {
        type: "p",
        text: "These commands use the compressed file. For a skipped image, they use the exported copy or the original. <kbd>⌘</kbd>-click or <kbd>⇧</kbd>-click to select several rows.",
      },
      { type: "h3", text: "Already optimal and already optimized" },
      {
        type: "p",
        text: "If the compressed file isn’t smaller and the format and dimensions stay the same, the app keeps the original and marks the row “Already optimal”.",
      },
      {
        type: "p",
        text: "Every file the app saves gets an optimization mark with the settings it used. If you drop the same file again with the same settings, the app skips it as “Already optimized with these settings”. If the file has changed since, or you use other settings, the app processes it again.",
      },
      { type: "h3", text: "Clear" },
      {
        type: "p",
        text: "Clear empties the list when nothing is processing. It doesn’t change any files, and you can’t undo it.",
      },
    ],
  },
  {
    id: "settings",
    title: "Settings",
    blocks: [
      { type: "p", text: "Choose Underpressured > Settings… or press <kbd>⌘,</kbd>." },
      {
        type: "shot",
        name: "10-settings-general",
        alt: "Settings, General tab: a Language note, three Notifications switches, and the Show previews in the file list switch.",
      },
      { type: "h3", text: "General" },
      {
        type: "list",
        items: [
          "Notify when processing finishes sends a notification when everything you added is done. macOS asks for permission the first time. If notifications are blocked, the app shows a button that opens System Settings.",
          "Only notify when Underpressured is in the background is on by default. Turn it off to get a notification even while the app is in front.",
          "Bounce the Dock icon when processing finishes is off by default. The icon bounces once, and only while the app is in the background. It works whether or not notifications are on.",
          "Show previews in the file list is on by default.",
          "Reset Presets… replaces all presets with the four starters.",
        ],
      },
      {
        type: "p",
        text: "A notification arrives once per run. A run lasts until everything you added is done, so several drops in a row end in one notification. The GitHub version also has an Updates section in this tab.",
      },
      { type: "h3", text: "Support" },
      {
        type: "p",
        text: "The Support tab links to this website, the support email, GitHub issues, translation contributions, and the privacy policy.",
      },
      {
        type: "pending",
        file: "14-settings-support.png",
        caption:
          "Settings, Support tab: Documentation, Email, Report an Issue on GitHub…, Contribute a Translation…, and Privacy Policy.",
      },
    ],
  },
  {
    id: "privacy-and-updates",
    title: "Privacy and updates",
    blocks: [
      {
        type: "p",
        text: "Underpressured processes every image on your Mac. It doesn’t upload images, needs no account, and collects no analytics. The [privacy policy](/privacy) has the details.",
      },
      { type: "h3", text: "Mac App Store or GitHub" },
      {
        type: "p",
        text: "Both versions have the same features. The Mac App Store version runs in the sandbox, so it sometimes asks for folder access, and it updates through the App Store. The GitHub version updates itself.",
      },
      {
        type: "p",
        text: "The first time you open the Mac App Store version, it takes over the presets and settings of the GitHub version. After that, the GitHub version starts with the default settings. Choose your Export folder once more in the Mac App Store version so it can write there.",
      },
      { type: "h3", text: "Updates in the GitHub version" },
      {
        type: "p",
        text: "The app checks for updates only if you allow automatic checks, or when you choose Underpressured > Check for Updates…. It reads a feed on GitHub Pages and downloads from GitHub Releases. It always asks before installing. If images are processing, it waits until the queue is done before it installs and restarts.",
      },
      {
        type: "pending",
        file: "15-settings-updates.png",
        caption:
          "Settings, General tab in the GitHub version, with the Updates section and Automatically check for updates.",
      },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    blocks: [
      {
        type: "p",
        text: "Underpressured is available in English, Spanish, Brazilian Portuguese, German, French, Arabic, Japanese, and Simplified Chinese. It uses your Mac’s language and falls back to English.",
      },
      { type: "p", text: "To use another language for Underpressured only:" },
      {
        type: "list",
        items: [
          "Open Apple menu > System Settings > General > Language & Region.",
          "Under Applications, click <kbd>+</kbd>, then choose Underpressured and a language.",
          "Quit and reopen Underpressured if the language doesn’t change right away.",
        ],
      },
      {
        type: "p",
        text: "The app has no language setting of its own. Settings > General shows which language macOS picked. The names of the starter presets follow the language, but presets you created or renamed keep their names.",
      },
      {
        type: "p",
        text: "AI tools drafted the translations, and native speakers haven’t reviewed them yet. If a word looks wrong, open Settings > Support and click Contribute a Translation….",
      },
    ],
  },
  {
    id: "shortcuts",
    title: "Keyboard shortcuts",
    blocks: [
      {
        type: "table",
        table: {
          caption: "Keyboard shortcuts",
          columns: ["Shortcut", "Action"],
          rows: [
            ["<kbd>⌘O</kbd>", "Choose files or folders"],
            ["<kbd>⌘1</kbd> to <kbd>⌘9</kbd>", "Switch to one of the first nine presets"],
            ["<kbd>⌘Z</kbd>", "Undo a preset change"],
            ["<kbd>⇧⌘Z</kbd>", "Redo a preset change"],
            ["<kbd>⌘.</kbd>", "Cancel the queue"],
            ["<kbd>Space</kbd>", "Quick Look the selected files"],
            ["<kbd>Return</kbd>", "Open the selected files"],
            ["<kbd>↑</kbd> <kbd>↓</kbd>", "Move through the file list"],
            ["<kbd>⌘,</kbd>", "Open Settings"],
            ["<kbd>⌘?</kbd>", "Open Underpressured Help"],
          ],
        },
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    blocks: [
      {
        type: "p",
        text: "When an image is skipped or fails, its row says why. Filter the list to Skipped or Failed to see only those rows.",
      },
      {
        type: "table",
        table: {
          caption: "Troubleshooting messages",
          cellWrap: "wrap",
          columns: ["Message", "What to do"],
          rows: [
            [
              "Already in the queue",
              "The same file is already waiting or processing. Nothing to do.",
            ],
            [
              "Already optimal",
              "A smaller file wasn’t possible with these settings, so the original stays. Try a lower quality or a resize rule.",
            ],
            [
              "Already optimized with these settings",
              "Underpressured saved this file earlier with the same settings. Change the preset to process it again.",
            ],
            [
              "Can’t write HEIC yet. Choose JPEG or PNG to convert",
              "The preset uses Original. Choose a preset that saves JPEG or PNG.",
            ],
            [
              "Unsupported: GIF",
              "GIF, RAW, animated images, and multi-page TIFFs aren’t supported.",
            ],
            [
              "Can’t read this image",
              "macOS can’t decode the file. It may be damaged. Try opening it in Preview.",
            ],
            [
              "File changed while processing",
              "Another app changed the original. Drop it again when that app is done.",
            ],
            [
              "File or folder no longer exists",
              "The file was moved or deleted before it was processed.",
            ],
            [
              "Export folder unavailable",
              "The Export folder is missing, or its disk is disconnected. Reconnect it or choose another folder.",
            ],
            [
              "No permission to access this file or folder",
              "In the Mac App Store version, drop the folder instead of the file, or click Grant Access when asked. Otherwise, check the file’s permissions in Finder.",
            ],
            [
              "No Trash on this volume",
              "This disk has no Trash. Turn off Move original to Trash, or use Export Copies.",
            ],
            [
              "Not enough disk space",
              "Free up space on the destination disk and drop the files again.",
            ],
            [
              "Output saved; couldn’t remove the original",
              "The converted file is saved, but the original is still there. Delete it yourself.",
            ],
            [
              "Couldn’t preserve Lossless JPEG quality",
              "Try again. If it keeps happening, turn off Lossless.",
            ],
            [
              "Couldn’t encode this image (codec error)",
              "Try again. If it keeps happening, send the image to support.",
            ],
          ],
        },
      },
      { type: "h3", text: "A file got bigger" },
      {
        type: "p",
        text: "The app keeps the original automatically only when the format and dimensions stay the same. A conversion, for example from a small PNG to JPEG or from HEIC to PNG, can produce a larger file, and the row then shows a positive percentage. Try the other output format, or use Export Copies so the original stays.",
      },
      { type: "h3", text: "Some files didn’t appear" },
      {
        type: "p",
        text: "Files that aren’t images, hidden files, and symbolic links inside a dropped folder are left out on purpose. The summary counts the ignored files. If the app couldn’t open something you dropped, the footer shows “Some paths could not be read”. Click it to see which paths and why.",
      },
      { type: "h3", text: "Still stuck" },
      {
        type: "p",
        text: `Write to [${siteConfig.supportEmail}](${siteConfig.supportMailto}), use the [support form](/support), or [open an issue on GitHub](${siteConfig.urls.githubIssues}). Include your macOS and app versions, the preset, and the exact message.`,
      },
    ],
  },
];
