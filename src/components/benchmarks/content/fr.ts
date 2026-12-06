import type { Table } from "../../../shared/types/table";
import type { Section } from "./types";

export const meta = {
  title: "Mesures de compression d’images d’Underpressured",
  description:
    "Tailles de fichier, scores de qualité et temps de traitement d’Underpressured pour compresser et redimensionner des images, protocole et limites compris.",
  socialTitle: "Le traitement d’images d’Underpressured face aux alternatives",
  socialDescription:
    "Comparez les résultats de compression JPEG et PNG, de redimensionnement en lumière linéaire et de traitement par lots, avec le protocole de test et ce que les chiffres montrent.",
} as const;

export const page = {
  title: "Mesures",
  navLabel: "Sujets des mesures",
  overview: { id: "overview", title: "Vue d’ensemble" },
  setup: { id: "setup", title: "Protocole de test" },
  method: { id: "method", title: "Méthode et limites" },
  resultLabel: "Résultat",
  unpublished:
    "Les scripts de mesure, les images sources et les résultats complets ne sont pas encore publics.",
  related:
    "Le [comparatif avec les autres compresseurs d’images pour Mac](/compare) passe en revue prix, formats et confidentialité.",
} as const;

export const intro =
  "Ces tests comparent les méthodes de traitement d’images d’Underpressured. Ils mesurent la taille des fichiers, la qualité et le temps de traitement sur une seule machine et un seul jeu de 40 images : vos résultats peuvent donc varier. [SSIMULACRA2] et [Butteraugli] notent chaque fichier de sortie par rapport à son fichier source.";

export const stats = [
  {
    value: "−11 %",
    label: "de taille sur les fichiers JPEG par rapport à [ImageIO], à qualité égale",
  },
  {
    value: "4,45 s",
    label: "pour qu’Underpressured redimensionne et encode 100 photos de 12 Mpx",
  },
  {
    value: "28 %",
    label: "de moins sur les captures d’écran, sans changer un seul pixel",
  },
  {
    value: "+10",
    label:
      "points SSIMULACRA2 quand le redimensionnement se fait en lumière linéaire plutôt qu’en espace gamma",
  },
] as const;

export const setup = [
  {
    term: "Machine",
    text: "Apple M2 (4 cœurs performance + 4 cœurs efficacité), 16 Go, macOS 27.",
  },
  {
    term: "Images",
    text: "40 fichiers sous licence libre issus de Wikimedia Commons. Le jeu comprend 20 photos de 12 à 50 Mpx, 10 captures d’écran d’interface, 5 PNG avec transparence et 5 cas limites, comme un fichier en niveaux de gris 16 bits.",
  },
  {
    term: "SSIMULACRA2",
    text: "Mesure à quel point le fichier de sortie ressemble à la source. Plus le score est élevé, mieux c’est (100 signifie identique). À partir de 90, aucune différence n’est visible à 100 %.",
  },
  {
    term: "Butteraugli",
    text: "Mesure à quel point le fichier de sortie s’écarte de la source. Plus le score est bas, mieux c’est.",
  },
] as const;

export const sections: readonly Section[] = [
  {
    id: "jpeg",
    label: "JPEG",
    title: "jpegli contre Apple ImageIO",
    lead: "Pour chaque photo, chaque encodeur cherche la qualité la plus basse qui atteint encore le score SSIMULACRA2 visé. On compare ensuite les tailles de fichiers.",
    verdict:
      "À qualité égale, les fichiers [jpegli] sont 11 à 14 % plus légers. Au score 90, ils font moins de la moitié de la taille.",
    chart: {
      title: "Taille des fichiers jpegli en proportion d’ImageIO, à score égal",
      note: "Médiane par fichier. ImageIO vaut 100 %.",
      max: 100,
      bars: [
        { label: "Score 70", value: 86.2, display: "86 %", pick: true },
        { label: "Score 80", value: 89.0, display: "89 %", pick: true },
        { label: "Score 90", value: 44.7, display: "45 %", pick: true },
      ],
    },
    table: {
      caption:
        "Médiane par fichier sur 20 photos. La taille correspond à la taille jpegli divisée par la taille ImageIO. Les paires indiquent jpegli / ImageIO.",
      columns: ["Cible", "Fichiers", "Taille", "Qualité", "Butteraugli"],
      rows: [
        ["70", "20", "0,862", "57,5 / 41", "3,17 / 3,85"],
        ["80", "20", "0,890", "84,5 / 59", "2,08 / 2,44"],
        ["90", "9 atteints par les deux", "0,447", "98 / 100", "—"],
      ],
    },
    notes: [
      "Au score 90, ImageIO a manqué la cible sur 11 photos sur 20, même en qualité 100. jpegli l’a manquée sur 7.",
      "À score SSIMULACRA2 égal, jpegli a aussi la distance Butteraugli la plus faible. Les fichiers plus légers ne sont donc pas un artefact d’une seule métrique.",
      "Les deux échelles de qualité ne se correspondent pas. À SSIMULACRA2 80, la qualité 85 de jpegli donne à peu près le même résultat que la qualité 59 d’ImageIO.",
    ],
  },
  {
    id: "png-lossy",
    label: "PNG, avec perte",
    title: "quantizr contre pngquant",
    lead: "Les deux outils de quantification ont tourné sur 10 captures d’écran et 5 PNG avec transparence. Chaque passage utilisait une palette de 16, 32, 64, 128 ou 256 couleurs et un tramage de 0, 0,5 ou 1. [oxipng] a ensuite optimisé chaque fichier. Pour chaque image, le résultat retenu est le plus petit fichier qui atteint la cible.",
    verdict:
      "Quand les deux atteignent la cible, les fichiers [quantizr] sont 11 à 13 % plus légers aux scores 80 et 85. quantizr a en plus une licence permissive.",
    chart: {
      title: "Taille des fichiers quantizr en proportion de [pngquant]",
      note: "Médiane sur les fichiers pour lesquels les deux outils ont atteint la cible. pngquant vaut 100 %.",
      max: 110,
      bars: [
        {
          label: "Score 80",
          value: 87.3,
          display: "87 % · 11 fichiers",
          pick: true,
        },
        {
          label: "Score 85",
          value: 88.8,
          display: "89 % · 6 fichiers",
          pick: true,
        },
        {
          label: "Score 90",
          value: 102.0,
          display: "102 % · 2 fichiers",
          pick: true,
        },
      ],
    },
    table: {
      caption: "SSIMULACRA2 médian de quantizr selon la taille de palette et le tramage",
      columns: ["Couleurs", "Tramage 0", "Tramage 0,5", "Tramage 1"],
      rows: [
        ["16", "22", "26", "32"],
        ["32", "47", "51", "57"],
        ["64", "63", "70", "74"],
        ["128", "76", "79", "80"],
        ["256", "83", "85", "85"],
      ],
    },
    notes: [
      "Une taille de palette fixe ne marche pas. À 64 couleurs, le score va de 33 à plus de 80 selon l’image.",
      "L’app essaie les palettes de la plus petite à la plus grande. Elle garde la première qui atteint le score qu’obtient jpegli à la même qualité. Si aucune palette n’y arrive, ou si le fichier n’est pas plus léger, l’image garde toutes ses couleurs.",
      "Avec la qualité par défaut du préréglage Web, 4 captures d’écran sur 10 gardent toutes leurs couleurs. Le texte et les dégradés d’interface demandent plus de 256 couleurs.",
      "pngquant est sous licence GPL-3. Il a servi uniquement à la comparaison et ne fait pas partie de l’app.",
    ],
  },
  {
    id: "png-lossless",
    label: "PNG, sans perte",
    title: "Niveaux de compression d’oxipng",
    lead: "oxipng recompresse un PNG sans modifier ses pixels. Les niveaux élevés essaient davantage de stratégies de compression. Une vérification pixel par pixel a montré que chaque fichier de sortie était identique à sa source.",
    verdict:
      "Le niveau 2 fait gagner 28,4 % en 17,6 s. Le niveau max fait gagner 29,9 %, mais prend 209,5 s.",
    chart: {
      title: "Temps d’optimisation de 10 captures d’écran sur un seul cœur",
      note: "Total en secondes pour 9,5 Mo de captures d’écran.",
      max: 210,
      bars: [
        {
          label: "-o 2",
          value: 17.6,
          display: "17,6 s · 28,4 % gagnés",
          pick: true,
        },
        { label: "-o 4", value: 32.8, display: "32,8 s · 29,7 % gagnés" },
        {
          label: "-o max",
          value: 209.5,
          display: "209,5 s · 29,9 % gagnés",
        },
      ],
    },
    table: {
      caption: "Captures d’écran, 10 fichiers, 9,5 Mo",
      columns: [
        "Niveau",
        "Gain médian",
        "Gain total",
        "ms médianes, tous les cœurs",
        "ms médianes, un cœur",
      ],
      rows: [
        ["-o 2 (par défaut)", "33,8 %", "28,4 %", "1 269", "1 544"],
        ["-o 4", "35,8 %", "29,7 %", "2 376", "3 094"],
        ["-o max", "36,4 %", "29,9 %", "5 738", "20 082"],
      ],
      pickRow: 0,
    },
    notes: [
      "[Zopfli] gagne environ 3 % de plus que le niveau max, mais met 40 à 85 s par fichier de 1 Mo. L’app ne le propose pas.",
      "L’app traite plusieurs images en même temps : c’est donc le temps sur un seul cœur qui compte. Au niveau 2, un fichier typique prend de 1,5 à 3,7 s.",
      "Un fichier en niveaux de gris 16 bits de 37 Mo ne perd que 0,5 % à tous les niveaux. Sur ce fichier, les niveaux élevés ne font qu’ajouter du temps.",
    ],
  },
  {
    id: "resize",
    label: "Redimensionnement",
    title: "Redimensionner en lumière linéaire",
    lead: "Nous avons comparé quatre façons de réduire une image sous macOS : [vImage] en lumière linéaire, vImage en espace gamma, les vignettes ImageIO et [Core Graphics]. Les tailles visées étaient de 2048 px et 1280 px sur le grand côté. La référence est un filtre Lanczos-4 écrit à la main, qui travaille en lumière linéaire.",
    verdict: "vImage Lanczos en lumière linéaire obtient le meilleur score sur toutes les images.",
    chart: {
      title: "SSIMULACRA2 par rapport à la référence, photos à 2048 px",
      note: "Médiane sur 20 photos. Plus c’est élevé, mieux c’est.",
      max: 100,
      bars: [
        {
          label: "vImage, lumière linéaire",
          value: 92.88,
          display: "92,9",
          pick: true,
        },
        { label: "vImage, espace gamma", value: 82.14, display: "82,1" },
        { label: "Vignette ImageIO", value: 70.29, display: "70,3" },
        { label: "Core Graphics", value: 68.77, display: "68,8" },
      ],
    },
    table: {
      caption:
        "SSIMULACRA2 médian avec le score le plus bas entre parenthèses, et ms médianes par photo",
      columns: ["Méthode", "Photos 2048", "Photos 1280", "Captures 1280", "ms par photo, 2048"],
      rows: [
        ["vImage, lumière linéaire", "92,9 (91,6)", "93,9 (90,7)", "90,8 (87,6)", "169"],
        ["vImage, espace gamma", "82,1 (71,8)", "77,4 (63,2)", "61,7 (18,9)", "98"],
        ["Vignette ImageIO", "70,3 (46,5)", "65,4 (34,7)", "53,8 (12,8)", "66"],
        ["Core Graphics", "68,8 (56,4)", "63,2 (47,9)", "54,5 (14,7)", "112"],
      ],
      pickRow: 0,
    },
    notes: [
      "Redimensionner des pixels encodés en gamma assombrit ou éclaircit les détails fins, comme le texte, le feuillage ou les hautes lumières. Plus la réduction est forte, plus l’erreur grandit.",
      "La lumière linéaire ajoute 60 à 70 ms par photo. Pour une photo de 50 Mpx, le pic de mémoire atteint 1,3 Go, contre 602 Mo en espace gamma.",
    ],
  },
  {
    id: "speed",
    label: "Vitesse",
    title: "100 photos, du début à la fin",
    lead: "Underpressured a décodé 100 photos d’environ 12 Mpx, quatre à la fois. Il a redimensionné chaque photo à 2048 px en lumière linéaire, l’a encodée avec jpegli en qualité 80, puis l’a écrite sur le disque.",
    verdict:
      "Underpressured met 4,45 s sur un M2. L’objectif est de 30 s sur un M1 d’entrée de gamme.",
    chart: {
      title: "Temps médian par photo et par étape",
      note: "En millisecondes, avec quatre photos traitées en même temps.",
      max: 100,
      bars: [
        { label: "Décodage", value: 31.8, display: "31,8 ms" },
        { label: "Redimensionnement", value: 95.0, display: "95,0 ms" },
        { label: "Encodage", value: 21.3, display: "21,3 ms" },
        { label: "Écriture", value: 0.5, display: "0,5 ms" },
      ],
    },
    table: {
      caption: "Durée réelle pour le lot complet de 100 photos",
      columns: ["Passage", "Secondes"],
      rows: [
        ["1", "4,359"],
        ["2", "4,452"],
        ["3", "4,492"],
        ["Médiane", "4,452"],
      ],
      pickRow: 3,
    },
    notes: [
      "Cela fait environ 22 photos par seconde. Le pic de mémoire tourne autour de 0,8 Go.",
      "Sur un M1 d’entrée de gamme, le même lot prendrait environ 5,3 s. Si la bande passante mémoire le ralentit plus que prévu, l’estimation monte à 6,7 s. Dans les deux cas, c’est moins du quart de l’objectif de 30 s.",
      "La file d’attente n’est pas un goulot d’étranglement : elle planifie 10 000 éléments en 89 ms.",
    ],
  },
];

export const tools = {
  caption: "Versions figées",
  columns: ["Outil", "Version", "Licence"],
  rows: [
    ["SSIMULACRA2, Butteraugli", "[libjxl] 0.12.0", "BSD-3"],
    ["jpegli", "commit 031a007", "BSD-3"],
    ["oxipng", "10.2.1", "MIT"],
    ["quantizr", "1.4.3", "Type MIT"],
    ["pngquant (comparaison uniquement)", "3.0.3", "GPL-3.0"],
  ],
} as const satisfies Table;

export const caveats = [
  "La plupart des temps viennent d’un seul passage, sur une machine qui faisait tourner d’autres mesures en parallèle. Considérez les écarts de moins de 10 % comme du bruit. Le classement, lui, n’a pas bougé d’un passage à l’autre.",
  "Les scores mesurent la proximité de chaque fichier avec sa source, pas le goût. J’ai aussi vérifié les résultats PNG à l’œil.",
  "Toutes les images d’entrée étaient dans le cache disque. Les tests ne couvrent pas le décodage HEIC ni RAW.",
];
