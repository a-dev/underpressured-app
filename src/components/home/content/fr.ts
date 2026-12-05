import { siteConfig } from "../../../shared/config/site";

export const links = {
  appStore: siteConfig.urls.appStore,
  githubRelease: siteConfig.urls.githubReleases,
  source: siteConfig.urls.githubRepo,
  changelog: siteConfig.urls.changelog,
} as const;

export const meta = {
  title: "Underpressured : compression d’images par lots sur Mac",
  description:
    "Underpressured est une app Mac gratuite et open source. Compressez, convertissez et redimensionnez un dossier entier d’images d’un coup. Sans compte, sans envoi en ligne, sans abonnement.",
  socialTitle: "Underpressured : compresse, convertit et redimensionne vos images sur Mac",
  socialDescription:
    "Compressez, convertissez et redimensionnez une image ou tout un dossier sur votre Mac. Underpressured est gratuit et open source.",
} as const;

export const hero = {
  titleLines: ["Compressez", "tout"],
  lead: "Underpressured allège tout un dossier d’images sur votre Mac en une seule fois. Il compresse, convertit en JPEG ou PNG et redimensionne, puis affiche ce que chaque fichier a gagné.",
  promise: "Sans compte, sans envoi en ligne, sans abonnement.",
  appStoreAlt: "Télécharger dans le Mac App Store",
  github: "Télécharger sur GitHub",
  meta: [siteConfig.processorRequirements, "macOS 27 ou version ultérieure", "8 langues"],
  whatsNew: {
    text: `Nouveautés de la version ${siteConfig.currentVersion} →`,
    href: "#whats-new",
  },
  stickers: {
    free: "Gratuit",
    new: "NOUVEAU : aperçus dans la liste des fichiers",
  },
  shot: {
    name: "05-finished",
    alt: "La fenêtre d’Underpressured après un lot : une liste de photos, chacune avec son aperçu, son ancienne et sa nouvelle taille, et le pourcentage gagné. Le pied de fenêtre indique 19 images et 32 Mo économisés.",
  },
} as const;

export const moves = {
  title: "Trois gestes",
  lead: "La plupart des lots se règlent en trois gestes et quelques secondes.",
  steps: [
    {
      title: "Choisissez un préréglage",
      text: "JPEG équilibré, Web, Petit, Captures d’écran PNG ou l’un des vôtres. Passez de l’un à l’autre avec ⌘1, ⌘2, etc.",
      shot: {
        name: "02-preset-web",
        alt: "La barre des préréglages avec Web sélectionné, au-dessus d’une zone de dépôt vide.",
      },
    },
    {
      title: "Déposez les images",
      text: "Déposez des fichiers ou des dossiers entiers sur la fenêtre. L’app ignore les fichiers masqués et tout ce qui n’est pas une image.",
      shot: {
        name: "04-processing",
        alt: "Un lot en cours : 11 images sur 19 sont terminées, et chaque ligne finie affiche le gain obtenu.",
      },
    },
    {
      title: "Vérifiez le résultat",
      text: "Chaque ligne montre un aperçu, la nouvelle taille et le pourcentage gagné. Votre préréglage reste sélectionné : la prochaine fois, deux gestes suffiront.",
      shot: {
        name: "05-finished",
        alt: "Le lot terminé : chaque ligne montre un aperçu, la nouvelle taille et le pourcentage gagné.",
      },
    },
  ],
} as const;

export const formats = {
  titleLines: ["Entrée : presque tout", "Sortie : JPEG ou PNG"],
  lead: "Déposez l’un des sept formats courants et récupérez du JPEG ou du PNG, que n’importe quel navigateur, app ou CMS sait ouvrir. Les fichiers JPEG et PNG peuvent aussi garder leur format.",
  inputLabel: "Vous déposez",
  outputLabel: "Vous obtenez",
  inputs: [
    { name: "JPEG", keepsFormat: true },
    { name: "PNG", keepsFormat: true },
    { name: "HEIC", keepsFormat: false },
    { name: "WebP", keepsFormat: false },
    { name: "TIFF", keepsFormat: false },
    { name: "AVIF", keepsFormat: false },
    { name: "JPEG XL", keepsFormat: false },
  ],
  actions: ["compresser", "convertir", "redimensionner"],
  outputs: [
    {
      name: "JPEG",
      codec: "jpegli",
      text: "Pour les photos. Encodage progressif à la qualité de votre préréglage. Le mode Sans perte réécrit un JPEG sans toucher à ses pixels.",
      stat: "−11 %",
      statText: "plus léger qu’avec Apple ImageIO, à qualité visuelle égale",
    },
    {
      name: "PNG",
      codec: "quantizr · oxipng",
      text: "Pour les captures d’écran et les graphismes. Le mode avec perte choisit une palette plus réduite sans descendre sous votre seuil de qualité. Sans perte, chaque pixel est conservé.",
      stat: "28 %",
      statText: "de moins sur les captures d’écran en Sans perte, pixels identiques",
    },
  ],
  unsupported: "Non pris en charge : GIF, RAW, images animées, TIFF multipage.",
  measured: { text: "Notre méthode de mesure →", href: "/benchmarks" },
} as const;

export const bands = [
  {
    id: "presets",
    title: "Comme la dernière fois",
    text: "Un préréglage regroupe le format de sortie, la qualité, le mode Sans perte, une règle de redimensionnement et le choix de garder ou non les métadonnées. Créez-en jusqu’à 20, réordonnez-les par glisser-déposer et annulez n’importe quelle modification avec ⌘Z.",
    bullets: [
      "Redimensionnez selon la largeur, la hauteur ou le grand côté. Une image n’est jamais agrandie.",
      "Le mode Sans perte conserve chaque pixel d’un PNG et chaque coefficient d’un JPEG.",
      "Gardez ou supprimez les données EXIF, GPS, IPTC et XMP.",
    ],
    shot: {
      name: "03-preset-popover",
      alt: "L’éditeur du préréglage Captures d’écran PNG : format de sortie, curseur de qualité, interrupteur Sans perte, règle de redimensionnement et case Conserver les métadonnées.",
    },
  },
  {
    id: "destination",
    title: "Remplacer, jeter ou garder les deux",
    text: "Écrasez les originaux, envoyez-les à la corbeille, ou n’y touchez pas et enregistrez des copies dans un dossier d’exportation. Les dossiers déposés y gardent leur arborescence.",
    bullets: [
      "Chaque fichier est d’abord écrit dans une copie temporaire, qui ne remplace l’original qu’une fois l’enregistrement réussi. Si l’enregistrement échoue, l’original reste intact.",
      "Les dates, les tags du Finder et les autorisations sont conservés.",
      "Si un nom est déjà pris, le nouveau fichier reçoit un numéro, comme photo-2.jpg. L’app n’écrase jamais un fichier sans rapport.",
    ],
    shot: {
      name: "09-replace-originals",
      alt: "Remplacer les originaux est sélectionné, avec l’option Placer l’original dans la corbeille activée.",
    },
  },
  {
    id: "results",
    title: "Voyez ce que vous avez gagné",
    text: "La liste des fichiers affiche un aperçu de chaque image optimisée, sa nouvelle taille et le pourcentage gagné. Ouvrez-la dans Quick Look, dans une app ou affichez-la dans le Finder.",
    bullets: [
      "Si un fichier de sortie a été déplacé ou supprimé, sa ligne vous le signale.",
      "Filtrez les fichiers en échec ou ignorés, et lisez pourquoi, en termes simples.",
      "Recevez une notification, ou faites rebondir l’icône du Dock, quand un long lot se termine en arrière-plan.",
    ],
    shot: {
      name: "07-missing-output",
      alt: "Les résultats d’un dossier de photos de voyage : chaque ligne montre un aperçu, la taille avant et après, et le pourcentage gagné.",
    },
    extraShot: {
      name: "08-filter-failed",
      alt: "La liste filtrée sur les fichiers en échec : damaged.jpg, avec la raison de l’échec.",
    },
  },
] as const;

export const privacy = {
  title: "Vos photos restent chez vous",
  text: "Tout se passe sur votre Mac. Underpressured n’envoie aucune image en ligne, ne collecte aucune donnée personnelle et ne demande pas de compte. Le code source est sur GitHub : inutile de nous croire sur parole.",
  links: [
    { text: "Politique de confidentialité →", href: "/privacy" },
    { text: "Code source →", href: links.source },
  ],
} as const;

export const whatsNew = {
  id: "whats-new",
  title: `Nouveautés de la version ${siteConfig.currentVersion}`,
  items: [
    "Un aperçu de chaque image optimisée dans la liste des fichiers",
    "Un rebond facultatif de l’icône du Dock à la fin d’un lot",
    "Des notifications même quand l’app est au premier plan, si vous le souhaitez",
    "Annuler interrompt tout de suite l’analyse d’un dossier",
    "Les gros PNG avec perte restent dans les limites de mémoire",
  ],
  link: { text: "Historique complet des versions →", href: links.changelog },
} as const;

export const faq = {
  title: "Questions fréquentes",
  items: [
    {
      question: "Mes photos vont-elles perdre en qualité ?",
      answer:
        "Avec les réglages de départ, vous ne devriez voir aucune différence à 100 %. Le mode Sans perte ne modifie aucun pixel.",
    },
    {
      question: "L’app envoie-t-elle mes images en ligne ?",
      answer: "Non. Tout se passe sur votre Mac, et l’app ne demande pas de compte.",
    },
    {
      question: "App Store ou GitHub ?",
      answer:
        "C’est la même app. La version App Store tourne dans le bac à sable (sandbox) et se met à jour via l’App Store. La version GitHub se met à jour toute seule.",
    },
    {
      question: "Quel Mac faut-il ?",
      answer: `Un Mac avec ${siteConfig.processorRequirements} et macOS 27 ou version ultérieure.`,
    },
    {
      question: "En quoi est-ce différent d’ImageOptim ou de Clop ?",
      answer:
        "La [page de comparaison](/compare) passe en revue le prix, les formats et la confidentialité, et dit quand une autre app est le meilleur choix.",
    },
    {
      question: "C’est vraiment gratuit ?",
      answer: "Oui. Gratuit et open source, sans publicité ni achat intégré.",
    },
  ],
} as const;

export const outro = {
  before: "Voilà. Simple, ",
  word: "putain",
  wordHint: "mot flouté, cliquez pour l’afficher ou le masquer",
  after: ". Ça marche, point.",
} as const;
