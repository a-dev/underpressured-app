/**
 * All home page text. Keep it plain data so an i18n pass can move it into
 * one file per locale. Headings are written in sentence case; CSS sets the
 * capitals, so languages without letter case are not affected.
 */

import { siteConfig } from "../../shared/config/site";

export const links = {
  appStore: siteConfig.urls.appStore,
  githubRelease: siteConfig.urls.githubReleases,
  source: siteConfig.urls.githubRepo,
  changelog: siteConfig.urls.changelog,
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
  titleLines: ["Compress", "Them all"],
  lead: "Underpressured shrinks a whole folder of images on your Mac in one go. It compresses, converts to JPEG or PNG, and resizes, then shows what each file saved.",
  promise: "No account, no uploads, no subscription.",
  appStoreAlt: "Download on the Mac App Store",
  github: "Download from GitHub",
  meta: [siteConfig.processorRequirements, siteConfig.operatingSystem, "8 languages"],
  whatsNew: { text: `What’s new in ${siteConfig.currentVersion} →`, href: "#whats-new" },
  stickers: { free: "Free", new: "NEW: previews in the file list" },
  shot: {
    name: "05-finished",
    alt: "The Underpressured window after a batch: a list of photos, each with a preview, its old and new size, and the percentage saved. The footer reads 19 images, 32 MB saved.",
  },
} as const;

export const moves = {
  title: "Three moves",
  lead: "Most batches take three moves and a few seconds.",
  steps: [
    {
      title: "Pick a preset",
      text: "Balanced JPEG, Web, Small, Screenshots PNG, or your own. Switch between them with ⌘1, ⌘2, and so on.",
      shot: {
        name: "02-preset-web",
        alt: "The preset bar with Web selected, above an empty drop area.",
      },
    },
    {
      title: "Drop images",
      text: "Drop files or whole folders onto the window. The app skips hidden files and anything that isn’t an image.",
      shot: {
        name: "04-processing",
        alt: "A batch in progress: 11 of 19 images are done, and each finished row shows its savings.",
      },
    },
    {
      title: "Check the result",
      text: "Each row shows a preview, the new size, and the percentage saved. Your preset stays selected, so next time it’s two moves.",
      shot: {
        name: "05-finished",
        alt: "The finished batch: every row shows a preview, the new size, and the percentage saved.",
      },
    },
  ],
} as const;

export const formats = {
  titleLines: ["In: almost anything", "Out: JPEG or PNG"],
  lead: "Drop any of seven common formats and get back JPEG or PNG, which every browser, app, and CMS can open. JPEG and PNG files can also keep their format.",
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
      text: "For screenshots and graphics. Lossy mode picks a smaller palette without going below your quality floor. Lossless keeps every pixel.",
      stat: "28%",
      statText: "smaller screenshots with lossless, pixels unchanged",
    },
  ],
  unsupported: "Not supported: GIF, RAW, animated images, multi-page TIFF.",
  measured: { text: "How we measured →", href: "/benchmarks" },
} as const;

export const bands = [
  {
    id: "presets",
    title: "Same as last time",
    text: "A preset holds the output format, quality, lossless mode, a resize rule, and whether to keep metadata. Make up to 20, drag to reorder, and undo any edit with ⌘Z.",
    bullets: [
      "Resize by width, height, or the long edge. Images never get bigger.",
      "Lossless mode keeps every PNG pixel and every JPEG coefficient.",
      "Keep or strip EXIF, GPS, IPTC, and XMP.",
    ],
    shot: {
      name: "03-preset-popover",
      alt: "The preset editor for Screenshots PNG: output format, quality slider, lossless switch, resize rule, and a Keep metadata checkbox.",
    },
  },
  {
    id: "destination",
    title: "Replace, trash, or keep both",
    text: "Overwrite the originals, send them to the Trash, or leave them alone and save copies to an export folder. Dropped folders keep their structure inside it.",
    bullets: [
      "Each file is saved to a temporary copy first and swapped in only when the save succeeds, so a failed save leaves the original intact.",
      "Dates, Finder tags, and permissions carry over.",
      "If a name is taken, the new file gets a number, like photo-2.jpg. The app never overwrites an unrelated file.",
    ],
    shot: {
      name: "09-replace-originals",
      alt: "Replace Originals is selected, with the Move original to Trash option turned on.",
    },
  },
  {
    id: "results",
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
  text: "Everything runs on your Mac. Underpressured doesn’t upload images or collect personal data, and it needs no account. The source code is on GitHub, so you don’t have to take our word for it.",
  links: [
    { text: "Privacy policy →", href: "/privacy" },
    { text: "Source code →", href: links.source },
  ],
} as const;

export const whatsNew = {
  id: "whats-new",
  title: `New in ${siteConfig.currentVersion}`,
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
  title: "FAQ",
  items: [
    {
      question: "Will my photos look worse?",
      answer:
        "At the starter settings you shouldn’t see a difference at 1:1 zoom. Lossless mode changes no pixels at all.",
    },
    {
      question: "Does it upload my images?",
      answer: "No. Everything happens on your Mac, and the app needs no account.",
    },
    {
      question: "App Store or GitHub?",
      answer:
        "Same app. The App Store version runs in the sandbox and updates through the App Store. The GitHub version updates itself.",
    },
    {
      question: "Which Mac do I need?",
      answer: `A Mac with ${siteConfig.processorRequirements} and ${siteConfig.operatingSystem}.`,
    },
    {
      question: "How is it different from ImageOptim or Clop?",
      answer:
        "The [comparison page](/compare) covers price, formats, privacy, and when another app is the better pick.",
    },
    {
      question: "Is it really free?",
      answer: "Yes. Free and open source, with no ads and no in-app purchases.",
    },
  ],
} as const;

export const outro = {
  before: "That's it. Easy as ",
  word: "fuck",
  wordHint: "blurred word, click to toggle",
  after: ". Just works.",
} as const;
