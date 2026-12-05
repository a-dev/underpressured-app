/**
 * All home page text. Keep it plain data so an i18n pass can move it into
 * one file per locale. Headings are written in sentence case; CSS sets the
 * capitals, so languages without letter case are not affected.
 */

export const links = {
  appStore: "https://apps.apple.com/app/underpressured/id6828201625",
  githubRelease: "https://github.com/a-dev/underpressured/releases/latest",
  source: "https://github.com/a-dev/underpressured",
  changelog: "https://github.com/a-dev/underpressured/blob/main/CHANGELOG.md",
} as const;

export const meta = {
  title: "Underpressured: batch image compression for Mac",
  description:
    "Underpressured is a free, open-source Mac app. Compress, convert, and resize a whole folder of images at once. No account, no uploads, no subscription.",
  socialTitle: "Underpressured: compresses, converts, and resizes images on Mac",
  socialDescription:
    "Compress, convert, and resize one image or a folder of images on your Mac. Underpressured is free and open source.",
} as const;

export const hero = {
  kicker: "Version 1.2.0 · Free · Open source",
  title: "Compress them all",
  lead: "Underpressured shrinks a whole folder of images on your Mac in one go. It compresses, converts to JPEG or PNG, and resizes, then shows exactly how much weight each file lost.",
  promise: "No account, no uploads, no subscription.",
  appStoreAlt: "Download on the Mac App Store",
  github: "Download from GitHub",
  meta: ["Apple Silicon", "macOS 27 or later", "8 languages"],
  whatsNew: { text: "What’s new in 1.2.0 →", href: "#whats-new" },
  sticker: "NEW: previews in the file list",
  shot: {
    name: "05-finished",
    alt: "The Underpressured window after a batch: a list of photos, each with a preview, its old and new size, and the percentage saved. The footer reads 19 images, 32 MB saved.",
  },
} as const;

export const moves = {
  title: "Three moves",
  lead: "No wizard, no settings maze. Most batches take three moves and a few seconds.",
  note: "Next time? Two moves. Your preset stays put.",
  steps: [
    {
      title: "Pick a preset",
      text: "Balanced JPEG, Web, Small, Screenshots PNG, or your own. Number keys switch between them.",
      shot: {
        name: "02-preset-web",
        alt: "The preset bar with Web selected, above an empty drop area.",
      },
    },
    {
      title: "Drop images",
      text: "Drop files or whole folders onto the window. Hidden files and non-images are skipped.",
      shot: {
        name: "04-processing",
        alt: "A batch in progress: 11 of 19 images are done, and each finished row shows its savings.",
      },
    },
    {
      title: "Check the result",
      text: "Each row shows a preview, the new size, and the percentage saved.",
      shot: {
        name: "05-finished",
        alt: "The finished batch: every row shows a preview, the new size, and the percentage saved.",
      },
    },
  ],
} as const;

export const formats = {
  titleLines: ["In: almost anything", "Out: JPEG or PNG"],
  lead: "Drop seven common formats. Get back the two every browser, app, and CMS opens. JPEG and PNG can also stay as they are.",
  inputLabel: "You drop",
  outputLabel: "You get",
  inputs: [
    { name: "JPEG", keepsFormat: true },
    { name: "PNG", keepsFormat: true },
    { name: "HEIC", keepsFormat: false },
    { name: "WebP", keepsFormat: false },
    { name: "TIFF", keepsFormat: false },
    { name: "AVIF", keepsFormat: false },
    { name: "JPEG XL", keepsFormat: false },
  ],
  actions: ["compress", "convert", "resize"],
  resizeNote: ["Lanczos in linear light.", "Never enlarges."],
  outputs: [
    {
      name: "JPEG",
      codec: "jpegli",
      text: "For photos. Progressive encoding at your preset’s quality. Lossless mode rewrites a JPEG without touching its pixels.",
      stat: "−11%",
      statText: "smaller than Apple ImageIO at the same visual quality",
    },
    {
      name: "PNG",
      codec: "quantizr · oxipng",
      text: "For screenshots and graphics. Lossy finds a smaller palette above a quality floor. Lossless keeps every pixel.",
      stat: "28%",
      statText: "smaller screenshots with lossless, pixels unchanged",
    },
  ],
  legend: "can also stay in its own format",
  unsupported: "Not supported: GIF, RAW, animated images, multi-page TIFF.",
  measured: { text: "How we measured →", href: "/benchmarks" },
} as const;

export const bands = [
  {
    id: "presets",
    kicker: "01 · Presets",
    title: "Same as last time",
    text: "A preset holds the output format, quality, lossless mode, a resize rule, and whether to keep metadata. Make up to 20, drag to reorder, and undo any edit with ⌘Z.",
    bullets: [
      "Resize by width, height, or the long edge. Images never get bigger.",
      "Lossless keeps every PNG pixel and every JPEG coefficient.",
      "Keep or strip EXIF, GPS, IPTC, and XMP.",
    ],
    shot: {
      name: "03-preset-popover",
      alt: "The preset editor for Screenshots PNG: output format, quality slider, lossless switch, resize rule, and a Keep metadata checkbox.",
    },
  },
  {
    id: "destination",
    kicker: "02 · Destination",
    title: "Replace, trash, or keep both",
    text: "Overwrite the originals, send them to the Trash, or leave them alone and save copies to an export folder. Dropped folders keep their structure inside it.",
    bullets: [
      "Every file is written to a temporary copy first, then swapped in. A failed save never breaks an original.",
      "Dates, Finder tags, and permissions carry over.",
      "Name clashes get a number, like photo-2.jpg. Unrelated files are never overwritten.",
    ],
    shot: {
      name: "09-replace-originals",
      alt: "Replace Originals is selected, with the Move original to Trash option turned on.",
    },
  },
  {
    id: "results",
    kicker: "03 · Results · New in 1.2",
    title: "See what you got",
    text: "The file list shows a preview of every optimized image, its new size, and the percentage saved. Quick Look it, open it, or reveal it in Finder.",
    bullets: [
      "If an output file was moved or deleted, its row tells you.",
      "Filter to failed or skipped files and read why, in plain words.",
      "Get a notification or a Dock bounce when a long batch ends in the background.",
    ],
    shot: {
      name: "07-missing-output",
      alt: "Results for a trip photos folder: each row shows a preview, the size before and after, and the percentage saved.",
    },
    extraShot: {
      name: "08-filter-failed",
      alt: "The list filtered to failed files: damaged.jpg, with the reason it failed.",
    },
  },
] as const;

export const privacy = {
  title: "Your photos stay home",
  text: "Everything runs on your Mac. Underpressured doesn’t upload images, doesn’t collect personal data, and doesn’t need an account. The source code is on GitHub, so you don’t have to take our word for it.",
  links: [
    { text: "Privacy policy →", href: "/privacy" },
    { text: "Source code →", href: links.source },
  ],
} as const;

export const whatsNew = {
  id: "whats-new",
  title: "New in 1.2.0",
  items: [
    "Previews of every optimized image in the file list",
    "An optional Dock bounce when a batch finishes",
    "Notifications even when the app is in front, if you want them",
    "Cancel stops a folder scan right away",
    "Large lossy PNGs stay within the memory budget",
  ],
  link: { text: "Full changelog →", href: links.changelog },
} as const;

export const faq = {
  title: "Asked a lot",
  items: [
    {
      question: "Will my photos look worse?",
      answer: [
        "At the starter settings you shouldn’t see a difference at 1:1 zoom. Lossless mode changes no pixels at all.",
      ],
    },
    {
      question: "Does it upload my images?",
      answer: ["No. Everything happens on your Mac, and the app needs no account."],
    },
    {
      question: "App Store or GitHub?",
      answer: [
        "Same app. The App Store version runs in the sandbox and updates through the App Store. The GitHub version updates itself.",
      ],
    },
    {
      question: "Which Mac do I need?",
      answer: ["A Mac with Apple Silicon and macOS 27 or later."],
    },
    {
      question: "How is it different from ImageOptim or Clop?",
      answer: [
        "The ",
        { text: "comparison page", href: "/compare" },
        " covers price, formats, privacy, and when another app is the better pick.",
      ],
    },
    {
      question: "Is it really free?",
      answer: ["Yes. Free and open source, with no ads and no in-app purchases."],
    },
  ],
} as const;
