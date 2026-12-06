import type { Table } from "../../../shared/types/table";
import type { Section } from "./types";

export const meta = {
  title: "Benchmarks zur Bildkomprimierung mit Underpressured",
  description:
    "Dateigrößen, Qualitätswerte und Verarbeitungszeiten von Underpressured beim Komprimieren und Skalieren von Bildern, mit Testaufbau und Grenzen der Messung.",
  socialTitle: "So schneidet die Bildverarbeitung von Underpressured ab",
  socialDescription:
    "Ergebnisse für JPEG- und PNG-Komprimierung, Skalierung in linearem Licht und Stapelverarbeitung. Lies, wie die Tests ablaufen und wofür ihre Ergebnisse gelten.",
} as const;

export const page = {
  title: "Benchmarks",
  navLabel: "Benchmark-Themen",
  overview: { id: "overview", title: "Überblick" },
  setup: { id: "setup", title: "Testaufbau" },
  method: { id: "method", title: "Methode und Grenzen" },
  resultLabel: "Ergebnis",
  unpublished:
    "Die Benchmark-Skripte, die Quellbilder und die vollständigen Ergebnisse sind noch nicht öffentlich.",
  related:
    "Der [Vergleich mit anderen Bildkomprimierern für den Mac](/compare) geht auf Preis, Formate und Datenschutz ein.",
} as const;

export const intro =
  "Diese Tests vergleichen die Verfahren, mit denen Underpressured Bilder verarbeitet. Gemessen wurden Dateigröße, Qualität und Verarbeitungszeit auf einem einzigen Rechner mit 40 Bildern. Deine Ergebnisse können also abweichen. [SSIMULACRA2] und [Butteraugli] bewerten jede Ausgabe im Vergleich zur Quelldatei.";

export const stats = [
  {
    value: "−11 %",
    label: "kleinere JPEG-Dateien als mit [ImageIO] bei gleicher Qualität",
  },
  {
    value: "4,45 s",
    label: "braucht Underpressured, um 100 Fotos mit 12 MP zu skalieren und zu codieren",
  },
  { value: "28 %", label: "kleinere Bildschirmfotos, kein Pixel verändert" },
  {
    value: "+10",
    label: "SSIMULACRA2-Punkte, wenn in linearem Licht statt im Gamma-Raum skaliert wird",
  },
] as const;

export const setup = [
  {
    term: "Rechner",
    text: "Apple M2 (4 Performance- und 4 Effizienzkerne), 16 GB, macOS 27.",
  },
  {
    term: "Bilder",
    text: "40 frei lizenzierte Dateien von Wikimedia Commons: 20 Fotos mit 12 bis 50 MP, 10 Bildschirmfotos von Benutzeroberflächen, 5 PNGs mit Transparenz und 5 Sonderfälle wie ein 16-Bit-Graustufenbild.",
  },
  {
    term: "SSIMULACRA2",
    text: "Misst, wie ähnlich die Ausgabe der Quelle ist. Höher ist besser, 100 heißt identisch. Ab 90 ist bei 100 % Zoom kein Unterschied zu sehen.",
  },
  {
    term: "Butteraugli",
    text: "Misst, wie stark sich die Ausgabe von der Quelle unterscheidet. Niedriger ist besser.",
  },
] as const;

export const sections: readonly Section[] = [
  {
    id: "jpeg",
    label: "JPEG",
    title: "jpegli vs. Apple ImageIO",
    lead: "Für jedes Foto sucht jeder Encoder die niedrigste Qualität, die den SSIMULACRA2-Zielwert noch erreicht. Danach werden die Dateigrößen verglichen.",
    verdict:
      "Bei gleicher Qualität sind die Dateien von [jpegli] 11 bis 14 % kleiner. Beim Wert 90 sind sie nicht einmal halb so groß.",
    chart: {
      title: "Dateigröße von jpegli im Verhältnis zu ImageIO, gleicher Wert",
      note: "Median pro Datei. ImageIO entspricht 100 %.",
      max: 100,
      bars: [
        { label: "Wert 70", value: 86.2, display: "86 %", pick: true },
        { label: "Wert 80", value: 89.0, display: "89 %", pick: true },
        { label: "Wert 90", value: 44.7, display: "45 %", pick: true },
      ],
    },
    table: {
      caption:
        "Median pro Datei über 20 Fotos. Größe ist die jpegli-Größe geteilt durch die ImageIO-Größe. Wertepaare zeigen jpegli / ImageIO.",
      columns: ["Ziel", "Dateien", "Größe", "Qualität", "Butteraugli"],
      rows: [
        ["70", "20", "0,862", "57,5 / 41", "3,17 / 3,85"],
        ["80", "20", "0,890", "84,5 / 59", "2,08 / 2,44"],
        ["90", "9 von beiden erreicht", "0,447", "98 / 100", "—"],
      ],
    },
    notes: [
      "Beim Wert 90 verfehlte ImageIO das Ziel bei 11 von 20 Fotos, selbst mit Qualität 100. jpegli verfehlte es bei 7.",
      "Beim gleichen SSIMULACRA2-Wert hat jpegli auch den geringeren Butteraugli-Abstand. Die kleineren Dateien sind also kein Effekt einer einzelnen Metrik.",
      "Die beiden Qualitätsskalen sind nicht gleich. Bei SSIMULACRA2 80 liefert jpegli mit Qualität 85 etwa dasselbe Ergebnis wie ImageIO mit Qualität 59.",
    ],
  },
  {
    id: "png-lossy",
    label: "PNG, verlustbehaftet",
    title: "quantizr vs. pngquant",
    lead: "Beide Quantisierer liefen über 10 Bildschirmfotos und 5 PNGs mit Transparenz, jeweils mit einer Palette von 16, 32, 64, 128 oder 256 Farben und einem Dithering von 0, 0,5 oder 1. Anschließend optimierte [oxipng] jede Ausgabe. Pro Datei zählt die kleinste Ausgabe, die das Ziel erreicht hat.",
    verdict:
      "Wo beide das Ziel erreichen, sind die Dateien von [quantizr] bei den Werten 80 und 85 um 11 bis 13 % kleiner. quantizr steht außerdem unter einer freizügigen Lizenz.",
    chart: {
      title: "Dateigröße von quantizr im Verhältnis zu [pngquant]",
      note: "Median über die Dateien, bei denen beide Quantisierer das Ziel erreicht haben. pngquant entspricht 100 %.",
      max: 110,
      bars: [
        {
          label: "Wert 80",
          value: 87.3,
          display: "87 % · 11 Dateien",
          pick: true,
        },
        {
          label: "Wert 85",
          value: 88.8,
          display: "89 % · 6 Dateien",
          pick: true,
        },
        {
          label: "Wert 90",
          value: 102.0,
          display: "102 % · 2 Dateien",
          pick: true,
        },
      ],
    },
    table: {
      caption: "Median-SSIMULACRA2 von quantizr nach Palettengröße und Dithering",
      columns: ["Farben", "Dithering 0", "Dithering 0,5", "Dithering 1"],
      rows: [
        ["16", "22", "26", "32"],
        ["32", "47", "51", "57"],
        ["64", "63", "70", "74"],
        ["128", "76", "79", "80"],
        ["256", "83", "85", "85"],
      ],
    },
    notes: [
      "Eine feste Palettengröße funktioniert nicht. Bei 64 Farben reicht der Wert je nach Bild von 33 bis über 80.",
      "Die App probiert Paletten von klein nach groß. Sie behält die erste, die den Wert erreicht, den jpegli bei derselben Qualität erzielt. Erreicht keine Palette diesen Wert oder wird die Datei nicht kleiner, behält das Bild die volle Farbtiefe.",
      "Bei der Standardqualität der Voreinstellung Web behalten 4 von 10 Bildschirmfotos die volle Farbtiefe. Text und Verläufe in Benutzeroberflächen brauchen mehr als 256 Farben.",
      "pngquant steht unter der GPL-3. Es diente nur dem Vergleich und ist nicht Teil der App.",
    ],
  },
  {
    id: "png-lossless",
    label: "PNG, verlustfrei",
    title: "Kompressionsstufen von oxipng",
    lead: "oxipng komprimiert ein PNG neu, ohne seine Pixel zu verändern. Höhere Stufen probieren mehr Strategien aus. Ein pixelgenauer Abgleich ergab, dass jede Ausgabe mit ihrer Quelle identisch ist.",
    verdict: "Stufe 2 spart 28,4 % in 17,6 s. Stufe max spart 29,9 %, braucht dafür aber 209,5 s.",
    chart: {
      title: "Zeit für 10 Bildschirmfotos auf einem Kern",
      note: "Sekunden insgesamt für 9,5 MB Bildschirmfotos.",
      max: 210,
      bars: [
        {
          label: "-o 2",
          value: 17.6,
          display: "17,6 s · 28,4 % gespart",
          pick: true,
        },
        { label: "-o 4", value: 32.8, display: "32,8 s · 29,7 % gespart" },
        { label: "-o max", value: 209.5, display: "209,5 s · 29,9 % gespart" },
      ],
    },
    table: {
      caption: "Bildschirmfotos, 10 Dateien, 9,5 MB",
      columns: [
        "Stufe",
        "Median gespart",
        "Gesamt gespart",
        "Median ms, alle Kerne",
        "Median ms, ein Kern",
      ],
      rows: [
        ["-o 2 (Standard)", "33,8 %", "28,4 %", "1.269", "1.544"],
        ["-o 4", "35,8 %", "29,7 %", "2.376", "3.094"],
        ["-o max", "36,4 %", "29,9 %", "5.738", "20.082"],
      ],
      pickRow: 0,
    },
    notes: [
      "[Zopfli] spart rund 3 % mehr als Stufe max, braucht aber für jede 1-MB-Datei 40 bis 85 s. Die App bietet es nicht an.",
      "Die App verarbeitet mehrere Bilder gleichzeitig. Entscheidend ist deshalb die Zeit auf einem Kern. Auf Stufe 2 braucht eine typische Datei 1,5 bis 3,7 s.",
      "Eine 37 MB große 16-Bit-Graustufendatei wird auf jeder Stufe um 0,5 % kleiner. Bei dieser Datei kosten höhere Stufen nur Zeit.",
    ],
  },
  {
    id: "resize",
    label: "Skalierung",
    title: "Skalieren in linearem Licht",
    lead: "Verglichen wurden vier Wege, ein Bild unter macOS zu verkleinern: [vImage] in linearem Licht, vImage im Gamma-Raum, ImageIO-Miniaturen und [Core Graphics]. Die Zielgrößen waren 2048 px und 1280 px an der langen Kante. Als Referenz dient ein selbst geschriebener Lanczos-4-Filter, der in linearem Licht rechnet.",
    verdict: "vImage Lanczos in linearem Licht erzielt bei jedem Bild den besten Wert.",
    chart: {
      title: "SSIMULACRA2 gegenüber der Referenz, Fotos mit 2048 px",
      note: "Median über 20 Fotos. Höher ist besser.",
      max: 100,
      bars: [
        {
          label: "vImage, lineares Licht",
          value: 92.88,
          display: "92,9",
          pick: true,
        },
        { label: "vImage, Gamma-Raum", value: 82.14, display: "82,1" },
        { label: "ImageIO-Miniatur", value: 70.29, display: "70,3" },
        { label: "Core Graphics", value: 68.77, display: "68,8" },
      ],
    },
    table: {
      caption: "Median-SSIMULACRA2, niedrigster Wert in Klammern, und Median-ms pro Foto",
      columns: ["Verfahren", "Fotos 2048", "Fotos 1280", "Bildschirmfotos 1280", "Foto ms, 2048"],
      rows: [
        ["vImage, lineares Licht", "92,9 (91,6)", "93,9 (90,7)", "90,8 (87,6)", "169"],
        ["vImage, Gamma-Raum", "82,1 (71,8)", "77,4 (63,2)", "61,7 (18,9)", "98"],
        ["ImageIO-Miniatur", "70,3 (46,5)", "65,4 (34,7)", "53,8 (12,8)", "66"],
        ["Core Graphics", "68,8 (56,4)", "63,2 (47,9)", "54,5 (14,7)", "112"],
      ],
      pickRow: 0,
    },
    notes: [
      "Wer gamma-codierte Pixel skaliert, macht feine Details dunkler oder heller, etwa Text, Laub und Spitzlichter. Je stärker die Verkleinerung, desto größer der Fehler.",
      "Lineares Licht kostet 60 bis 70 ms pro Foto. Bei einem 50-MP-Foto liegt der maximale Speicherbedarf bei 1,3 GB, im Gamma-Raum bei 602 MB.",
    ],
  },
  {
    id: "speed",
    label: "Tempo",
    title: "100 Fotos von Anfang bis Ende",
    lead: "Underpressured decodierte 100 Fotos mit rund 12 MP, vier gleichzeitig. Jedes Foto wurde in linearem Licht auf 2048 px skaliert, mit jpegli bei Qualität 80 codiert und auf die Festplatte geschrieben.",
    verdict:
      "Underpressured braucht auf dem M2 4,45 s. Das Ziel sind 30 s auf einem M1 in der Grundausstattung.",
    chart: {
      title: "Median-Zeit pro Foto nach Arbeitsschritt",
      note: "Millisekunden, vier Fotos gleichzeitig verarbeitet.",
      max: 100,
      bars: [
        { label: "Decodieren", value: 31.8, display: "31,8 ms" },
        { label: "Skalieren", value: 95.0, display: "95,0 ms" },
        { label: "Codieren", value: 21.3, display: "21,3 ms" },
        { label: "Schreiben", value: 0.5, display: "0,5 ms" },
      ],
    },
    table: {
      caption: "Gesamtzeit für den ganzen Stapel von 100 Fotos",
      columns: ["Durchlauf", "Sekunden"],
      rows: [
        ["1", "4,359"],
        ["2", "4,452"],
        ["3", "4,492"],
        ["Median", "4,452"],
      ],
      pickRow: 3,
    },
    notes: [
      "Das sind etwa 22 Fotos pro Sekunde. Der maximale Speicherbedarf liegt bei rund 0,8 GB.",
      "Für einen M1 in der Grundausstattung liegt die Schätzung für denselben Stapel bei 5,3 s. Bremst die Speicherbandbreite stärker als erwartet, sind es geschätzt 6,7 s. Beides ist weniger als ein Viertel der angepeilten 30 s.",
      "Die Warteschlange ist kein Engpass. Sie plant 10.000 Einträge in 89 ms ein.",
    ],
  },
];

export const tools = {
  caption: "Verwendete Versionen",
  columns: ["Werkzeug", "Version", "Lizenz"],
  rows: [
    ["SSIMULACRA2, Butteraugli", "[libjxl] 0.12.0", "BSD-3"],
    ["jpegli", "Commit 031a007", "BSD-3"],
    ["oxipng", "10.2.1", "MIT"],
    ["quantizr", "1.4.3", "MIT-ähnlich"],
    ["pngquant (nur zum Vergleich)", "3.0.3", "GPL-3.0"],
  ],
} as const satisfies Table;

export const caveats = [
  "Die meisten Zeiten stammen aus Einzelläufen auf einem Rechner, der nebenbei weitere Benchmarks ausführte. Unterschiede unter 10 % sind als Rauschen zu werten. Die Rangfolge blieb zwischen den Läufen gleich.",
  "Die Werte messen, wie nah jede Ausgabe an ihrer Quelle liegt, nicht den persönlichen Geschmack. Die PNG-Ergebnisse habe ich zusätzlich mit eigenen Augen geprüft.",
  "Alle Eingabedateien lagen im Festplatten-Cache. HEIC- und RAW-Decodierung waren nicht Teil der Tests.",
];
