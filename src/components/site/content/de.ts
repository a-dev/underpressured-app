export const layout = {
  skipLink: "Zum Inhalt springen",
  lastUpdated: "Zuletzt aktualisiert: {date}",
  socialImageAlt:
    "Symbol der App Underpressured mit dem englischen Text „Compress, convert, and resize images on Mac. Process a folder of images together.“",
} as const;

export const header = {
  languageLabel: "Sprache",
} as const;

export const footer = {
  label: "Fußzeile",
  links: [
    { href: "/help", label: "Hilfe", hint: "Anleitungen und Antworten" },
    {
      href: "/compare",
      label: "Vergleich",
      hint: "Im Vergleich zu anderen Apps",
    },
    { href: "/benchmarks", label: "Benchmarks", hint: "Tempo und Dateigröße" },
    { href: "/support", label: "Support", hint: "Schreib dem Entwickler" },
    {
      href: "/privacy",
      label: "Datenschutz",
      hint: "Was auf deinem Mac bleibt",
    },
  ],
  license: "MIT-Lizenz, 2026",
  builtBy: "entwickelt von",
} as const;

export const notFound = {
  title: "Underpressured, Seite nicht gefunden",
  heading: "Diese Seite gibt es nicht.",
  text: "Vielleicht ist der Link veraltet oder die Adresse falsch. Auf der Startseite erfährst du mehr über Underpressured und seine Benchmarks.",
  navLabel: "Seite nicht gefunden",
  home: "Zurück zu Underpressured",
  support: "Support kontaktieren",
} as const;
