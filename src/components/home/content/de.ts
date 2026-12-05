import { siteConfig } from "../../../shared/config/site";

export const links = {
  appStore: siteConfig.urls.appStore,
  githubRelease: siteConfig.urls.githubReleases,
  source: siteConfig.urls.githubRepo,
  changelog: siteConfig.urls.changelog,
} as const;

export const meta = {
  title: "Underpressured: Bilder stapelweise komprimieren auf dem Mac",
  description:
    "Underpressured ist eine kostenlose Open-Source-App für den Mac. Komprimiere, konvertiere und skaliere einen ganzen Ordner voller Bilder auf einmal. Kein Konto, kein Upload, kein Abo.",
  socialTitle: "Underpressured: Bilder auf dem Mac komprimieren, konvertieren und skalieren",
  socialDescription:
    "Komprimiere, konvertiere und skaliere ein Bild oder einen ganzen Ordner auf deinem Mac. Underpressured ist kostenlos und Open Source.",
} as const;

export const hero = {
  titleLines: ["Komprimier", "sie alle"],
  lead: "Underpressured verkleinert einen ganzen Ordner voller Bilder auf deinem Mac in einem Rutsch. Die App komprimiert, konvertiert in JPEG oder PNG und skaliert. Danach zeigt sie, wie viel jede Datei eingespart hat.",
  promise: "Kein Konto, kein Upload, kein Abo.",
  appStoreAlt: "Laden im Mac App Store",
  github: "Von GitHub laden",
  meta: [siteConfig.processorRequirements, "macOS 27 oder neuer", "8 Sprachen"],
  whatsNew: {
    text: `Neu in ${siteConfig.currentVersion} →`,
    href: "#whats-new",
  },
  stickers: { free: "Gratis", new: "NEU: Vorschauen in der Dateiliste" },
  shot: {
    name: "05-finished",
    alt: "Das Fenster von Underpressured nach einem Durchlauf: eine Liste von Fotos, jedes mit Vorschau, alter und neuer Größe und eingespartem Anteil in Prozent. In der Fußzeile steht: 19 Bilder, 32 MB eingespart.",
  },
} as const;

export const moves = {
  title: "Drei Handgriffe",
  lead: "Die meisten Durchläufe brauchen drei Handgriffe und ein paar Sekunden.",
  steps: [
    {
      title: "Voreinstellung wählen",
      text: "Ausgewogenes JPEG, Web, Klein, Bildschirmfotos PNG oder eine eigene. Wechsle mit ⌘1, ⌘2 und so weiter.",
      shot: {
        name: "02-preset-web",
        alt: "Die Leiste mit den Voreinstellungen, Web ist ausgewählt, darunter ein leerer Ablagebereich.",
      },
    },
    {
      title: "Bilder ablegen",
      text: "Zieh Dateien oder ganze Ordner auf das Fenster. Versteckte Dateien und alles, was kein Bild ist, überspringt die App.",
      shot: {
        name: "04-processing",
        alt: "Während der Verarbeitung: 11 von 19 Bildern sind fertig, jede fertige Zeile zeigt ihre Einsparung.",
      },
    },
    {
      title: "Ergebnis prüfen",
      text: "Jede Zeile zeigt eine Vorschau, die neue Größe und die Einsparung in Prozent. Deine Voreinstellung bleibt ausgewählt, beim nächsten Mal sind es also nur zwei Handgriffe.",
      shot: {
        name: "05-finished",
        alt: "Der fertige Durchlauf: Jede Zeile zeigt eine Vorschau, die neue Größe und die Einsparung in Prozent.",
      },
    },
  ],
} as const;

export const formats = {
  titleLines: ["Rein: fast alles", "Raus: JPEG oder PNG"],
  lead: "Leg eines von sieben gängigen Formaten ab, heraus kommt JPEG oder PNG. Beides öffnet jeder Browser, jede App und jedes CMS. JPEG- und PNG-Dateien können auch ihr Format behalten.",
  inputLabel: "Du legst ab",
  outputLabel: "Du bekommst",
  inputs: [
    { name: "JPEG", keepsFormat: true },
    { name: "PNG", keepsFormat: true },
    { name: "HEIC", keepsFormat: false },
    { name: "WebP", keepsFormat: false },
    { name: "TIFF", keepsFormat: false },
    { name: "AVIF", keepsFormat: false },
    { name: "JPEG XL", keepsFormat: false },
  ],
  actions: ["komprimieren", "konvertieren", "skalieren"],
  outputs: [
    {
      name: "JPEG",
      codec: "jpegli",
      text: "Für Fotos. Progressive Codierung mit der Qualität deiner Voreinstellung. Im verlustfreien Modus schreibt die App ein JPEG neu, ohne seine Pixel anzutasten.",
      stat: "−11 %",
      statText: "kleiner als mit Apple ImageIO bei gleicher sichtbarer Qualität",
    },
    {
      name: "PNG",
      codec: "quantizr · oxipng",
      text: "Für Bildschirmfotos und Grafiken. Im verlustbehafteten Modus wählt die App eine kleinere Palette, ohne unter deine Mindestqualität zu fallen. Verlustfrei bleibt jedes Pixel erhalten.",
      stat: "28 %",
      statText: "kleinere Bildschirmfotos im verlustfreien Modus, Pixel unverändert",
    },
  ],
  unsupported: "Nicht unterstützt: GIF, RAW, animierte Bilder, mehrseitige TIFFs.",
  measured: { text: "So haben wir gemessen →", href: "/benchmarks" },
} as const;

export const bands = [
  {
    id: "presets",
    title: "Wie beim letzten Mal",
    text: "Eine Voreinstellung speichert Ausgabeformat, Qualität, verlustfreien Modus, eine Skalierungsregel und ob Metadaten erhalten bleiben. Leg bis zu 20 an, sortiere sie per Drag-and-drop und mach jede Änderung mit ⌘Z rückgängig.",
    bullets: [
      "Skalieren nach Breite, Höhe oder langer Kante. Bilder werden nie größer.",
      "Der verlustfreie Modus erhält jedes PNG-Pixel und jeden JPEG-Koeffizienten.",
      "EXIF, GPS, IPTC und XMP behalten oder entfernen.",
    ],
    shot: {
      name: "03-preset-popover",
      alt: "Der Editor der Voreinstellung Bildschirmfotos PNG: Ausgabeformat, Qualitätsregler, Schalter für verlustfrei, Skalierungsregel und ein Kontrollkästchen „Metadaten beibehalten“.",
    },
  },
  {
    id: "destination",
    title: "Ersetzen, wegwerfen oder beides behalten",
    text: "Überschreib die Originale, leg sie in den Papierkorb oder lass sie, wie sie sind, und speichere Kopien in einem Exportordner. Abgelegte Ordner behalten dort ihre Struktur.",
    bullets: [
      "Jede Datei wird zuerst als temporäre Kopie gespeichert und erst nach erfolgreichem Speichern ausgetauscht. Schlägt das Speichern fehl, bleibt das Original unversehrt.",
      "Datumsangaben, Finder-Tags und Zugriffsrechte werden übernommen.",
      "Ist ein Name schon vergeben, bekommt die neue Datei eine Nummer, etwa foto-2.jpg. Eine fremde Datei überschreibt die App nie.",
    ],
    shot: {
      name: "09-replace-originals",
      alt: "„Originale ersetzen“ ist ausgewählt, die Option „Original in den Papierkorb legen“ ist eingeschaltet.",
    },
  },
  {
    id: "results",
    title: "Sieh dir das Ergebnis an",
    text: "Die Dateiliste zeigt für jedes optimierte Bild eine Vorschau, die neue Größe und die Einsparung in Prozent. Öffne es mit Quick Look, in einer App oder zeig es im Finder.",
    bullets: [
      "Wurde eine Ausgabedatei verschoben oder gelöscht, steht das in ihrer Zeile.",
      "Filtere nach fehlgeschlagenen oder übersprungenen Dateien und lies in klaren Worten, warum.",
      "Lass dich per Mitteilung oder hüpfendem Dock-Symbol benachrichtigen, wenn ein längerer Durchlauf im Hintergrund fertig ist.",
    ],
    shot: {
      name: "07-missing-output",
      alt: "Ergebnisse für einen Ordner mit Urlaubsfotos: Jede Zeile zeigt eine Vorschau, die Größe vorher und nachher und die Einsparung in Prozent.",
    },
    extraShot: {
      name: "08-filter-failed",
      alt: "Die Liste, gefiltert nach fehlgeschlagenen Dateien: damaged.jpg mit dem Grund für den Fehler.",
    },
  },
] as const;

export const privacy = {
  title: "Deine Fotos bleiben zu Hause",
  text: "Alles läuft auf deinem Mac. Underpressured lädt keine Bilder hoch, erhebt keine personenbezogenen Daten und braucht kein Konto. Der Quellcode liegt auf GitHub, du musst uns also nicht einfach glauben.",
  links: [
    { text: "Datenschutzerklärung →", href: "/privacy" },
    { text: "Quellcode →", href: links.source },
  ],
} as const;

export const whatsNew = {
  id: "whats-new",
  title: `Neu in ${siteConfig.currentVersion}`,
  items: [
    "Vorschauen aller optimierten Bilder in der Dateiliste",
    "Auf Wunsch hüpft das Dock-Symbol, wenn ein Durchlauf fertig ist",
    "Mitteilungen auf Wunsch auch, wenn die App im Vordergrund ist",
    "„Abbrechen“ stoppt das Durchsuchen eines Ordners sofort",
    "Große verlustbehaftete PNGs bleiben im Speicherbudget",
  ],
  link: { text: "Alle Änderungen →", href: links.changelog },
} as const;

export const faq = {
  title: "FAQ",
  items: [
    {
      question: "Sehen meine Fotos danach schlechter aus?",
      answer:
        "Mit den Standardeinstellungen solltest du bei 100 % Zoom keinen Unterschied sehen. Der verlustfreie Modus verändert überhaupt keine Pixel.",
    },
    {
      question: "Lädt die App meine Bilder hoch?",
      answer: "Nein. Alles passiert auf deinem Mac, und die App braucht kein Konto.",
    },
    {
      question: "App Store oder GitHub?",
      answer:
        "Es ist dieselbe App. Die Version aus dem App Store läuft in der Sandbox und bekommt Updates über den App Store. Die Version von GitHub aktualisiert sich selbst.",
    },
    {
      question: "Welchen Mac brauche ich?",
      answer: `Einen Mac mit ${siteConfig.processorRequirements} und macOS 27 oder neuer.`,
    },
    {
      question: "Was unterscheidet sie von ImageOptim oder Clop?",
      answer:
        "Die [Vergleichsseite](/compare) behandelt Preis, Formate und Datenschutz und sagt, wann eine andere App besser passt.",
    },
    {
      question: "Ist sie wirklich kostenlos?",
      answer: "Ja. Kostenlos und Open Source, ohne Werbung und ohne In-App-Käufe.",
    },
  ],
} as const;

export const outro = {
  before: "Das war’s. ",
  word: "Scheißeinfach",
  wordHint: "verschwommenes Wort, zum Ein- und Ausblenden klicken",
  after: ". Läuft.",
} as const;
