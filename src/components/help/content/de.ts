import { siteConfig } from "../../../shared/config/site";
import type { Section } from "./types";

export const meta = {
  title: "Hilfe zu Underpressured: Voreinstellungen, Formate und Speicherorte",
  description:
    "So nutzt du Underpressured auf dem Mac: Voreinstellungen, „Originale ersetzen“ und „Kopien exportieren“, unterstützte Formate, Ergebnisse, Einstellungen, Tastenkürzel und was jede Meldung bedeutet.",
  socialTitle: "Underpressured-Hilfe",
  socialDescription:
    "Erfahre, wie Underpressured Bilder auf deinem Mac komprimiert, konvertiert und skaliert, und was zu tun ist, wenn ein Bild übersprungen wird oder fehlschlägt.",
} as const;

export const intro = {
  title: "Underpressured-Hilfe",
  whatsNew: {
    text: `Neu in ${siteConfig.currentVersion} →`,
    href: "/#whats-new",
  },
  navLabel: "Hilfethemen",
  pendingScreenshot: "Bildschirmfoto folgt:",
} as const;

export const sections: readonly Section[] = [
  {
    id: "how-it-works",
    title: "So funktioniert es",
    blocks: [
      {
        type: "p",
        text: "Wähle eine Voreinstellung und einen Speicherort für die Ergebnisse und zieh Bilder oder Ordner auf das Fenster. Underpressured durchsucht die Ordner, überspringt, was es nicht lesen kann, und verarbeitet mehrere Bilder gleichzeitig innerhalb eines festen Speicherbudgets. Während die App arbeitet, kannst du weitere Dateien ablegen.",
      },
      {
        type: "shot",
        name: "04-processing",
        alt: "Das Fenster von Underpressured während eines Durchlaufs. „Ausgewogenes JPEG“ und „Kopien exportieren“ sind ausgewählt. Jedes fertige Foto zeigt alte Größe, neue Größe und Einsparung in Prozent. In der Fußzeile steht: 11 von 19, 13,8 MB eingespart.",
      },
      { type: "p", text: "Bilder kannst du auf mehreren Wegen hinzufügen:" },
      {
        type: "list",
        items: [
          "Zieh Dateien oder Ordner auf das Fenster oder auf das Symbol der App im Dock.",
          "Klicke in das leere Fenster oder wähle „Ablage“ > „Öffnen…“ (<kbd>⌘O</kbd>).",
          "Klicke im Finder bei gedrückter Control-Taste auf ein Bild und wähle „Öffnen mit“ > „Underpressured“.",
        ],
      },
      {
        type: "p",
        text: "Jedes Ablegen startet einen eigenen Durchlauf. Er behält die Voreinstellung und das Ziel, die beim Hinzufügen ausgewählt waren. Du kannst also einen Ordner mit „Web“ ablegen, zu „Klein“ wechseln und den nächsten Ordner ablegen, während der erste noch läuft.",
      },
      {
        type: "p",
        text: "In einem abgelegten Ordner überspringt die App versteckte Dateien, symbolische Links und Pakete wie App-Bundles. Auch Dateien, die keine Bilder sind, überspringt sie und zählt sie in der Zusammenfassung mit. Eine versteckte Datei, die du einzeln ablegst, wird verarbeitet. Wartet eine Datei schon oder wird gerade verarbeitet, wird die zweite Kopie mit „Bereits in der Warteschlange“ übersprungen.",
      },
      {
        type: "p",
        text: "Solange Bilder verarbeitet werden, verhindert die App, dass dein Mac bei Inaktivität in den Ruhezustand wechselt.",
      },
      { type: "h3", text: "Abbrechen und beenden" },
      {
        type: "p",
        text: "Klicke in der Fußzeile auf „Abbrechen“ oder drücke <kbd>⌘.</kbd>, um die ganze Warteschlange zu stoppen, auch ein laufendes Durchsuchen von Ordnern. Bereits fertige Bilder behalten ihre Ergebnisse. Ein Bild, das gerade gespeichert wird, wird fertig gespeichert. Halb geschriebene temporäre Dateien löscht die App.",
      },
      {
        type: "p",
        text: "Wenn du das Fenster schließt, wird die App beendet. Werden noch Bilder verarbeitet, fragt die App vorher nach. <kbd>Return</kbd> wählt „Abbrechen und beenden“, mit <kbd>Esc</kbd> läuft sie weiter.",
      },
    ],
  },
  {
    id: "presets",
    title: "Voreinstellungen",
    blocks: [
      {
        type: "p",
        text: "Eine Voreinstellung ist ein benannter Satz von Verarbeitungseinstellungen. Die Schaltflächen oben im Fenster sind deine Voreinstellungen, die aktive ist blau markiert. Jede Voreinstellung speichert diese Einstellungen:",
      },
      {
        type: "list",
        items: [
          "Ausgabeformat. „Original“ lässt JPEG als JPEG und PNG als PNG. „JPEG“ und „PNG“ konvertieren jedes Bild in dieses Format.",
          "Qualität, von 0 bis 100. Höhere Qualität erhält mehr Details, niedrigere Qualität ergibt kleinere Dateien.",
          "„Verlustfrei“ ignoriert die Qualität und lässt die Bilddaten unangetastet, soweit das Format es erlaubt.",
          "Eine Skalierungsregel, die Breite, Höhe oder lange Kante begrenzt.",
          "„Metadaten beibehalten“ behält EXIF-, GPS-, IPTC- und XMP-Daten. Ohne diese Option entfernt die App sie.",
        ],
      },
      {
        type: "p",
        text: "Das Ziel gehört nicht zur Voreinstellung. Du legst es einmal in der Leiste unter den Voreinstellungen fest, wie unter [Wohin die Dateien gehen](#where-files-go) beschrieben.",
      },
      {
        type: "shot",
        name: "03-preset-popover",
        alt: "Der Editor der Voreinstellung „Bildschirmfotos PNG“: Name, Ausgabeformat PNG, Qualitätsregler auf 70, Kontrollkästchen „Verlustfrei“, Skalierungsregel „Keine“, „Metadaten beibehalten“ aktiviert sowie die Tasten „Duplizieren“ und „Löschen“.",
      },
      { type: "h3", text: "Mitgelieferte Voreinstellungen" },
      {
        type: "p",
        text: "Die App bringt vier Voreinstellungen mit. Beim ersten Öffnen ist „Ausgewogenes JPEG“ aktiv.",
      },
      {
        type: "table",
        table: {
          caption: "Mitgelieferte Voreinstellungen",
          columns: ["Voreinstellung", "Qualität", "Lange Kante", "Ausgabe", "Metadaten"],
          rows: [
            ["Ausgewogenes JPEG", "80", "Kein Limit", "JPEG", "Entfernt"],
            ["Web", "80", "2048 px", "Original", "Entfernt"],
            ["Klein", "60", "1080 px", "Original", "Entfernt"],
            ["Bildschirmfotos PNG", "70", "Kein Limit", "PNG", "Beibehalten"],
          ],
        },
      },
      {
        type: "p",
        text: "„Web“ und „Klein“ verwenden „Original“ und nehmen deshalb nur JPEG- und PNG-Dateien an. Für HEIC, WebP und andere Formate nimm „Ausgewogenes JPEG“ oder „Bildschirmfotos PNG“, oder stell das Ausgabeformat einer Voreinstellung auf JPEG oder PNG.",
      },
      { type: "h3", text: "Voreinstellungen bearbeiten und ordnen" },
      {
        type: "list",
        items: [
          "Klicke auf eine Voreinstellung, um sie zu aktivieren. Klicke erneut auf die aktive Voreinstellung oder wähle „Voreinstellungen“ > „Aktive Voreinstellung bearbeiten…“, um ihren Editor zu öffnen. Änderungen gelten sofort.",
          "Klicke auf <kbd>+</kbd>, um die aktive Voreinstellung zu kopieren. Die Kopie wird aktiv, und du kannst sie umbenennen und ihre Einstellungen ändern.",
          "Unten im Editor findest du „Duplizieren“ und „Löschen“.",
          "Zieh eine Voreinstellung an eine neue Position oder wähle „Nach vorne verschieben“ bzw. „Nach hinten verschieben“ im Kontextmenü oder im Menü „Voreinstellungen“.",
          "Mit <kbd>⌘1</kbd> bis <kbd>⌘9</kbd> wechselst du zu einer der ersten neun Voreinstellungen.",
        ],
      },
      {
        type: "p",
        text: "Du kannst bis zu 20 Voreinstellungen anlegen, auch zwei mit demselben Namen. Mindestens eine behält die App immer. Bearbeitest du eine Voreinstellung, ändert das nichts an Bildern, die schon in der Warteschlange sind.",
      },
      {
        type: "p",
        text: "„Rückgängig“ (<kbd>⌘Z</kbd>) und „Wiederholen“ (<kbd>⇧⌘Z</kbd>) gelten für jede Änderung an Voreinstellungen: hinzufügen, duplizieren, löschen, verschieben und Einstellungen ändern. Ein Zug am Qualitätsregler ist ein Schritt. Der Verlauf bleibt erhalten, bis du die App beendest.",
      },
      {
        type: "p",
        text: "Um zu den vier mitgelieferten Voreinstellungen zurückzukehren, öffne „Einstellungen“ > „Allgemein“ und klicke auf „Voreinstellungen zurücksetzen…“. Deine eigenen Voreinstellungen werden dabei gelöscht, und du kannst das nicht widerrufen.",
      },
      { type: "h3", text: "Skalieren" },
      {
        type: "p",
        text: "Wähle „Maximale Breite“, „Maximale Höhe“ oder „Maximale Kantenlänge“ und gib ein Limit in Pixeln ein. Bilder behalten ihr Seitenverhältnis und werden nie größer. Ein kleines Bild bleibt also in seiner eigenen Größe. Die Zeile zeigt die alten und neuen Abmessungen.",
      },
      { type: "h3", text: "Was „Verlustfrei“ bewirkt" },
      {
        type: "list",
        items: [
          "Ein PNG behält jedes Pixel. Nur die Datei wird kleiner.",
          "Ein JPEG, das nicht skaliert wird, wird neu geschrieben, ohne es zu decodieren. Seine Bilddaten bleiben exakt gleich.",
          "Ein skaliertes JPEG oder ein in JPEG konvertiertes Bild kann nicht exakt gleich bleiben. Die App speichert es in visuell verlustfreier Qualität und vermerkt das in seiner Zeile.",
          "JPEG kennt keine Transparenz. Transparente Bereiche werden also trotzdem weiß.",
        ],
      },
    ],
  },
  {
    id: "where-files-go",
    title: "Wohin die Dateien gehen",
    blocks: [
      {
        type: "p",
        text: "Die Leiste unter den Voreinstellungen schaltet zwischen „Originale ersetzen“ und „Kopien exportieren“ um. Eine Änderung gilt für Bilder, die du danach hinzufügst, nicht für Bilder, die schon in der Warteschlange sind.",
      },
      {
        type: "shot",
        name: "09-replace-originals",
        alt: "In der Leiste unter den Voreinstellungen ist „Originale ersetzen“ ausgewählt, das Kontrollkästchen „Original in den Papierkorb legen“ ist aktiviert.",
      },
      { type: "h3", text: "Originale ersetzen" },
      {
        type: "p",
        text: "Das komprimierte Bild wird anstelle des Originals unter demselben Namen gespeichert. Schalte „Original in den Papierkorb legen“ ein, wenn die Originale im Papierkorb landen sollen, statt überschrieben zu werden. Manche Netzlaufwerke und externen Festplatten haben keinen Papierkorb. Dort schlägt das Bild mit „Auf diesem Volume gibt es keinen Papierkorb“ fehl, und das Original bleibt, wo es ist.",
      },
      {
        type: "p",
        text: "Wenn eine Voreinstellung das Format konvertiert, speichert die App `photo.jpg` neben `photo.heic` und entfernt danach `photo.heic` oder legt es in den Papierkorb.",
      },
      { type: "h3", text: "Kopien exportieren" },
      {
        type: "p",
        text: "Die Originale bleiben unverändert, die Ergebnisse landen in einem Exportordner deiner Wahl. Ein abgelegter Ordner behält im Exportordner seine Unterordner. Einzeln abgelegte Dateien kommen in die oberste Ebene des Exportordners. Den Exportordner selbst durchsucht die App nicht, auch wenn er in einem abgelegten Ordner liegt.",
      },
      {
        type: "p",
        text: "Die Ordnertaste neben „Kopien exportieren“ öffnet ein Menü mit „Anderen Ordner auswählen…“, „Im Finder anzeigen“ und „Ordner vergessen“. „Ordner vergessen“ schaltet zurück auf „Originale ersetzen“. Liegt der Exportordner auf einer getrennten Festplatte, schlagen Bilder mit „Exportordner nicht verfügbar“ fehl. Schließ die Festplatte wieder an oder wähle einen anderen Ordner.",
      },
      {
        type: "shot",
        name: "11-export-folder-menu",
        alt: "Das Underpressured-Fenster mit Ausgewogenes JPEG und Kopien exportieren. Das Menü Exportordner: Optimized ist geöffnet und zeigt Anderen Ordner auswählen…, Im Finder anzeigen und Ordner vergessen.",
      },
      {
        type: "p",
        text: "Gibt es im Exportordner schon eine Datei mit demselben Namen, bekommt die neue Datei eine Nummer, etwa `photo-2.jpg`. Überschrieben wird nur eine unveränderte Datei, die die App früher selbst exportiert hat, nie eine deiner anderen Dateien.",
      },
      {
        type: "p",
        text: "Ein Bild, das schon so klein wie möglich ist, wird trotzdem unverändert in den Exportordner kopiert. So ist der Ordner am Ende vollständig. Nicht unterstützte Dateien werden nicht kopiert.",
      },
      { type: "h3", text: "Wie Dateien gespeichert werden" },
      {
        type: "p",
        text: "Die App schreibt jedes Ergebnis zuerst in eine temporäre Datei. Unmittelbar vor dem Speichern prüft sie, ob sich das Original seit Beginn der Verarbeitung verändert hat. Hat eine andere App das Original inzwischen bearbeitet, schlägt das Bild mit „Datei hat sich während der Verarbeitung geändert“ fehl, und beide Dateien bleiben, wie sie waren. Gespeicherte Dateien behalten Datumsangaben, Finder-Tags und Zugriffsrechte des Originals.",
      },
      {
        type: "h3",
        text: "Ordnerzugriff in der Version aus dem Mac App Store",
      },
      {
        type: "p",
        text: "Die Version aus dem Mac App Store läuft in der Sandbox von macOS. Legst du eine einzelne Datei ab, darf die App diese Datei ändern, aber keine neuen Dateien in ihrem Ordner anlegen. Eine Konvertierung wie HEIC in JPEG erzeugt eine neue Datei. Deshalb bittet die App zuerst um Zugriff auf den Ordner. Klicke auf „Zugriff gewähren“. Brichst du ab, schlagen Konvertierungen in diesem Ordner mit „Keine Zugriffsberechtigung für diese Datei oder diesen Ordner“ fehl.",
      },
      {
        type: "p",
        text: "Die App fragt nicht, wenn du einen ganzen Ordner ablegst, „Kopien exportieren“ verwendest oder das Format gleich bleibt. Nach dem Exportordner fragt sie nur einmal, wenn sie nicht in den zuvor verwendeten Ordner schreiben kann, etwa nach dem Wechsel von der GitHub-Version.",
      },
      {
        type: "shot",
        name: "12-grant-access",
        alt: "Ein Ordnerfenster mit dem Text „Um konvertierte Bilder neben den Originalen zu speichern, braucht Underpressured Zugriff auf „Trip photos“.“ Es zeigt drei HEIC-Dateien im Ordner Trip photos sowie die Tasten Abbrechen und Zugriff gewähren.",
      },
    ],
  },
  {
    id: "formats",
    title: "Formate und Codecs",
    blocks: [
      {
        type: "p",
        text: "Underpressured liest sieben Formate und speichert JPEG oder PNG. Was herauskommt, hängt vom Ausgabeformat der Voreinstellung ab:",
      },
      {
        type: "table",
        table: {
          caption: "Ausgabeformat je nach Eingabeformat",
          columns: ["Du legst ab", "Original", "JPEG", "PNG"],
          rows: [
            ["JPEG", "JPEG", "JPEG", "PNG"],
            ["PNG", "PNG", "JPEG, transparente Bereiche werden weiß", "PNG"],
            [
              "HEIC, WebP, TIFF, AVIF, JPEG XL",
              "Übersprungen, mit Hinweis zum Konvertieren",
              "JPEG",
              "PNG",
            ],
          ],
        },
      },
      {
        type: "p",
        text: "Mit „Original“ wird ein HEIC- oder WebP-Bild mit einer Meldung wie „HEIC kann noch nicht geschrieben werden. Wähle JPEG oder PNG zum Konvertieren“ übersprungen. Nimm eine Voreinstellung, die JPEG oder PNG speichert, und leg das Bild erneut ab.",
      },
      {
        type: "shot",
        name: "13-conversion-hint",
        alt: "Die Dateiliste mit dem Preset Web, das das Originalformat behält. Drei HEIC-Fotos sind als Übersprungen markiert, jeweils mit dem Hinweis, JPEG oder PNG zum Konvertieren zu wählen.",
      },
      {
        type: "p",
        text: "GIF, RAW-Dateien von Kameras, animierte Bilder und mehrseitige TIFFs werden nicht unterstützt. Sie erscheinen als übersprungen, der Grund steht in der Zeile.",
      },
      {
        type: "p",
        text: "Eine konvertierte Datei bekommt die Endung `.jpg` oder `.png`. Mit „Original“ bleibt die Endung, wie sie war. `IMG_0042.JPG` behält also seine Großbuchstaben.",
      },
      { type: "h3", text: "Codecs" },
      {
        type: "list",
        items: [
          "JPEG-Dateien werden mit [jpegli] gespeichert, einem JPEG-Encoder von Google. Er schreibt progressive JPEGs in der Qualität der Voreinstellung.",
          "Verlustbehaftetes PNG nutzt quantizr, um die Anzahl der Farben zu verringern. Die App behält die reduzierte Version nur, wenn sie über einer Mindestqualität bleibt, die sich aus der Qualität ergibt. Sonst behält das PNG alle Farben, und in der Zeile steht „volle Farbtiefe beibehalten“. Ab Qualität 98 ist die PNG-Ausgabe verlustfrei.",
          "Verlustfreies PNG nutzt [oxipng], das die Datei verkleinert, ohne ein Pixel zu verändern.",
          "Zum Skalieren dient Apples vImage mit einem Lanczos-Filter in linearem Licht.",
        ],
      },
      {
        type: "p",
        text: "Die [Benchmark-Seite](/benchmarks) vergleicht diese Codecs mit Apples ImageIO an echten Fotos und Bildschirmfotos.",
      },
      { type: "h3", text: "Farbe und Metadaten" },
      {
        type: "p",
        text: "Die App behält das Farbprofil jedes Bildes. Codiert sie ein CMYK-Bild neu, wandelt sie es in sRGB um. Nur verlustfreies PNG behält 16 Bit pro Farbkanal. HDR-Gain-Maps werden entfernt, und die Zeile zeigt „HDR entfernt“.",
      },
      {
        type: "p",
        text: "Fotos bleiben aufrecht, egal ob du Metadaten behältst. Wenn die App die Pixel verändert, dreht sie sie passend zur Ausrichtungsangabe der Kamera.",
      },
    ],
  },
  {
    id: "results",
    title: "Ergebnisse und Vorschauen",
    blocks: [
      {
        type: "p",
        text: "Jede Zeile zeigt eine Vorschau, Dateiname und Ordner, die Größe vorher und nachher und die Änderung in Prozent. Meist ist die Zahl negativ. Sie gibt an, welchen Anteil der Originalgröße du eingespart hast. Eine positive Zahl heißt, dass die Datei größer geworden ist. Das kann beim Konvertieren oder Skalieren passieren.",
      },
      {
        type: "shot",
        name: "07-missing-output",
        alt: "Ergebnisse für einen Ordner mit Urlaubsfotos. Jede Zeile hat eine Miniatur, die Größe vorher und nachher und die Einsparung in Prozent. Eine Zeile hat ein graues Info-Symbol, weil ihre Datei verschoben wurde.",
      },
      {
        type: "p",
        text: "Bis eine Vorschau bereitsteht, zeigt der Platz am Anfang der Zeile den Status:",
      },
      {
        type: "table",
        table: {
          caption: "Statussymbole in den Zeilen",
          columns: ["Symbol", "Bedeutung"],
          rows: [
            ["Uhr", "Wartet"],
            ["Drehendes Rad", "Wird verarbeitet"],
            ["Miniatur", "Optimiert"],
            ["Blasse Miniatur", "Übersprungen, mit diesen Einstellungen bereits optimiert"],
            ["Grauer Kreis", "Aus einem anderen Grund übersprungen oder abgebrochen"],
            ["Orange Warnung", "Fehlgeschlagen. Der Grund steht rechts in der Zeile."],
            [
              "Graues Info-Symbol",
              "Die gespeicherte Datei wurde nach der Verarbeitung verschoben oder gelöscht.",
            ],
          ],
        },
      },
      {
        type: "p",
        text: "Um Vorschauen abzuschalten, öffne „Einstellungen“ > „Allgemein“ und schalte „Vorschauen in der Dateiliste anzeigen“ aus.",
      },
      { type: "h3", text: "Zusammenfassung und Filter" },
      {
        type: "p",
        text: "Ist die Warteschlange abgearbeitet, zeigt die Fußzeile die Anzahl der Bilder und den insgesamt eingesparten Platz. Klicke auf „Optimiert“, „Übersprungen“, „Fehlgeschlagen“ oder „Abgebrochen“, um nur diese Zeilen zu sehen.",
      },
      {
        type: "shot",
        name: "08-filter-failed",
        alt: "Die Dateiliste, gefiltert nach fehlgeschlagenen Dateien. Eine Zeile, damaged.jpg, zeigt eine orange Warnung und den Grund für den Fehler.",
      },
      { type: "h3", text: "Öffnen, Quick Look und „Im Finder anzeigen“" },
      {
        type: "list",
        items: [
          "Drücke die <kbd>Leertaste</kbd>, um die ausgewählten Dateien in Quick Look anzusehen. Solange Quick Look offen ist, bewegst du dich mit den Pfeiltasten durch die Liste.",
          "Drücke <kbd>Return</kbd> oder doppelklicke, um die Dateien zu öffnen.",
          "Klicke bei gedrückter Control-Taste auf eine Zeile und wähle „Im Finder anzeigen“.",
        ],
      },
      {
        type: "p",
        text: "Diese Befehle verwenden die komprimierte Datei. Bei einem übersprungenen Bild verwenden sie die exportierte Kopie oder das Original. Mit <kbd>⌘</kbd>-Klick oder <kbd>⇧</kbd>-Klick wählst du mehrere Zeilen aus.",
      },
      { type: "h3", text: "„Bereits optimal“ und „Bereits optimiert“" },
      {
        type: "p",
        text: "Ist die komprimierte Datei nicht kleiner und bleiben Format und Abmessungen gleich, behält die App das Original und markiert die Zeile mit „Bereits optimal“.",
      },
      {
        type: "p",
        text: "Jede Datei, die die App speichert, bekommt eine Optimierungsmarke mit den verwendeten Einstellungen. Legst du dieselbe Datei mit denselben Einstellungen erneut ab, überspringt die App sie mit „Mit diesen Einstellungen bereits optimiert“. Hat sich die Datei seitdem geändert oder nutzt du andere Einstellungen, verarbeitet die App sie erneut.",
      },
      { type: "h3", text: "Leeren" },
      {
        type: "p",
        text: "„Leeren“ entfernt alle Einträge aus der Liste, wenn gerade nichts verarbeitet wird. Dateien bleiben dabei unverändert, und du kannst es nicht rückgängig machen.",
      },
    ],
  },
  {
    id: "settings",
    title: "Einstellungen",
    blocks: [
      {
        type: "p",
        text: "Wähle „Underpressured“ > „Einstellungen…“ oder drücke <kbd>⌘,</kbd>.",
      },
      {
        type: "shot",
        name: "10-settings-general",
        alt: "Einstellungen, Bereich „Allgemein“: ein Hinweis zur Sprache, drei Schalter für Mitteilungen und der Schalter „Vorschauen in der Dateiliste anzeigen“.",
      },
      { type: "h3", text: "Allgemein" },
      {
        type: "list",
        items: [
          "„Benachrichtigen, wenn die Verarbeitung abgeschlossen ist“ schickt eine Mitteilung, sobald alles, was du hinzugefügt hast, fertig ist. Beim ersten Mal fragt macOS um Erlaubnis. Sind Mitteilungen blockiert, zeigt die App eine Taste, die die Systemeinstellungen öffnet.",
          "„Nur benachrichtigen, wenn Underpressured im Hintergrund ist“ ist standardmäßig eingeschaltet. Schalte es aus, um auch dann eine Mitteilung zu bekommen, wenn die App im Vordergrund ist.",
          "„Dock-Symbol hüpfen lassen, wenn die Verarbeitung abgeschlossen ist“ ist standardmäßig ausgeschaltet. Das Symbol hüpft einmal und nur, solange die App im Hintergrund ist. Das funktioniert unabhängig von den Mitteilungen.",
          "„Vorschauen in der Dateiliste anzeigen“ ist standardmäßig eingeschaltet.",
          "„Voreinstellungen zurücksetzen…“ ersetzt alle Voreinstellungen durch die vier mitgelieferten.",
        ],
      },
      {
        type: "p",
        text: "Pro Durchlauf kommt eine Mitteilung. Ein Durchlauf dauert, bis alles Hinzugefügte fertig ist. Mehrmaliges Ablegen hintereinander endet also in einer einzigen Mitteilung. Die GitHub-Version hat in diesem Bereich zusätzlich einen Abschnitt „Updates“.",
      },
      { type: "h3", text: "Support" },
      {
        type: "p",
        text: "Der Bereich „Support“ verlinkt auf diese Website, die Support-E-Mail, GitHub-Issues, Übersetzungsbeiträge und die Datenschutzerklärung.",
      },
      {
        type: "shot",
        name: "14-settings-support",
        alt: "Einstellungen, Tab Support. Unter Hilfe: Dokumentation (underpressured.app), E-Mail (support@underpressured.app), Problem auf GitHub melden…, ein Hinweis zu Übersetzungen mit Übersetzung beitragen… und Datenschutzerklärung.",
      },
    ],
  },
  {
    id: "privacy-and-updates",
    title: "Datenschutz und Updates",
    blocks: [
      {
        type: "p",
        text: "Underpressured verarbeitet jedes Bild auf deinem Mac. Die App lädt keine Bilder hoch, braucht kein Konto und sammelt keine Analysedaten. Details stehen in der [Datenschutzerklärung](/privacy).",
      },
      { type: "h3", text: "Mac App Store oder GitHub" },
      {
        type: "p",
        text: "Beide Versionen haben dieselben Funktionen. Die Version aus dem Mac App Store läuft in der Sandbox, fragt deshalb manchmal nach Ordnerzugriff und bekommt Updates über den App Store. Die GitHub-Version aktualisiert sich selbst.",
      },
      {
        type: "p",
        text: "Beim ersten Öffnen übernimmt die Version aus dem Mac App Store die Voreinstellungen und Einstellungen der GitHub-Version. Danach startet die GitHub-Version mit den Standardeinstellungen. Wähle deinen Exportordner in der App-Store-Version noch einmal aus, damit sie dorthin schreiben kann.",
      },
      { type: "h3", text: "Updates in der GitHub-Version" },
      {
        type: "p",
        text: "Die App sucht nur nach Updates, wenn du die automatische Suche erlaubst oder „Underpressured“ > „Nach Updates suchen…“ wählst. Sie liest einen Feed auf GitHub Pages und lädt von GitHub Releases. Vor der Installation fragt sie immer nach. Werden gerade Bilder verarbeitet, wartet sie, bis die Warteschlange abgearbeitet ist, und installiert erst dann und startet neu.",
      },
      {
        type: "shot",
        name: "15-settings-updates",
        alt: "Einstellungen, Tab Allgemein in der GitHub-Version, ganz nach unten gescrollt. Unter Dateiliste und Presets enthält der Bereich Updates die eingeschaltete Option Automatisch nach Updates suchen und die Taste Nach Updates suchen….",
      },
    ],
  },
  {
    id: "languages",
    title: "Sprachen",
    blocks: [
      {
        type: "p",
        text: "Underpressured gibt es auf Englisch, Spanisch, brasilianischem Portugiesisch, Deutsch, Französisch, Arabisch, Japanisch und vereinfachtem Chinesisch. Die App verwendet die Sprache deines Macs und greift ersatzweise auf Englisch zurück.",
      },
      {
        type: "p",
        text: "So stellst du nur für Underpressured eine andere Sprache ein:",
      },
      {
        type: "list",
        items: [
          "Öffne „Apple-Menü“ > „Systemeinstellungen“ > „Allgemein“ > „Sprache & Region“.",
          "Klicke unter „Apps“ auf <kbd>+</kbd> und wähle Underpressured und eine Sprache.",
          "Beende Underpressured und öffne es erneut, falls sich die Sprache nicht sofort ändert.",
        ],
      },
      {
        type: "p",
        text: "Eine eigene Spracheinstellung hat die App nicht. Unter „Einstellungen“ > „Allgemein“ siehst du, welche Sprache macOS gewählt hat. Die Namen der mitgelieferten Voreinstellungen folgen der Sprache. Voreinstellungen, die du angelegt oder umbenannt hast, behalten ihre Namen.",
      },
      {
        type: "p",
        text: "Die Übersetzungen wurden mit KI-Werkzeugen entworfen und noch nicht von Muttersprachlern geprüft. Wenn dir ein Wort falsch vorkommt, öffne „Einstellungen“ > „Support“ und klicke auf „Übersetzung beitragen…“.",
      },
    ],
  },
  {
    id: "shortcuts",
    title: "Tastenkürzel",
    blocks: [
      {
        type: "table",
        table: {
          caption: "Tastenkürzel",
          columns: ["Kürzel", "Aktion"],
          rows: [
            ["<kbd>⌘O</kbd>", "Dateien oder Ordner auswählen"],
            [
              "<kbd>⌘1</kbd> bis <kbd>⌘9</kbd>",
              "Zu einer der ersten neun Voreinstellungen wechseln",
            ],
            ["<kbd>⌘Z</kbd>", "Änderung an einer Voreinstellung widerrufen"],
            ["<kbd>⇧⌘Z</kbd>", "Änderung an einer Voreinstellung wiederholen"],
            ["<kbd>⌘.</kbd>", "Warteschlange abbrechen"],
            ["<kbd>Leertaste</kbd>", "Ausgewählte Dateien in Quick Look ansehen"],
            ["<kbd>Return</kbd>", "Ausgewählte Dateien öffnen"],
            ["<kbd>↑</kbd> <kbd>↓</kbd>", "Durch die Dateiliste bewegen"],
            ["<kbd>⌘,</kbd>", "Einstellungen öffnen"],
            ["<kbd>⌘?</kbd>", "Underpressured-Hilfe öffnen"],
          ],
        },
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Problemlösung",
    blocks: [
      {
        type: "p",
        text: "Wird ein Bild übersprungen oder schlägt es fehl, steht der Grund in seiner Zeile. Filtere die Liste nach „Übersprungen“ oder „Fehlgeschlagen“, um nur diese Zeilen zu sehen.",
      },
      {
        type: "table",
        table: {
          caption: "Meldungen und Lösungen",
          cellWrap: "wrap",
          columns: ["Meldung", "Was zu tun ist"],
          rows: [
            [
              "Bereits in der Warteschlange",
              "Dieselbe Datei wartet schon oder wird gerade verarbeitet. Nichts zu tun.",
            ],
            [
              "Bereits optimal",
              "Mit diesen Einstellungen war keine kleinere Datei möglich, also bleibt das Original. Versuch eine niedrigere Qualität oder eine Skalierungsregel.",
            ],
            [
              "Mit diesen Einstellungen bereits optimiert",
              "Underpressured hat diese Datei schon einmal mit denselben Einstellungen gespeichert. Ändere die Voreinstellung, um sie erneut zu verarbeiten.",
            ],
            [
              "HEIC kann noch nicht geschrieben werden. Wähle JPEG oder PNG zum Konvertieren",
              "Die Voreinstellung verwendet „Original“. Wähle eine Voreinstellung, die JPEG oder PNG speichert.",
            ],
            [
              "Nicht unterstützt: GIF",
              "GIF, RAW, animierte Bilder und mehrseitige TIFFs werden nicht unterstützt.",
            ],
            [
              "Dieses Bild kann nicht gelesen werden",
              "macOS kann die Datei nicht decodieren. Sie ist vielleicht beschädigt. Versuch, sie in Vorschau zu öffnen.",
            ],
            [
              "Datei hat sich während der Verarbeitung geändert",
              "Eine andere App hat das Original verändert. Leg es erneut ab, wenn diese App fertig ist.",
            ],
            [
              "Datei oder Ordner existiert nicht mehr",
              "Die Datei wurde vor der Verarbeitung verschoben oder gelöscht.",
            ],
            [
              "Exportordner nicht verfügbar",
              "Der Exportordner fehlt oder seine Festplatte ist getrennt. Schließ sie wieder an oder wähle einen anderen Ordner.",
            ],
            [
              "Keine Zugriffsberechtigung für diese Datei oder diesen Ordner",
              "Leg in der Version aus dem Mac App Store den Ordner statt der Datei ab oder klicke auf „Zugriff gewähren“, wenn die App fragt. Sonst prüf die Zugriffsrechte der Datei im Finder.",
            ],
            [
              "Auf diesem Volume gibt es keinen Papierkorb",
              "Diese Festplatte hat keinen Papierkorb. Schalte „Original in den Papierkorb legen“ aus oder verwende „Kopien exportieren“.",
            ],
            [
              "Nicht genügend Speicherplatz",
              "Schaff Platz auf der Zielfestplatte und leg die Dateien erneut ab.",
            ],
            [
              "Ausgabe gespeichert; das Original konnte nicht entfernt werden",
              "Die konvertierte Datei ist gespeichert, das Original ist aber noch da. Lösch es selbst.",
            ],
            [
              "JPEG konnte nicht verlustfrei gespeichert werden",
              "Versuch es erneut. Passiert es immer wieder, schalte „Verlustfrei“ aus.",
            ],
            [
              "Dieses Bild konnte nicht codiert werden (Codec-Fehler)",
              "Versuch es erneut. Passiert es immer wieder, schick das Bild an den Support.",
            ],
          ],
        },
      },
      { type: "h3", text: "Eine Datei ist größer geworden" },
      {
        type: "p",
        text: "Die App behält das Original nur dann automatisch, wenn Format und Abmessungen gleich bleiben. Eine Konvertierung, etwa von einem kleinen PNG in JPEG oder von HEIC in PNG, kann eine größere Datei ergeben. Die Zeile zeigt dann einen positiven Prozentwert. Probier das andere Ausgabeformat oder verwende „Kopien exportieren“, damit das Original erhalten bleibt.",
      },
      { type: "h3", text: "Manche Dateien sind nicht aufgetaucht" },
      {
        type: "p",
        text: "Dateien, die keine Bilder sind, versteckte Dateien und symbolische Links in einem abgelegten Ordner lässt die App absichtlich aus. Die Zusammenfassung zählt die ignorierten Dateien. Konnte die App etwas, das du abgelegt hast, nicht öffnen, zeigt die Fußzeile „Einige Pfade konnten nicht gelesen werden“. Klicke darauf, um zu sehen, welche Pfade es sind und warum.",
      },
      { type: "h3", text: "Immer noch nicht gelöst" },
      {
        type: "p",
        text: `Schreib an [${siteConfig.supportEmail}](${siteConfig.supportMailto}), nutze das [Support-Formular](/support) oder [eröffne ein Issue auf GitHub](${siteConfig.urls.githubIssues}). Nenne deine macOS- und App-Version, die Voreinstellung und den genauen Wortlaut der Meldung.`,
      },
    ],
  },
];
