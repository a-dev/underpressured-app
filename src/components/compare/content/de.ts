import { siteConfig } from "../../../shared/config/site";
import type { Table } from "../../../shared/types/table";
import type { Faq, Tool } from "./types";

export const lastChecked = {
  iso: "2026-11-19",
  label: "19. November 2026",
} as const;

export const title = "Welches Tool zur Bildkomprimierung passt zu deinem Mac?";

export const meta = {
  title: "Alternativen zu ImageOptim für den Mac im Vergleich",
  description:
    "ImageOptim, Clop, Zipic, iMazing Converter, Squoosh und weitere im Vergleich: Preis, Formate, Datenschutz und Arbeitsablauf. Mit Hinweisen, wann Underpressured nicht die richtige Wahl ist.",
  socialTitle: title,
  socialDescription:
    "Underpressured und zehn weitere Bild-Tools für den Mac nebeneinander: Preis, Formate, Datenschutz und wann eines der anderen besser passt.",
} as const;

export const page = {
  breadcrumb: "Vergleich",
  navLabel: "Vergleichsthemen",
  overview: { id: "overview", title: "Überblick" },
  features: { id: "features", title: "Funktionen" },
  choice: { id: "choice", title: "Deine Wahl" },
  fit: { id: "fit", title: "Wofür Underpressured gedacht ist" },
  limits: { id: "limits", title: "Wann eine andere App besser passt" },
  faq: { id: "questions", title: "Fragen" },
  try: { id: "try", title: "Probier es mit deinem eigenen Ordner" },
} as const;

export const intro = [
  "Diese Seite vergleicht zehn Tools, die Bilder auf dem Mac verkleinern, darunter ImageOptim, Clop, Zipic und Squoosh. Zu jedem steht hier, was es gut kann, worauf du achten solltest und was es kostet. Underpressured ist meine eigene App. Die Seite sagt deshalb auch, wann eine andere App besser zu dir passt.",
] as const;

export const note = {
  disclosure:
    "Ich entwickle Underpressured. Niemand hat dafür bezahlt, hier aufzutauchen oder wegzubleiben. Jede Angabe zu einer anderen App stammt von deren eigener Website (Link am Ende der Beschreibung) und aus meiner eigenen Erfahrung.",
  checkedLabel: "Zuletzt geprüft",
  checkedFollowUp:
    "Preise ändern sich. Prüf deshalb vor dem Kauf die jeweilige Website. Wenn du einen Fehler findest, [sag mir Bescheid](/support), dann korrigiere ich ihn.",
} as const;

export const appLabels = {
  goodAt: "Stärken",
  keepInMind: "Zu beachten",
} as const;

export const underpressuredLink = {
  text: "Benchmarks: Aufbau, Zahlen und Grenzen",
  href: "/benchmarks",
} as const;

export const table: Table = {
  caption: "Bildkomprimierer für den Mac auf einen Blick",
  columns: [
    "App",
    "Preis",
    "Open Source",
    "Läuft auf",
    "Stapel",
    "Schreibt",
    "Skalieren",
    "Automatisierung",
  ],
  rows: [
    [
      "Underpressured",
      "Kostenlos",
      "Ja, MIT",
      "Mac, Apple Silicon, macOS 27+",
      "Ja",
      "JPEG, PNG",
      "Ja",
      "Keine",
    ],
    [
      "ImageOptim",
      "Kostenlos",
      "Ja, GPL",
      "Mac, macOS 11+",
      "Ja",
      "Gleiches Format wie die Eingabe",
      "Nein",
      "CLI, Finder-Dienste",
    ],
    [
      "iMazing Converter",
      "Kostenlos",
      "Nein",
      "Mac, Windows",
      "Ja",
      "JPEG, PNG aus HEIC",
      "Ja",
      "Keine",
    ],
    [
      "Clop",
      "Gratisversion, Pro einmalig 15 €",
      "Nein",
      "Mac, macOS 14+",
      "Ja",
      "Viele, u. a. WebP, AVIF, JXL",
      "Ja",
      "Zwischenablage, überwachte Ordner",
    ],
    [
      "Zipic",
      "25 pro Tag gratis, einmalig 29,99 $",
      "Nein",
      "Mac, macOS 13+; Windows-Beta",
      "Ja",
      "Viele, u. a. WebP, AVIF, JXL",
      "Ja",
      "Überwachte Ordner, Kurzbefehle, CLI",
    ],
    [
      "Compresto",
      "Ab einmalig 49 $",
      "Nein",
      "Mac, macOS 13+",
      "Ja",
      "Bilder, Video, PDF",
      "Nicht angegeben",
      "Überwachte Ordner",
    ],
    [
      "JPEGmini",
      "50 pro Tag gratis, Pro einmalig 59 $",
      "Nein",
      "Mac, Windows",
      "Ja",
      "JPEG, HEIC",
      "Pro",
      "Überwachte Ordner, Plug-ins",
    ],
    [
      "TinyPNG",
      "20 Bilder gratis, danach Abo",
      "Nein",
      "Web, lädt Dateien hoch",
      "20 auf einmal",
      "Viele, u. a. WebP, AVIF, JXL",
      "Nur per API",
      "API, Plug-ins",
    ],
    [
      "Squoosh",
      "Kostenlos",
      "Ja, Apache 2.0",
      "Jeder Browser, lokal",
      "Nein",
      "Viele, u. a. WebP, AVIF",
      "Ja",
      "Keine",
    ],
    [
      "XnConvert",
      "Privat kostenlos, gewerblich 15 €",
      "Nein",
      "Mac, Windows, Linux",
      "Ja",
      "Rund 70 Formate",
      "Ja",
      "Überwachte Ordner",
    ],
    [
      "Finder: Bild konvertieren",
      "Kostenlos, integriert",
      "Nein",
      "Mac, macOS 12+",
      "Ja",
      "JPEG, PNG, HEIF",
      "Klein, mittel, groß",
      "Kurzbefehle, Automator",
    ],
  ],
  pickRow: 0,
};

export const tools: readonly Tool[] = [
  {
    id: "imageoptim",
    name: "ImageOptim",
    url: "https://imageoptim.com/mac",
    icon: "/images/compare/imageoptim.png",
    summary:
      "ImageOptim ist wohl der bekannteste Bildoptimierer für den Mac. Er ist kostenlos, Open Source (GPL) und seit Jahren im Einsatz. Du ziehst Bilder darauf, und er komprimiert sie an Ort und Stelle neu, mit bewährten Werkzeugen wie MozJPEG, pngquant, Zopfli, Pngcrush und SVGO. Standardmäßig arbeitet er verlustfrei, verlustbehaftete Komprimierung lässt sich einschalten.",
    good: [
      "Verlustfreie Optimierung von JPEG, PNG, GIF und SVG.",
      "Viele PNG-Einstellungen. Wer Zeit zum Ausprobieren mitbringt, bekommt PNG-Dateien nach meiner Erfahrung so klein, wie es eben geht.",
      "Kostenlos und ohne Limits.",
      "Ein Kommandozeilen-Tool, ein Eintrag im Dienste-Menü des Finders und eine Sketch-Integration.",
      "Läuft ab macOS 11, auch auf Intel-Macs.",
    ],
    mind: [
      "Jede Datei behält ihr Format. Skalieren oder Konvertieren gibt es also nicht.",
      "Die Originale werden überschrieben, und es gibt keine gespeicherten Voreinstellungen.",
    ],
  },
  {
    id: "imazing-converter",
    name: "iMazing Converter",
    url: "https://imazing.com/converter",
    icon: "/images/compare/imazing-converter.png",
    summary:
      "Ein kostenloser Konverter von den Machern von iMazing. Er wandelt iPhone-Fotos im HEIC-Format und Videos in HEVC in Formate um, die andere Apps und Menschen öffnen können.",
    good: [
      "HEIC in JPEG oder PNG und HEVC-Video in H.264-MP4.",
      "Einstellungen für Qualität und Auflösung, EXIF behalten oder entfernen, Farbprofile mit erweitertem Farbraum.",
      "Für Mac und Windows erhältlich.",
    ],
    mind: [
      "Er konvertiert Apples Formate, komprimiert aber kein JPEG oder PNG, das du schon hast.",
    ],
  },
  {
    id: "clop",
    name: "Clop",
    url: "https://lowtechguys.com/clop/",
    icon: "/images/compare/clop.png",
    summary:
      "Ein Mac-Tool, das Dateien beim Kopieren und Ziehen komprimiert. Kopierst du ein Bild, komprimiert Clop es direkt in der Zwischenablage, und du fügst eine kleinere Datei ein. Ziehst du Dateien auf die Ablagezone, die sich am Mauszeiger aufrufen lässt, werden sie komprimiert oder konvertiert. Clop verarbeitet auch Videos und PDFs, und alles läuft lokal.",
    good: [
      "Komprimierung in der Zwischenablage und die Ablagezone, beides gut durchdacht.",
      "Überwachte Ordner für Aufgaben, die einfach nebenher laufen sollen.",
      "Komprimierung von Videos und PDFs, Ausgabe in WebP, AVIF und JPEG XL.",
      "Pipelines und Zonen mit Voreinstellungen für wiederkehrende Aufgaben, dazu Tastenkürzel zum Skalieren.",
      "Es gibt eine Gratisversion, Pro kostet einmalig 15 €.",
    ],
    mind: [
      "Laut Preistabelle verarbeitet die Gratisversion bis zu 5 abgelegte Dateien auf einmal. Stapelverarbeitung und automatische Optimierung der Zwischenablage gibt es nur in Pro.",
      "Die App ist Closed Source, die verwendeten Encoder sind allerdings Open Source.",
      "Mir gefallen einige Ideen von Clop. Die Panels und Optionen verlangen mir aber mehr Aufmerksamkeit ab, als ich für eine schnelle Aufgabe aufwenden will. Das ist Geschmackssache. Probier die Gratisversion aus und entscheide selbst.",
    ],
  },
  {
    id: "zipic",
    name: "Zipic",
    url: "https://zipic.app/",
    icon: "/images/compare/zipic.png",
    summary:
      "Ein ausgefeilter Komprimierer für den Mac mit vielen Funktionen und vielen Möglichkeiten zur Automatisierung.",
    good: [
      "Viele Formate: JPEG, PNG, WebP, HEIC, AVIF, JPEG XL, TIFF, GIF, SVG, PDF und mehr.",
      "Überwachte Ordner, Apple Kurzbefehle, eine Raycast-Erweiterung, eine CLI und Finder-Integration.",
      "Funktioniert offline ab macOS 13, auf Intel und Apple Silicon. Eine Windows-Version ist in der Beta.",
    ],
    mind: [
      "Die Gratisversion erlaubt 25 Komprimierungen pro Tag mit Basisformaten. Unbegrenzte Nutzung kostet einmalig 29,99 $ für 2 Geräte.",
    ],
  },
  {
    id: "compresto",
    name: "Compresto",
    url: "https://compresto.app/",
    icon: "/images/compare/compresto.png",
    summary:
      "Eine kostenpflichtige Mac-App, die Videos, Bilder, GIFs und PDFs an einem Ort komprimiert. Sie ist auch über Setapp erhältlich.",
    good: [
      "Eine App für viele Dateitypen, praktisch, wenn du Videos so oft komprimierst wie Bilder.",
      "Überwachte Ordner und lokale Verarbeitung mit Beschleunigung durch Apple Silicon, ab macOS 13.",
    ],
    mind: [
      "Dauerlizenzen beginnen bei 49 $ für einen Mac, außerdem gibt es ein Abo.",
      "Wenn du nur mit Bildern arbeitest, zahlst du für Videofunktionen, die du nicht nutzt.",
    ],
  },
  {
    id: "jpegmini",
    name: "JPEGmini",
    url: "https://www.jpegmini.com/",
    icon: "/images/compare/jpegmini.png",
    summary:
      "Ein kommerzieller Fotooptimierer, den es schon lange gibt und den viele Fotografinnen und Fotografen nutzen.",
    good: [
      "Optimierung von JPEG und HEIC mit dem Ziel, dass Fotos gleich aussehen.",
      "Plug-ins für Lightroom, Photoshop und Capture One in den höheren Stufen.",
      "Automatisierung über überwachte Ordner.",
    ],
    mind: [
      "Pro kostet einmalig 59 $, Plug-ins und Automatisierung kosten extra. Nach einer Testphase sind gratis 50 Bilder pro Tag möglich.",
      "Es verarbeitet nur Fotos, PNG wird nicht unterstützt.",
    ],
  },
  {
    id: "tinypng",
    name: "TinyPNG",
    url: "https://tinypng.com/",
    icon: "/images/compare/tinypng.png",
    summary:
      "Wohl der bekannteste Online-Komprimierer. Dazu gibt es eine API und Plug-ins für WordPress und Figma.",
    good: [
      "Nichts zu installieren, funktioniert also auf jedem Computer.",
      "Gute verlustbehaftete PNG-Komprimierung, Ausgabe in AVIF, WebP, JPEG XL, PNG, JPEG und SVG.",
      "Die API eignet sich für Websites, die Uploads automatisch verarbeiten.",
    ],
    mind: [
      "Deine Bilder landen auf den Servern von TinyPNG. Laut Website bleiben sie dort bis zu 48 Stunden.",
      "Das kostenlose Web-Tool nimmt 20 Bilder auf einmal an, je bis zu 5 MB. Alles darüber hinaus braucht ein Abo.",
    ],
  },
  {
    id: "squoosh",
    name: "Squoosh",
    url: "https://squoosh.app/",
    icon: "/images/compare/squoosh.png",
    summary:
      "Eine kostenlose Open-Source-Web-App (Apache 2.0) von Google Chrome Labs. Sie läuft im Browser und schickt dein Bild nicht an einen Server. Für einfache Besuchsdaten nutzt die Website allerdings Google Analytics.",
    good: [
      "Ein einzelnes Bild nach Augenmaß abstimmen, mit einem Schieberegler, der Original und Ergebnis nebeneinander zeigt.",
      "Moderne Formate wie AVIF und WebP, auf jedem Betriebssystem.",
    ],
    mind: ["Die Web-App hat keinen Stapelmodus und bearbeitet immer nur ein Bild."],
  },
  {
    id: "xnconvert",
    name: "XnConvert",
    url: "https://www.xnview.com/en/xnconvert/",
    icon: "/images/compare/xnconvert.png",
    summary: "Ein Stapelkonverter für Windows, macOS und Linux von den Machern von XnView.",
    good: [
      "Liest mehr als 500 Formate und schreibt rund 70.",
      "Über 80 Stapelaktionen: skalieren, zuschneiden, drehen, Farbe, Wasserzeichen, Metadaten, überwachte Ordner.",
      "Läuft unter Windows, macOS und Linux.",
    ],
    mind: [
      "Für private Zwecke und Bildung ist es kostenlos, Unternehmen brauchen eine Lizenz (15 € pro Arbeitsplatz).",
      "Die Oberfläche ist dicht gepackt und fühlt sich nicht nach Mac an. Komprimierung ist nur eine Aktion unter vielen.",
    ],
  },
  {
    id: "finder",
    name: "Finder und Vorschau",
    url: "https://www.macrumors.com/how-to/convert-images-macos-finder/",
    icon: "/images/compare/finder.png",
    summary:
      "Vielleicht brauchst du gar keine weitere App. Seit macOS 12 Monterey hat der Finder die Schnellaktion „Bild konvertieren“. Wähle Bilder aus, klicke mit der rechten Maustaste und wähle „Schnellaktionen“ und dann „Bild konvertieren“. Du entscheidest dich für JPEG, PNG oder HEIF, eine Größe (klein, mittel, groß oder Originalgröße) und ob Metadaten erhalten bleiben. Vorschau kann ein einzelnes Bild mit einem Qualitätsregler exportieren.",
    good: [
      "Kostenlos und ab macOS 12 schon installiert.",
      "Reicht für ein paar Dateien hin und wieder. Den Export einzelner Bilder bietet Vorschau schon viel länger.",
    ],
    mind: [
      "Wenig Einstellungen: „Bild konvertieren“ kennt keine exakte Pixelgröße und keine Qualitätseinstellung.",
      "Zwischen zwei Durchläufen wird nichts gespeichert, und Apples Standard-Encoder sind nicht auf kleinstmögliche Dateien ausgelegt.",
    ],
  },
];

export const underpressured = {
  id: "underpressured",
  name: "Underpressured",
  icon: "/icon-192.png",
  summary:
    "Eine kostenlose Open-Source-App (MIT) für den Mac, die einen Stapel Bilder verkleinert. Du wählst eine Voreinstellung und einen Speicherort für die Ergebnisse und legst Dateien oder Ordner ab.",
  good: [
    "Die Oberfläche ist schlicht, mit einem Fenster und wenigen Entscheidungen. Vor dem ersten Stapel musst du nichts lernen.",
    "Voreinstellungen bündeln Format, Qualität, Größenlimit und Metadaten. Vier sind eingebaut. Du kannst bis zu 20 anlegen und mit ⌘1 bis ⌘9 zwischen ihnen wechseln.",
    "Du entscheidest, was mit den Originalen passiert: ersetzen, in den Papierkorb legen oder in Ruhe lassen und Kopien mit denselben Unterordnern in einen anderen Ordner exportieren. Bei Namenskonflikten bekommt die neue Datei ein Suffix, damit nichts überraschend überschrieben wird.",
    "Jedes Ergebnis landet zuerst in einer temporären Datei. Gespeicherte Dateien behalten ihre ursprünglichen Datumsangaben, Finder-Tags und Zugriffsrechte.",
    "JPEG codiert die App mit jpegli, verlustbehaftetes PNG mit quantizr und verlustfreies PNG mit oxipng. Skaliert wird mit Lanczos in linearem Licht.",
    "Sie liest HEIC, WebP, AVIF, TIFF und JPEG XL und schreibt JPEG oder PNG. iPhone-Fotos konvertiert sie also auch.",
    "Wäre ein Ergebnis größer als das Original, bleibt das Original. Bereits optimierte Dateien überspringt sie beim nächsten Mal.",
    "Es gibt keine Limits und kein Konto, und die App sammelt keine Analysedaten. Alles läuft auf deinem Mac.",
  ],
  mind: [
    "Sie braucht einen Mac mit Apple Silicon und macOS 27 oder neuer. Die meisten Apps oben laufen auch auf älteren Systemen und Intel-Macs.",
    "Sie schreibt vorerst nur JPEG und PNG.",
    "GIF, SVG, RAW, animierte Bilder, Video und PDF verarbeitet sie nicht.",
    "Es gibt keine überwachten Ordner, keine Automatisierung der Zwischenablage, kein Kommandozeilen-Tool und keine Kurzbefehle-Aktionen.",
    "Die App ist noch jung. Wenn dir etwas fehlt, schick über die Support-Seite Feedback, und ich versuche, es einzubauen.",
  ],
} as const;

export const fit =
  "Ich habe Underpressured gebaut, um einen Ordner voller Bilder mit so wenigen Entscheidungen wie möglich zu verkleinern. Die App ist für alle, die immer wieder Fotos oder Bildschirmfotos verarbeiten und jedes Mal dasselbe Ergebnis wollen. Speichere deine Einstellungen einmal als Voreinstellung und leg dann einen Ordner ab. Underpressured skaliert, konvertiert und komprimiert in einem Durchgang, behält beim Exportieren von Kopien deine Ordnerstruktur bei, macht keine Datei größer und lädt nichts hoch. Kostenlos und Open Source ist die App obendrein.";

export const limits: readonly string[] = [
  "**Dein Mac hat einen Intel-Chip oder läuft mit macOS 26 oder älter.** Dort startet Underpressured nicht, ImageOptim, Clop, Zipic und XnConvert schon.",
  "**Du brauchst WebP, AVIF oder HEIC als Ausgabe.** Underpressured schreibt vorerst nur JPEG und PNG. Sieh dir Clop, Zipic, Squoosh oder TinyPNG an.",
  "**Bilder sollen schon beim Kopieren oder Ziehen komprimiert werden.** Genau darauf ist Clop ausgelegt.",
  "**Du arbeitest mit Videos, GIFs, SVG oder PDFs.** Clop, Compresto und Zipic decken das ab. ImageOptim kann GIF und SVG.",
  "**Du bearbeitest Fotos in Lightroom oder Photoshop und willst beim Export optimieren.** JPEGmini hat Plug-ins für beide.",
  "**Du willst nur ein paar iPhone-Fotos konvertieren.** Die Finder-Aktion „Bild konvertieren“ ist schon auf deinem Mac.",
];

export const faq: readonly Faq[] = [
  {
    question: "Was ist eine gute kostenlose Alternative zu ImageOptim auf dem Mac?",
    answer:
      "Auf einem Mac mit Apple Silicon und macOS 27 ist Underpressured wie ImageOptim kostenlos und Open Source und bietet zusätzlich Skalierung, Formatkonvertierung und gespeicherte Voreinstellungen. Auf einem älteren Mac oder einem Intel-Mac bleibt ImageOptim die beste kostenlose Wahl. Für ein einzelnes Bild funktioniert Squoosh in jedem Browser.",
  },
  {
    question: "Ersetzt Underpressured ImageOptim?",
    answer:
      "Für JPEG und PNG auf einem aktuellen Mac mit Apple Silicon ja. ImageOptim kann zusätzlich GIF und SVG und läuft auf älteren Macs.",
  },
  {
    question: "Komprimiert Underpressured besser als andere Apps?",
    answer:
      "Das hängt von den Bildern und den Einstellungen ab. Meine Benchmarks vergleichen die Encoder von Underpressured mit Apples Encoder und mit pngquant. Einen direkten Vergleich mit anderen Apps habe ich noch nicht gemacht, deshalb behaupte ich das nicht. [Zu den Benchmarks](/benchmarks).",
  },
  {
    question: "Kann ich Bilder auf dem Mac komprimieren, ohne etwas zu installieren?",
    answer:
      "Ja. Die Finder-Schnellaktion „Bild konvertieren“ verkleinert und konvertiert Bilder, und Vorschau exportiert einzelne Bilder mit einem Qualitätsregler. Im Browser arbeitet Squoosh lokal, TinyPNG lädt die Dateien auf seine Server.",
  },
  {
    question: "Welche Bildkomprimierer für den Mac behalten meine Dateien privat?",
    answer:
      "Underpressured, ImageOptim, Clop, Zipic, Compresto, XnConvert und der Finder verarbeiten Bilder auf deinem Mac. Squoosh läuft im Browser, ohne etwas hochzuladen. TinyPNG lädt Bilder auf seine Server.",
  },
  {
    question: "Warum ist Underpressured kostenlos?",
    answer: "Es ist ein Open-Source-Projekt unter der MIT-Lizenz. Bezahlstufen gibt es nicht.",
  },
];

export const outro =
  "Wenn du noch unsicher bist, lass zwei Apps über Kopien desselben Ordners laufen und vergleiche die Ergebnisse. Underpressured zeigt für jede Datei, wie sich die Größe verändert hat.";

export const tryDownload = `Hol dir Underpressured aus dem [Mac App Store](${siteConfig.urls.appStore}) oder von den [GitHub-Releases](${siteConfig.urls.githubReleases}). Wenn die App nicht zu deiner Arbeit passt, hilft dir diese Seite hoffentlich, die richtige zu finden.`;
