import { siteConfig } from "../../../shared/config/site";

export const links = {
  appStore: siteConfig.urls.appStore,
  githubRelease: siteConfig.urls.githubReleases,
  source: siteConfig.urls.githubRepo,
  changelog: siteConfig.urls.changelog,
} as const;

export const meta = {
  title: "Underpressured: compresión de imágenes por lotes para Mac",
  description:
    "Underpressured es una app gratuita y de código abierto para Mac. Comprime, convierte y redimensiona una carpeta entera de imágenes a la vez. Sin cuenta, sin subidas, sin suscripción.",
  socialTitle: "Underpressured: comprime, convierte y redimensiona imágenes en Mac",
  socialDescription:
    "Comprime, convierte y redimensiona una imagen o una carpeta de imágenes en tu Mac. Underpressured es gratuita y de código abierto.",
} as const;

export const hero = {
  titleLines: ["Comprímelas", "todas"],
  lead: "Underpressured reduce una carpeta entera de imágenes en tu Mac de una sola vez. Comprime, convierte a JPEG o PNG y redimensiona, y luego muestra cuánto ahorró cada archivo.",
  promise: "Sin cuenta, sin subidas, sin suscripción.",
  appStoreAlt: "Descargar en el Mac App Store",
  github: "Descargar desde GitHub",
  meta: [siteConfig.processorRequirements, "macOS 27 o posterior", "8 idiomas"],
  whatsNew: { text: `Novedades de la ${siteConfig.currentVersion} →`, href: "#whats-new" },
  stickers: { free: "Gratis", new: "NUEVO: vistas previas en la lista" },
  shot: {
    name: "05-finished",
    alt: "La ventana de Underpressured después de un lote: una lista de fotos, cada una con su vista previa, su tamaño anterior y nuevo y el porcentaje ahorrado. El pie indica 19 imágenes y 32 MB ahorrados.",
  },
} as const;

export const moves = {
  title: "Tres pasos",
  lead: "La mayoría de los lotes llevan tres pasos y unos segundos.",
  steps: [
    {
      title: "Elige un preajuste",
      text: "JPEG equilibrado, Web, Pequeño, Capturas de pantalla PNG o uno tuyo. Cambia entre ellos con ⌘1, ⌘2 y así sucesivamente.",
      shot: {
        name: "02-preset-web",
        alt: "La barra de preajustes con Web seleccionado, sobre una zona vacía para arrastrar archivos.",
      },
    },
    {
      title: "Arrastra imágenes",
      text: "Arrastra archivos o carpetas enteras a la ventana. La app omite los archivos ocultos y todo lo que no sea una imagen.",
      shot: {
        name: "04-processing",
        alt: "Un lote en curso: 11 de 19 imágenes están listas, y cada fila terminada muestra su ahorro.",
      },
    },
    {
      title: "Revisa el resultado",
      text: "Cada fila muestra una vista previa, el nuevo tamaño y el porcentaje ahorrado. Tu preajuste sigue seleccionado, así que la próxima vez serán dos pasos.",
      shot: {
        name: "05-finished",
        alt: "El lote terminado: cada fila muestra una vista previa, el nuevo tamaño y el porcentaje ahorrado.",
      },
    },
  ],
} as const;

export const formats = {
  titleLines: ["Entra: casi todo", "Sale: JPEG o PNG"],
  lead: "Arrastra cualquiera de siete formatos habituales y obtén JPEG o PNG, que cualquier navegador, app o CMS puede abrir. Los archivos JPEG y PNG también pueden conservar su formato.",
  inputLabel: "Arrastras",
  outputLabel: "Obtienes",
  inputs: [
    { name: "JPEG", keepsFormat: true },
    { name: "PNG", keepsFormat: true },
    { name: "HEIC", keepsFormat: false },
    { name: "WebP", keepsFormat: false },
    { name: "TIFF", keepsFormat: false },
    { name: "AVIF", keepsFormat: false },
    { name: "JPEG XL", keepsFormat: false },
  ],
  actions: ["comprime", "convierte", "redimensiona"],
  outputs: [
    {
      name: "JPEG",
      codec: "jpegli",
      text: "Para fotos. Codificación progresiva con la calidad de tu preajuste. El modo sin pérdida reescribe un JPEG sin tocar sus píxeles.",
      stat: "−11 %",
      statText: "más pequeño que Apple ImageIO con la misma calidad visual",
    },
    {
      name: "PNG",
      codec: "quantizr · oxipng",
      text: "Para capturas de pantalla y gráficos. El modo con pérdida elige una paleta más pequeña sin bajar de tu calidad mínima. El modo sin pérdida conserva cada píxel.",
      stat: "28 %",
      statText: "más pequeñas las capturas sin pérdida, con los píxeles intactos",
    },
  ],
  unsupported: "No compatibles: GIF, RAW, imágenes animadas y TIFF de varias páginas.",
  measured: { text: "Cómo lo medimos →", href: "/benchmarks" },
} as const;

export const bands = [
  {
    id: "presets",
    title: "Igual que la última vez",
    text: "Un preajuste guarda el formato de salida, la calidad, el modo sin pérdida, una regla de redimensionamiento y si se conservan los metadatos. Crea hasta 20, arrástralos para reordenarlos y deshaz cualquier cambio con ⌘Z.",
    bullets: [
      "Redimensiona por anchura, altura o lado largo. Las imágenes nunca se agrandan.",
      "El modo sin pérdida conserva cada píxel de un PNG y cada coeficiente de un JPEG.",
      "Conserva o elimina EXIF, GPS, IPTC y XMP.",
    ],
    shot: {
      name: "03-preset-popover",
      alt: "El editor del preajuste Capturas de pantalla PNG: formato de salida, control de calidad, interruptor Sin pérdida, regla de redimensionamiento y casilla Conservar metadatos.",
    },
  },
  {
    id: "destination",
    title: "Reemplazar, mover a la Papelera o conservar ambos",
    text: "Sobrescribe los originales, envíalos a la Papelera o déjalos como están y guarda copias en una carpeta de exportación. Las carpetas que arrastres conservan su estructura dentro de ella.",
    bullets: [
      "Cada archivo se guarda primero en una copia temporal y solo se sustituye cuando el guardado sale bien, así que un fallo deja el original intacto.",
      "Se conservan las fechas, las etiquetas de Finder y los permisos.",
      "Si un nombre ya existe, el archivo nuevo recibe un número, como foto-2.jpg. La app nunca sobrescribe un archivo ajeno.",
    ],
    shot: {
      name: "09-replace-originals",
      alt: "Reemplazar originales está seleccionado, con la opción Mover original a la Papelera activada.",
    },
  },
  {
    id: "results",
    title: "Mira lo que has conseguido",
    text: "La lista de archivos muestra una vista previa de cada imagen optimizada, su nuevo tamaño y el porcentaje ahorrado. Ábrela con Quick Look, ábrela en otra app o muéstrala en Finder.",
    bullets: [
      "Si un archivo de salida se movió o se eliminó, su fila te lo indica.",
      "Filtra los archivos fallidos u omitidos y lee el motivo, en palabras claras.",
      "Recibe una notificación o un rebote en el Dock cuando un lote largo termina en segundo plano.",
    ],
    shot: {
      name: "07-missing-output",
      alt: "Resultados de una carpeta de fotos de viaje: cada fila muestra una vista previa, el tamaño antes y después y el porcentaje ahorrado.",
    },
    extraShot: {
      name: "08-filter-failed",
      alt: "La lista filtrada por archivos fallidos: damaged.jpg, con el motivo del fallo.",
    },
  },
] as const;

export const privacy = {
  title: "Tus fotos se quedan en casa",
  text: "Todo se ejecuta en tu Mac. Underpressured no sube imágenes ni recopila datos personales, y no necesita cuenta. El código fuente está en GitHub, así que no tienes que fiarte solo de nuestra palabra.",
  links: [
    { text: "Política de privacidad →", href: "/privacy" },
    { text: "Código fuente →", href: links.source },
  ],
} as const;

export const whatsNew = {
  id: "whats-new",
  title: `Novedades de la ${siteConfig.currentVersion}`,
  items: [
    "Vistas previas de cada imagen optimizada en la lista de archivos",
    "Un rebote opcional del icono del Dock cuando termina un lote",
    "Notificaciones incluso con la app en primer plano, si las quieres",
    "Cancelar detiene al instante el análisis de una carpeta",
    "Los PNG grandes con pérdida se mantienen dentro del límite de memoria",
  ],
  link: { text: "Historial de cambios completo →", href: links.changelog },
} as const;

export const faq = {
  title: "Preguntas frecuentes",
  items: [
    {
      question: "¿Se verán peor mis fotos?",
      answer:
        "Con los ajustes iniciales no deberías notar diferencia a zoom 1:1. El modo sin pérdida no cambia ni un píxel.",
    },
    {
      question: "¿Sube mis imágenes a algún sitio?",
      answer: "No. Todo ocurre en tu Mac, y la app no necesita cuenta.",
    },
    {
      question: "¿App Store o GitHub?",
      answer:
        "Es la misma app. La versión del App Store se ejecuta en el entorno aislado (sandbox) y se actualiza a través del App Store. La versión de GitHub se actualiza sola.",
    },
    {
      question: "¿Qué Mac necesito?",
      answer: `Un Mac con ${siteConfig.processorRequirements} y macOS 27 o posterior.`,
    },
    {
      question: "¿En qué se diferencia de ImageOptim o Clop?",
      answer:
        "La [página de comparativa](/compare) repasa el precio, los formatos, la privacidad y cuándo te conviene más otra app.",
    },
    {
      question: "¿De verdad es gratis?",
      answer: "Sí. Gratuita y de código abierto, sin anuncios ni compras dentro de la app.",
    },
  ],
} as const;

export const outro = {
  before: "Y ya está. Fácil de ",
  word: "cojones",
  wordHint: "palabra difuminada, haz clic para mostrarla u ocultarla",
  after: ". Funciona sin más.",
} as const;
