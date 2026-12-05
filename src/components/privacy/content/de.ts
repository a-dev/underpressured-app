import { referenceLinks } from "../../../shared/config/links";
import { siteConfig } from "../../../shared/config/site";
import type { PrivacySection } from "./types";

export const meta = {
  title: "Datenschutzerklärung von Underpressured",
  description:
    "Underpressured erhebt keine personenbezogenen Daten. Bilder bleiben auf deinem Mac. Lies, wie die App mit Dateien, Updates, Absturzberichten und Support-E-Mails umgeht.",
} as const;

export const page = {
  title: "Datenschutzerklärung",
  updated: {
    iso: "2026-10-29",
    label: "Zuletzt aktualisiert: 29. Oktober 2026",
  },
  intro:
    "Underpressured ist eine Mac-App, die Bilder komprimiert, skaliert und konvertiert. Diese Erklärung gilt für beide Versionen der App: die aus dem Mac App Store und die, die du von GitHub lädst oder mit Homebrew installierst. Sie gilt auch für Nachrichten, die du an den Support schickst.",
} as const;

export const sections: readonly PrivacySection[] = [
  {
    id: "the-short-version",
    title: "Kurz gesagt",
    paragraphs: [
      "Underpressured erhebt keine personenbezogenen Daten. Deine Bilder verlassen deinen Mac nie. Analyse, Werbung, Tracking oder ein Konto gibt es in der App nicht.",
    ],
  },
  {
    id: "your-images-and-files",
    title: "Deine Bilder und Dateien",
    paragraphs: [
      "Die gesamte Bildverarbeitung läuft auf deinem Mac. Bilder, Dateinamen, Ordnernamen und Bildmetadaten lädt die App nie hoch.",
      "Die App öffnet nur die Dateien und Ordner, die du ihr gibst: per Drag-and-drop auf das Fenster oder das Dock-Symbol, über das Öffnen-Fenster oder mit „Öffnen mit“ im Finder. Ergebnisse schreibt sie nur neben diese Dateien oder in einen Exportordner, den du auswählst.",
      "Ist in einer Voreinstellung **Metadaten beibehalten** aktiviert, behalten die Ausgabedateien Metadaten wie EXIF, GPS-Standort, IPTC und XMP. Schalte die Option aus, um diese Metadaten samt Standort aus den geschriebenen Dateien zu entfernen. Das ist wichtig, wenn du Bilder öffentlich teilst.",
    ],
  },
  {
    id: "data-stored-on-your-mac",
    title: "Auf deinem Mac gespeicherte Daten",
    paragraphs: [
      "Deine Voreinstellungen, dein gewähltes Ziel, den ausgewählten Exportordner und deine Update-Einstellung speichert die App in ihren lokalen Einstellungen. Diese Daten bleiben auf deinem Mac. Wenn du die App und ihre Einstellungen löschst, sind sie weg.",
    ],
  },
  {
    id: "notifications",
    title: "Mitteilungen",
    paragraphs: [
      "Wenn du Mitteilungen erlaubst, zeigt die App eine lokale Mitteilung an, sobald ein Durchlauf im Hintergrund fertig ist. Die Mitteilung entsteht auf deinem Mac und läuft über keinen Server.",
    ],
  },
  {
    id: "network-connections",
    title: "Netzwerkverbindungen",
    paragraphs: [
      "**Version aus dem Mac App Store:** Die App baut keine Netzwerkverbindungen auf. Updates kommen über den Mac App Store.",
      `**Version von GitHub und Homebrew:** Die App verbindet sich nur mit dem Internet, um nach Updates zu suchen, und nur, wenn du die automatische Suche einschaltest oder selbst **Nach Updates suchen…** wählst. Bei der Suche lädt sie eine Datei von GitHub Pages (\`a-dev.github.io\`). Installierst du ein Update, lädt die App es von GitHub Releases. Diese Anfragen enthalten im üblichen Request-Header den App-Namen, die App-Version und die macOS-Version. Weitere Informationen über dich, deinen Mac oder deine Dateien sendet die App nicht. GitHub erhält bei jeder Webanfrage deine IP-Adresse. Mehr dazu in der [Datenschutzerklärung von GitHub](${referenceLinks["GitHub Privacy Statement"]}).`,
    ],
  },
  {
    id: "crash-reports",
    title: "Absturzberichte",
    paragraphs: [
      "Die App hat kein eigenes Absturzberichtssystem. Hast du in macOS **Mit App-Entwicklern teilen** aktiviert (Systemeinstellungen > Datenschutz & Sicherheit > Analyse & Verbesserungen), kann Apple Absturzberichte mit uns teilen. Apple entfernt vorher identifizierende Informationen. Diese Einstellung steuerst du in macOS.",
    ],
  },
  {
    id: "email-and-support",
    title: "E-Mail und Support",
    paragraphs: [
      `Wenn du uns eine E-Mail schreibst, das Support-Formular nutzt oder ein Issue auf GitHub eröffnest, erhalten wir, was du schickst, etwa deine E-Mail-Adresse, deinen Namen und deine Nachricht. Wir nutzen das nur, um dir zu antworten und die App zu verbessern. Wir verkaufen es nicht und geben es an niemanden weiter. Das Support-Formular leitet deine Nachricht über [Web3Forms](${referenceLinks["Web3Forms Privacy"]}) per E-Mail an uns weiter. Du kannst jederzeit verlangen, dass wir deine Nachrichten löschen. Issues auf GitHub sind öffentlich, für sie gelten die Bedingungen von GitHub.`,
    ],
  },
  {
    id: "children",
    title: "Kinder",
    paragraphs: ["Die App erhebt von niemandem Daten, auch nicht von Kindern."],
  },
  {
    id: "your-rights",
    title: "Deine Rechte",
    paragraphs: [
      `Da die App keine personenbezogenen Daten erhebt, haben wir keine Daten über dich, außer Nachrichten, die du an den Support geschickt hast. Je nach Wohnort (etwa nach der DSGVO in der EU und im Vereinigten Königreich oder nach dem CCPA in Kalifornien) kannst du Auskunft über diese Daten oder ihre Löschung verlangen. Schreib an [${siteConfig.supportEmail}](${siteConfig.supportMailto}).`,
    ],
  },
  {
    id: "changes",
    title: "Änderungen",
    paragraphs: [
      "Ändert sich diese Erklärung, aktualisieren wir diese Seite und das Datum oben. Änderungen am Umgang der App mit Daten stehen außerdem in den Versionshinweisen.",
    ],
  },
  {
    id: "creator",
    title: "Entwickler",
    paragraphs: ["Underpressured wird von [a-dev] entwickelt."],
  },
];
