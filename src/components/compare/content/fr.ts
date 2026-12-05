import { siteConfig } from "../../../shared/config/site";
import type { Table } from "../../../shared/types/table";
import type { Faq, Tool } from "./types";

export const lastChecked = {
  iso: "2026-11-19",
  label: "19 novembre 2026",
} as const;

export const title = "Quel compresseur d’images choisir sur Mac ?";

export const meta = {
  title: "Alternatives à ImageOptim sur Mac : le comparatif",
  description:
    "ImageOptim, Clop, Zipic, iMazing Converter, Squoosh et d’autres, comparés sur le prix, les formats, la confidentialité et la façon de travailler. Avec les cas où Underpressured n’est pas le bon choix.",
  socialTitle: title,
  socialDescription:
    "Underpressured et dix autres outils d’images pour Mac côte à côte : prix, formats, confidentialité, et quand préférer l’un des autres.",
} as const;

export const page = {
  breadcrumb: "Comparatif",
  navLabel: "Sujets du comparatif",
  overview: { id: "overview", title: "Vue d’ensemble" },
  features: { id: "features", title: "Liste des fonctions" },
  choice: { id: "choice", title: "À vous de choisir" },
  fit: { id: "fit", title: "La place d’Underpressured" },
  limits: { id: "limits", title: "Quand une autre app vous conviendra mieux" },
  faq: { id: "questions", title: "Questions" },
  try: { id: "try", title: "Essayez-le sur votre propre dossier" },
} as const;

export const intro = [
  "Cette page compare dix outils qui allègent les images sur Mac, dont ImageOptim, Clop, Zipic et Squoosh. Pour chacun, vous trouverez ce qu’il fait bien, les points à surveiller et le prix. Underpressured est l’app que je développe, et la page dit aussi quand une autre app vous ira mieux.",
] as const;

export const note = {
  disclosure:
    "Je développe Underpressured. Personne n’a payé pour figurer ici ou pour en être absent. Chaque information sur une autre app vient de son propre site (lien à la fin de sa description) et de mon expérience.",
  checkedLabel: "Dernière vérification",
  checkedFollowUp:
    "Les prix changent : vérifiez sur chaque site avant d’acheter. Si vous repérez une erreur, [prévenez-moi](/support) et je la corrigerai.",
} as const;

export const appLabels = {
  goodAt: "Points forts",
  keepInMind: "À savoir",
} as const;

export const underpressuredLink = {
  text: "Mesures : protocole, chiffres et limites",
  href: "/benchmarks",
} as const;

export const table: Table = {
  caption: "Les compresseurs d’images pour Mac en un coup d’œil",
  columns: [
    "App",
    "Prix",
    "Open source",
    "Plateforme",
    "Par lots",
    "Formats écrits",
    "Redimensionnement",
    "Automatisation",
  ],
  rows: [
    [
      "Underpressured",
      "Gratuit",
      "Oui, MIT",
      "Mac, Apple silicon, macOS 27+",
      "Oui",
      "JPEG, PNG",
      "Oui",
      "Aucune",
    ],
    [
      "ImageOptim",
      "Gratuit",
      "Oui, GPL",
      "Mac, macOS 11+",
      "Oui",
      "Même format qu’en entrée",
      "Non",
      "Ligne de commande, Services du Finder",
    ],
    [
      "iMazing Converter",
      "Gratuit",
      "Non",
      "Mac, Windows",
      "Oui",
      "JPEG, PNG depuis HEIC",
      "Oui",
      "Aucune",
    ],
    [
      "Clop",
      "Version gratuite, Pro 15 € une fois",
      "Non",
      "Mac, macOS 14+",
      "Oui",
      "Nombreux, dont WebP, AVIF, JXL",
      "Oui",
      "Presse-papiers, dossiers surveillés",
    ],
    [
      "Zipic",
      "25 par jour gratuits, 29,99 $ une fois",
      "Non",
      "Mac, macOS 13+ ; Windows en bêta",
      "Oui",
      "Nombreux, dont WebP, AVIF, JXL",
      "Oui",
      "Dossiers surveillés, Raccourcis, ligne de commande",
    ],
    [
      "Compresto",
      "À partir de 49 $ une fois",
      "Non",
      "Mac, macOS 13+",
      "Oui",
      "Images, vidéo, PDF",
      "Non précisé",
      "Dossiers surveillés",
    ],
    [
      "JPEGmini",
      "50 par jour gratuits, Pro 59 $ une fois",
      "Non",
      "Mac, Windows",
      "Oui",
      "JPEG, HEIC",
      "Pro",
      "Dossiers surveillés, plug-ins",
    ],
    [
      "TinyPNG",
      "20 images gratuites, puis abonnement",
      "Non",
      "Web, envoi des fichiers",
      "20 à la fois",
      "Nombreux, dont WebP, AVIF, JXL",
      "API uniquement",
      "API, plug-ins",
    ],
    [
      "Squoosh",
      "Gratuit",
      "Oui, Apache 2.0",
      "Tout navigateur, en local",
      "Non",
      "Nombreux, dont WebP, AVIF",
      "Oui",
      "Aucune",
    ],
    [
      "XnConvert",
      "Gratuit pour un usage personnel, 15 € pour les entreprises",
      "Non",
      "Mac, Windows, Linux",
      "Oui",
      "Environ 70 formats",
      "Oui",
      "Dossiers surveillés",
    ],
    [
      "Convertir l’image (Finder)",
      "Gratuit, intégré",
      "Non",
      "Mac, macOS 12+",
      "Oui",
      "JPEG, PNG, HEIF",
      "Petite, moyenne, grande",
      "Raccourcis, Automator",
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
      "ImageOptim est sans doute l’optimiseur d’images le plus connu sur Mac. Il est gratuit, open source (GPL) et existe depuis des années. Déposez-y des images et il les recompresse sur place avec une série d’outils réputés : MozJPEG, pngquant, Zopfli, Pngcrush, SVGO et d’autres. Il travaille sans perte par défaut ; la compression avec perte est une option.",
    good: [
      "Optimisation sans perte des JPEG, PNG, GIF et SVG.",
      "Il propose énormément de réglages PNG. D’après mon expérience, si vous êtes prêt à passer du temps à les essayer, vous obtiendrez des PNG à peu près aussi légers que possible.",
      "Gratuit, sans limite.",
      "Un outil en ligne de commande, un menu Services dans le Finder et une intégration à Sketch.",
      "Fonctionne sur macOS 11 et versions ultérieures, Mac Intel compris.",
    ],
    mind: [
      "Il garde chaque fichier dans son format d’origine : il ne redimensionne pas et ne convertit pas.",
      "Il écrase les originaux, et il n’y a pas de préréglages enregistrés.",
    ],
  },
  {
    id: "imazing-converter",
    name: "iMazing Converter",
    url: "https://imazing.com/converter",
    icon: "/images/compare/imazing-converter.png",
    summary:
      "Un convertisseur gratuit des créateurs d’iMazing. Il convertit les photos d’iPhone en HEIC et les vidéos en HEVC dans des formats que les autres apps, et les autres gens, savent ouvrir.",
    good: [
      "HEIC vers JPEG ou PNG, et vidéo HEVC vers MP4 H.264.",
      "Réglages de qualité et de résolution, choix de garder ou de retirer les données EXIF, profils colorimétriques à gamut étendu.",
      "Disponible sur Mac et Windows.",
    ],
    mind: [
      "Il convertit les formats d’Apple, mais ne compresse pas un JPEG ou un PNG que vous avez déjà.",
    ],
  },
  {
    id: "clop",
    name: "Clop",
    url: "https://lowtechguys.com/clop/",
    icon: "/images/compare/clop.png",
    summary:
      "Un utilitaire Mac qui compresse les fichiers au moment où vous les copiez ou les faites glisser. Copiez une image : Clop la compresse directement dans le presse-papiers, et vous collez un fichier plus léger. Faites glisser des fichiers sur sa zone de dépôt, que vous pouvez faire apparaître sous le curseur, pour les compresser ou les convertir. Il gère aussi la vidéo et les PDF, et tout tourne en local.",
    good: [
      "La compression dans le presse-papiers et la zone de glisser-déposer, toutes deux bien pensées.",
      "Des dossiers surveillés pour les tâches qu’on règle une fois pour toutes.",
      "Compression de vidéos et de PDF, et export en WebP, AVIF et JPEG XL.",
      "Des chaînes de traitement et des zones de préréglages pour les tâches répétitives, plus des raccourcis clavier pour redimensionner.",
      "Il existe une version gratuite, et la version Pro coûte 15 € une fois pour toutes.",
    ],
    mind: [
      "La version gratuite accepte jusqu’à 5 fichiers déposés à la fois. Le mode par lots est réservé à la version Pro, tout comme l’optimisation automatique du presse-papiers, d’après sa grille tarifaire.",
      "L’app est propriétaire, même si les encodeurs qu’elle utilise sont open source.",
      "J’aime plusieurs de ses idées. Mais pour moi, les panneaux et les options demandent plus d’attention que je n’ai envie d’en donner à une tâche rapide. C’est une question de goût : essayez la version gratuite et faites-vous votre avis.",
    ],
  },
  {
    id: "zipic",
    name: "Zipic",
    url: "https://zipic.app/",
    icon: "/images/compare/zipic.png",
    summary:
      "Un compresseur Mac soigné, avec une longue liste de fonctions et de nombreuses façons de l’automatiser.",
    good: [
      "De nombreux formats : JPEG, PNG, WebP, HEIC, AVIF, JPEG XL, TIFF, GIF, SVG, PDF, etc.",
      "Dossiers surveillés, Raccourcis d’Apple, une extension Raycast, une ligne de commande et une intégration au Finder.",
      "Fonctionne hors ligne sur macOS 13+, sur Mac Intel et Apple silicon. Une version Windows est en bêta.",
    ],
    mind: [
      "La version gratuite autorise 25 compressions par jour avec les formats de base ; l’usage illimité coûte 29,99 $ une fois, pour 2 appareils.",
    ],
  },
  {
    id: "compresto",
    name: "Compresto",
    url: "https://compresto.app/",
    icon: "/images/compare/compresto.png",
    summary:
      "Une app Mac payante qui compresse vidéos, images, GIF et PDF au même endroit. Elle est aussi sur Setapp.",
    good: [
      "Une seule app pour beaucoup de types de fichiers, pratique si vous compressez autant de vidéos que d’images.",
      "Dossiers surveillés et traitement local accéléré sur Apple silicon, sous macOS 13+.",
    ],
    mind: [
      "Les licences à vie commencent à 49 $ pour un Mac, et il existe aussi un abonnement.",
      "Si vous ne travaillez qu’avec des images, vous paierez pour des fonctions vidéo qui ne vous serviront pas.",
    ],
  },
  {
    id: "jpegmini",
    name: "JPEGmini",
    url: "https://www.jpegmini.com/",
    icon: "/images/compare/jpegmini.png",
    summary:
      "Un optimiseur de photos commercial qui existe depuis longtemps, apprécié des photographes.",
    good: [
      "Optimisation JPEG et HEIC qui cherche à garder l’aspect des photos.",
      "Plug-ins pour Lightroom, Photoshop et Capture One dans les offres supérieures.",
      "Automatisations par dossiers surveillés.",
    ],
    mind: [
      "La version Pro coûte 59 $ une fois, et les plug-ins et automatisations sont en supplément. La version gratuite permet 50 images par jour après une période d’essai.",
      "Il ne traite que les photos : pas de prise en charge du PNG.",
    ],
  },
  {
    id: "tinypng",
    name: "TinyPNG",
    url: "https://tinypng.com/",
    icon: "/images/compare/tinypng.png",
    summary:
      "Sans doute le compresseur en ligne le plus connu. Il a aussi une API et des plug-ins pour WordPress et Figma.",
    good: [
      "Rien à installer : il fonctionne sur n’importe quel ordinateur.",
      "Une bonne compression PNG avec perte, et un export en AVIF, WebP, JPEG XL, PNG, JPEG et SVG.",
      "L’API convient aux sites qui traitent automatiquement les fichiers envoyés.",
    ],
    mind: [
      "Vos images sont envoyées sur les serveurs de TinyPNG, et le site indique les conserver jusqu’à 48 heures.",
      "L’outil web gratuit accepte 20 images à la fois, de 5 Mo maximum chacune ; au-delà, il faut un abonnement.",
    ],
  },
  {
    id: "squoosh",
    name: "Squoosh",
    url: "https://squoosh.app/",
    icon: "/images/compare/squoosh.png",
    summary:
      "Une app web gratuite et open source (Apache 2.0) de Google Chrome Labs. Elle tourne dans votre navigateur et n’envoie pas votre image à un serveur, même si le site utilise Google Analytics pour des statistiques de visite basiques.",
    good: [
      "Régler une image à l’œil, avec un curseur qui montre l’original et le résultat côte à côte.",
      "Des formats modernes comme AVIF et WebP, sur n’importe quel système.",
    ],
    mind: ["Elle traite une image à la fois : l’app web n’a pas de mode par lots."],
  },
  {
    id: "xnconvert",
    name: "XnConvert",
    url: "https://www.xnview.com/en/xnconvert/",
    icon: "/images/compare/xnconvert.png",
    summary: "Un convertisseur par lots pour Windows, macOS et Linux, par les créateurs de XnView.",
    good: [
      "Lit plus de 500 formats et en écrit environ 70.",
      "Plus de 80 actions par lots : redimensionnement, recadrage, rotation, couleur, filigranes, métadonnées, dossiers surveillés.",
      "Fonctionne sous Windows, macOS et Linux.",
    ],
    mind: [
      "Il est gratuit pour un usage privé ou éducatif ; les entreprises ont besoin d’une licence (15 € par poste).",
      "L’interface est chargée et ne ressemble pas à une app Mac, et la compression n’y est qu’une action parmi d’autres.",
    ],
  },
  {
    id: "finder",
    name: "Finder et Aperçu",
    url: "https://www.macrumors.com/how-to/convert-images-macos-finder/",
    icon: "/images/compare/finder.png",
    summary:
      "Vous n’avez peut-être besoin d’aucune autre app. Depuis macOS 12 Monterey, le Finder propose une action rapide Convertir l’image. Sélectionnez des images, faites un clic droit, puis choisissez Actions rapides, puis Convertir l’image. Choisissez JPEG, PNG ou HEIF, une taille (petite, moyenne, grande ou taille réelle), et si vous gardez les métadonnées. Aperçu peut exporter une image à la fois avec un curseur de qualité.",
    good: [
      "Gratuit et déjà installé sur macOS 12 et versions ultérieures.",
      "Suffisant pour quelques fichiers de temps en temps ; Aperçu permet d’exporter une image depuis bien plus longtemps.",
    ],
    mind: [
      "Peu de réglages : ni taille exacte en pixels, ni réglage de qualité dans Convertir l’image.",
      "Rien n’est mémorisé d’une fois sur l’autre, et les encodeurs standard d’Apple ne visent pas les fichiers les plus légers.",
    ],
  },
];

export const underpressured = {
  id: "underpressured",
  name: "Underpressured",
  icon: "/icon-192.png",
  summary:
    "Une app Mac gratuite et open source (MIT) qui allège un lot d’images. Vous choisissez un préréglage et l’endroit où vont les résultats, puis vous déposez des fichiers ou des dossiers.",
  good: [
    "L’interface est simple, avec une seule fenêtre et peu de choix : rien à apprendre avant votre premier lot.",
    "Les préréglages regroupent format, qualité, taille maximale et métadonnées. Quatre sont fournis, vous pouvez en garder jusqu’à 20 et passer de l’un à l’autre avec ⌘1 à ⌘9.",
    "Vous décidez du sort des originaux : les remplacer, les placer dans la corbeille, ou ne pas y toucher et exporter des copies dans un autre dossier, avec les mêmes sous-dossiers. En cas de conflit de noms, un suffixe est ajouté : rien n’est écrasé par surprise.",
    "Chaque résultat passe d’abord par un fichier temporaire, et les fichiers enregistrés gardent leurs dates d’origine, leurs tags du Finder et leurs autorisations.",
    "Il encode le JPEG avec jpegli, le PNG avec perte avec quantizr et le PNG sans perte avec oxipng, et il redimensionne avec Lanczos en lumière linéaire.",
    "Il lit le HEIC, le WebP, l’AVIF, le TIFF et le JPEG XL, et écrit du JPEG ou du PNG : il convertit donc aussi les photos d’iPhone.",
    "Si un résultat devait être plus lourd que l’original, l’original est conservé, et les fichiers déjà optimisés sont ignorés la fois suivante.",
    "Pas de limites, pas de compte, pas de statistiques d’usage : tout se passe sur votre Mac.",
  ],
  mind: [
    "Il faut un Mac Apple silicon sous macOS 27 ou version ultérieure. La plupart des apps ci-dessus tournent sur des systèmes plus anciens et sur Mac Intel.",
    "Il n’écrit que du JPEG et du PNG pour l’instant.",
    "Il ne gère ni le GIF, ni le SVG, ni le RAW, ni les images animées, ni la vidéo, ni le PDF.",
    "Pas de dossiers surveillés, d’automatisation du presse-papiers, d’outil en ligne de commande ni d’actions Raccourcis.",
    "C’est une app jeune. S’il vous manque quelque chose, écrivez-moi depuis la page Assistance et j’essaierai de l’ajouter.",
  ],
} as const;

export const fit =
  "J’ai créé Underpressured pour alléger un dossier d’images avec le moins de décisions possible. Il s’adresse à ceux qui traitent des photos ou des captures d’écran encore et encore, et qui veulent le même résultat à chaque fois. Enregistrez vos réglages une fois dans un préréglage, puis déposez un dossier. L’app redimensionne, convertit et compresse en une seule passe, garde l’arborescence quand vous exportez des copies, et ne rend jamais un fichier plus lourd. Elle est gratuite, open source, et n’envoie rien en ligne.";

export const limits: readonly string[] = [
  "**Votre Mac a une puce Intel ou tourne sous macOS 26 ou une version antérieure.** Underpressured ne s’y lancera pas, mais ImageOptim, Clop, Zipic et XnConvert, si.",
  "**Il vous faut du WebP, de l’AVIF ou du HEIC en sortie.** Underpressured n’écrit que du JPEG et du PNG pour l’instant. Regardez du côté de Clop, Zipic, Squoosh ou TinyPNG.",
  "**Vous voulez compresser vos images au moment de les copier ou de les faire glisser.** Clop est conçu pour ça.",
  "**Vous travaillez avec de la vidéo, des GIF, du SVG ou des PDF.** Clop, Compresto et Zipic s’en chargent. ImageOptim gère le GIF et le SVG.",
  "**Vous retouchez vos photos dans Lightroom ou Photoshop et voulez les optimiser à l’export.** JPEGmini a des plug-ins pour les deux.",
  "**Vous avez juste quelques photos d’iPhone à convertir.** L’action Convertir l’image du Finder est déjà sur votre Mac.",
];

export const faq: readonly Faq[] = [
  {
    question: "Quelle est une bonne alternative gratuite à ImageOptim sur Mac ?",
    answer:
      "Sur un Mac Apple silicon sous macOS 27, Underpressured est gratuit et open source comme ImageOptim, et il ajoute le redimensionnement, la conversion de format et les préréglages enregistrés. Sur un Mac plus ancien ou Intel, ImageOptim reste le meilleur choix gratuit. Squoosh fonctionne dans n’importe quel navigateur si vous n’avez qu’une image.",
  },
  {
    question: "Underpressured peut-il remplacer ImageOptim ?",
    answer:
      "Pour le JPEG et le PNG sur un Mac Apple silicon récent, oui. ImageOptim gère encore le GIF et le SVG, et tourne sur des Mac plus anciens.",
  },
  {
    question: "Underpressured compresse-t-il mieux que les autres apps ?",
    answer:
      "Ça dépend des images et des réglages. Mes mesures comparent les encodeurs d’Underpressured à celui d’Apple et à pngquant. Je n’ai pas encore fait de test équivalent face aux autres apps, donc je ne l’affirme pas. [Voir les mesures](/benchmarks).",
  },
  {
    question: "Peut-on compresser des images sur Mac sans rien installer ?",
    answer:
      "Oui. L’action rapide Convertir l’image du Finder sait réduire et convertir des images, et Aperçu exporte une image à la fois avec un curseur de qualité. Dans un navigateur, Squoosh travaille en local, alors que TinyPNG envoie les fichiers sur ses serveurs.",
  },
  {
    question: "Quels compresseurs d’images pour Mac gardent mes fichiers privés ?",
    answer:
      "Underpressured, ImageOptim, Clop, Zipic, Compresto, XnConvert et le Finder traitent tous les images sur votre Mac. Squoosh tourne dans le navigateur sans rien envoyer. TinyPNG envoie les images sur ses serveurs.",
  },
  {
    question: "Pourquoi Underpressured est-il gratuit ?",
    answer: "C’est un projet open source sous licence MIT. Il n’y a pas d’offre payante.",
  },
];

export const outro =
  "Si vous hésitez encore, lancez deux apps sur des copies du même dossier et comparez les résultats. Underpressured affiche la variation de taille de chaque fichier.";

export const tryDownload = `Téléchargez Underpressured sur le [Mac App Store](${siteConfig.urls.appStore}) ou dans les [versions GitHub](${siteConfig.urls.githubReleases}). S’il ne convient pas à votre façon de travailler, j’espère que cette page vous aura aidé à trouver l’app qui vous ira.`;
