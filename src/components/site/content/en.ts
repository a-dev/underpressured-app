export const layout = {
  skipLink: "Skip to content",
  lastUpdated: "Last updated: {date}",
  socialImageAlt:
    "Underpressured app icon with the words ‘Compress, convert, and resize images on Mac. Process a folder of images together.’",
} as const;

export const header = {
  languageLabel: "Language",
} as const;

export const footer = {
  label: "Footer",
  links: [
    { href: "/help", label: "Help", hint: "Guides and answers" },
    { href: "/compare", label: "Compare", hint: "How it stacks up" },
    { href: "/benchmarks", label: "Benchmarks", hint: "Speed and size results" },
    { href: "/support", label: "Support", hint: "Write to the developer" },
    { href: "/privacy", label: "Privacy", hint: "What stays on your Mac" },
  ],
  license: "MIT License, 2026",
  builtBy: "built by",
} as const;

export const notFound = {
  title: "Underpressured, page not found",
  heading: "This page isn't here.",
  text: "The link may be out of date, or the address may be incorrect. Return to the homepage to read about Underpressured and its benchmarks.",
  navLabel: "Page not found",
  home: "Back to Underpressured",
  support: "Contact support",
} as const;
