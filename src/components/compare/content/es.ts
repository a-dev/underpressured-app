import { siteConfig } from "../../../shared/config/site";
import type { Table } from "../../../shared/types/table";
import type { Faq, Tool } from "./types";

export const lastChecked = { iso: "2026-11-19", label: "19 de noviembre de 2026" } as const;

export const title = "¿Qué compresor de imágenes para Mac deberías usar?";

export const meta = {
  title: "Alternativas a ImageOptim para Mac, comparadas",
  description:
    "ImageOptim, Clop, Zipic, iMazing Converter, Squoosh y más, comparados por precio, formatos, privacidad y forma de trabajo. Incluye cuándo no usar Underpressured.",
  socialTitle: title,
  socialDescription:
    "Underpressured y otras diez herramientas de imagen para Mac, cara a cara: precio, formatos, privacidad y cuándo elegir otra.",
} as const;

export const page = {
  breadcrumb: "Comparativa",
  navLabel: "Temas de la comparativa",
  overview: { id: "overview", title: "Resumen" },
  features: { id: "features", title: "Lista de funciones" },
  choice: { id: "choice", title: "Tu elección" },
  fit: { id: "fit", title: "Para quién es Underpressured" },
  limits: { id: "limits", title: "Cuándo te conviene más otra app" },
  faq: { id: "questions", title: "Preguntas" },
  try: { id: "try", title: "Pruébala con tu propia carpeta" },
} as const;

export const intro = [
  "Esta página compara diez herramientas que reducen el tamaño de las imágenes en un Mac, como ImageOptim, Clop, Zipic y Squoosh. Cada entrada indica qué hace bien la app, qué hay que tener en cuenta y cuánto cuesta. Underpressured es la app que desarrollo yo, y la página también dice cuándo te conviene más otra.",
] as const;

export const note = {
  disclosure:
    "Yo desarrollo Underpressured. Nadie ha pagado por aparecer ni por quedar fuera. Cada dato sobre las demás apps procede de su sitio web, enlazado al final de su descripción, y de mi propia experiencia.",
  checkedLabel: "Última revisión:",
  checkedFollowUp:
    "Los precios cambian, así que consulta cada sitio antes de comprar. Si ves un error, [avísame](/support) y lo corregiré.",
} as const;

export const appLabels = {
  goodAt: "Lo que hace bien",
  keepInMind: "Ten en cuenta",
} as const;

export const underpressuredLink = {
  text: "Pruebas: configuración, cifras y límites",
  href: "/benchmarks",
} as const;

export const table: Table = {
  caption: "Compresores de imágenes para Mac de un vistazo",
  columns: [
    "App",
    "Precio",
    "Código abierto",
    "Funciona en",
    "Lotes",
    "Guarda",
    "Redimensiona",
    "Automatización",
  ],
  rows: [
    [
      "Underpressured",
      "Gratis",
      "Sí, MIT",
      "Mac, Apple Silicon, macOS 27+",
      "Sí",
      "JPEG, PNG",
      "Sí",
      "Ninguna",
    ],
    [
      "ImageOptim",
      "Gratis",
      "Sí, GPL",
      "Mac, macOS 11+",
      "Sí",
      "El mismo formato de entrada",
      "No",
      "CLI, Servicios de Finder",
    ],
    [
      "iMazing Converter",
      "Gratis",
      "No",
      "Mac, Windows",
      "Sí",
      "JPEG, PNG desde HEIC",
      "Sí",
      "Ninguna",
    ],
    [
      "Clop",
      "Versión gratuita, Pro 15 € pago único",
      "No",
      "Mac, macOS 14+",
      "Sí",
      "Muchos, incl. WebP, AVIF, JXL",
      "Sí",
      "Portapapeles, carpetas vigiladas",
    ],
    [
      "Zipic",
      "25 al día gratis, 29,99 $ pago único",
      "No",
      "Mac, macOS 13+; Windows en beta",
      "Sí",
      "Muchos, incl. WebP, AVIF, JXL",
      "Sí",
      "Carpetas vigiladas, Atajos, CLI",
    ],
    [
      "Compresto",
      "Desde 49 $ pago único",
      "No",
      "Mac, macOS 13+",
      "Sí",
      "Imágenes, vídeo, PDF",
      "No indicado",
      "Carpetas vigiladas",
    ],
    [
      "JPEGmini",
      "50 al día gratis, Pro 59 $ pago único",
      "No",
      "Mac, Windows",
      "Sí",
      "JPEG, HEIC",
      "Pro",
      "Carpetas vigiladas, plugins",
    ],
    [
      "TinyPNG",
      "20 imágenes gratis, luego suscripción",
      "No",
      "Web, sube los archivos",
      "20 a la vez",
      "Muchos, incl. WebP, AVIF, JXL",
      "Solo API",
      "API, plugins",
    ],
    [
      "Squoosh",
      "Gratis",
      "Sí, Apache 2.0",
      "Cualquier navegador, en local",
      "No",
      "Muchos, incl. WebP, AVIF",
      "Sí",
      "Ninguna",
    ],
    [
      "XnConvert",
      "Gratis para uso personal, 15 € empresas",
      "No",
      "Mac, Windows, Linux",
      "Sí",
      "Unos 70 formatos",
      "Sí",
      "Carpetas vigiladas",
    ],
    [
      "Convertir imagen de Finder",
      "Gratis, integrado",
      "No",
      "Mac, macOS 12+",
      "Sí",
      "JPEG, PNG, HEIF",
      "Pequeño, mediano, grande",
      "Atajos, Automator",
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
      "ImageOptim es probablemente el optimizador de imágenes más conocido para Mac. Es gratuito y de código abierto (GPL) y lleva años en circulación. Arrastras imágenes y las recomprime sobre los originales con varias herramientas muy probadas: MozJPEG, pngquant, Zopfli, Pngcrush, SVGO y otras. Por defecto trabaja sin pérdida, y la compresión con pérdida es una opción.",
    good: [
      "Optimización sin pérdida de JPEG, PNG, GIF y SVG.",
      "Tiene muchos ajustes para PNG. Según mi experiencia, si estás dispuesto a dedicar tiempo a experimentar con ellos, puedes reducir los PNG casi al mínimo posible.",
      "Gratuito y sin límites.",
      "Una herramienta de línea de comandos, un menú de Servicios de Finder e integración con Sketch.",
      "Funciona en macOS 11 y posteriores, incluidos los Mac con Intel.",
    ],
    mind: [
      "Mantiene cada archivo en su formato actual, así que no redimensiona ni convierte.",
      "Sobrescribe los originales y no tiene preajustes guardados.",
    ],
  },
  {
    id: "imazing-converter",
    name: "iMazing Converter",
    url: "https://imazing.com/converter",
    icon: "/images/compare/imazing-converter.png",
    summary:
      "Un conversor gratuito de los creadores de iMazing. Convierte fotos del iPhone en HEIC y vídeos en HEVC a formatos que otras apps y personas pueden abrir.",
    good: [
      "HEIC a JPEG o PNG, y vídeo HEVC a MP4 H.264.",
      "Ajustes de calidad y resolución, opción de conservar o eliminar EXIF y perfiles de color de gama amplia.",
      "Disponible para Mac y Windows.",
    ],
    mind: ["Convierte los formatos de Apple, pero no comprime un JPEG o PNG que ya tengas."],
  },
  {
    id: "clop",
    name: "Clop",
    url: "https://lowtechguys.com/clop/",
    icon: "/images/compare/clop.png",
    summary:
      "Una utilidad para Mac que comprime archivos mientras los copias y arrastras. Copias una imagen y Clop la comprime en el propio portapapeles, así que pegas un archivo más pequeño. Arrastra archivos a su zona para soltar archivos, que puedes abrir junto al cursor, para comprimirlos o convertirlos. También trabaja con vídeo y PDF, y todo se ejecuta en local.",
    good: [
      "La compresión en el portapapeles y la zona de arrastrar y soltar, ambas muy bien pensadas.",
      "Carpetas vigiladas que configuras una vez y funcionan solas.",
      "Compresión de vídeo y PDF, y salida en WebP, AVIF y JPEG XL.",
      "Flujos y zonas de preajustes para tareas repetidas, además de atajos de teclado para redimensionar.",
      "Tiene una versión gratuita, y Pro cuesta 15 € en un único pago.",
    ],
    mind: [
      "La versión gratuita admite hasta 5 archivos arrastrados a la vez. Según su tabla de precios, el modo por lotes es solo para Pro, igual que la optimización automática del portapapeles.",
      "La app es de código cerrado, aunque los codificadores que usa son de código abierto.",
      "Me gustan varias de sus ideas. Para mí, eso sí, los paneles y las opciones piden más atención de la que quiero dedicar a una tarea rápida. Es cuestión de gustos, así que prueba la versión gratuita y decide tú.",
    ],
  },
  {
    id: "zipic",
    name: "Zipic",
    url: "https://zipic.app/",
    icon: "/images/compare/zipic.png",
    summary:
      "Un compresor para Mac muy pulido, con una larga lista de funciones y muchas formas de automatizarlo.",
    good: [
      "Muchos formatos: JPEG, PNG, WebP, HEIC, AVIF, JPEG XL, TIFF, GIF, SVG, PDF y más.",
      "Carpetas vigiladas, Atajos de Apple, una extensión para Raycast, una CLI e integración con Finder.",
      "Funciona sin conexión en macOS 13+, en Intel y Apple Silicon. Hay una versión para Windows en beta.",
    ],
    mind: [
      "La versión gratuita permite 25 compresiones al día con los formatos básicos, y el uso ilimitado cuesta 29,99 $ en un único pago para 2 dispositivos.",
    ],
  },
  {
    id: "compresto",
    name: "Compresto",
    url: "https://compresto.app/",
    icon: "/images/compare/compresto.png",
    summary:
      "Una app de pago para Mac que comprime vídeo, imágenes, GIF y PDF en un solo lugar. También está en Setapp.",
    good: [
      "Una sola app para muchos tipos de archivo, útil si comprimes vídeo tan a menudo como imágenes.",
      "Carpetas vigiladas y procesamiento local con aceleración de Apple Silicon, en macOS 13+.",
    ],
    mind: [
      "Las licencias de pago único empiezan en 49 $ para un Mac, y también hay suscripción.",
      "Si solo trabajas con imágenes, pagarías por funciones de vídeo que no vas a usar.",
    ],
  },
  {
    id: "jpegmini",
    name: "JPEGmini",
    url: "https://www.jpegmini.com/",
    icon: "/images/compare/jpegmini.png",
    summary: "Un optimizador de fotos comercial veterano, popular entre fotógrafos.",
    good: [
      "Optimización de JPEG y HEIC que intenta que las fotos se vean igual.",
      "Plugins para Lightroom, Photoshop y Capture One en los planes superiores.",
      "Automatizaciones con carpetas vigiladas.",
    ],
    mind: [
      "Pro cuesta 59 $ en un único pago, y los plugins y las automatizaciones cuestan más. La versión gratuita permite 50 imágenes al día tras un periodo de prueba.",
      "Solo trabaja con fotos, así que no admite PNG.",
    ],
  },
  {
    id: "tinypng",
    name: "TinyPNG",
    url: "https://tinypng.com/",
    icon: "/images/compare/tinypng.png",
    summary:
      "Probablemente el compresor en línea más conocido. También tiene una API y plugins para WordPress y Figma.",
    good: [
      "No hay nada que instalar, así que funciona en cualquier ordenador.",
      "Buena compresión PNG con pérdida, y salida en AVIF, WebP, JPEG XL, PNG, JPEG y SVG.",
      "La API sirve para sitios que procesan subidas automáticamente.",
    ],
    mind: [
      "Tus imágenes se suben a los servidores de TinyPNG, y el sitio indica que las conserva hasta 48 horas.",
      "La herramienta web gratuita admite 20 imágenes a la vez, de hasta 5 MB cada una, y para más necesitas una suscripción.",
    ],
  },
  {
    id: "squoosh",
    name: "Squoosh",
    url: "https://squoosh.app/",
    icon: "/images/compare/squoosh.png",
    summary:
      "Una app web gratuita y de código abierto (Apache 2.0) de Google Chrome Labs. Se ejecuta en tu navegador y no envía tu imagen a ningún servidor, aunque el sitio usa Google Analytics para datos básicos de visitas.",
    good: [
      "Ajustar una sola imagen a ojo, con un control deslizante que muestra el original y el resultado uno junto al otro.",
      "Formatos modernos como AVIF y WebP, en cualquier sistema operativo.",
    ],
    mind: ["Trabaja con una imagen cada vez, porque la app web no tiene modo por lotes."],
  },
  {
    id: "xnconvert",
    name: "XnConvert",
    url: "https://www.xnview.com/en/xnconvert/",
    icon: "/images/compare/xnconvert.png",
    summary: "Un conversor por lotes para Windows, macOS y Linux de los creadores de XnView.",
    good: [
      "Lee más de 500 formatos y guarda unos 70.",
      "Más de 80 acciones por lotes: redimensionar, recortar, girar, color, marcas de agua, metadatos, carpetas vigiladas.",
      "Funciona en Windows, macOS y Linux.",
    ],
    mind: [
      "Es gratuito para uso privado y educativo, y las empresas necesitan una licencia (15 € por puesto).",
      "La interfaz es densa y no parece una app de Mac, y la compresión es solo una acción entre muchas.",
    ],
  },
  {
    id: "finder",
    name: "Finder y Vista Previa",
    url: "https://www.macrumors.com/how-to/convert-images-macos-finder/",
    icon: "/images/compare/finder.png",
    summary:
      "Puede que no necesites ninguna otra app. Desde macOS 12 Monterey, Finder tiene una acción rápida Convertir imagen. Selecciona imágenes, haz clic con el botón derecho y elige Acciones rápidas y después Convertir imagen. Escoge JPEG, PNG o HEIF, el tamaño (pequeño, mediano, grande o tamaño real) y si quieres conservar los metadatos. Vista Previa puede exportar una sola imagen con un control de calidad.",
    good: [
      "Gratis y ya instalado en macOS 12 y posteriores.",
      "Suficiente para unos pocos archivos de vez en cuando, y Vista Previa permite exportar imágenes sueltas desde hace mucho más tiempo.",
    ],
    mind: [
      "Pocos controles: Convertir imagen no permite un tamaño exacto en píxeles ni un ajuste de calidad.",
      "No guarda nada entre usos, y los codificadores estándar de Apple no están pensados para conseguir los archivos más pequeños.",
    ],
  },
];

export const underpressured = {
  id: "underpressured",
  name: "Underpressured",
  icon: "/icon-192.png",
  summary:
    "Una app para Mac gratuita y de código abierto (MIT) que reduce el tamaño de un lote de imágenes. Eliges un preajuste, decides dónde van los resultados y arrastras archivos o carpetas.",
  good: [
    "La interfaz es sencilla, con una ventana y pocas opciones, así que no hay nada que aprender antes del primer lote.",
    "Los preajustes reúnen formato, calidad, límite de tamaño y metadatos. Incluye cuatro, puedes guardar hasta 20 y cambiar entre ellos con ⌘1 a ⌘9.",
    "Tú decides qué pasa con los originales: reemplazarlos, moverlos a la Papelera o dejarlos como están y exportar copias a otra carpeta con las mismas subcarpetas. Los nombres repetidos reciben un sufijo, así que nada se sobrescribe por sorpresa.",
    "Cada resultado se guarda primero en un archivo temporal, y los archivos guardados conservan sus fechas, etiquetas de Finder y permisos originales.",
    "Usa jpegli para JPEG, quantizr para PNG con pérdida, oxipng para PNG sin pérdida y Lanczos en luz lineal para redimensionar.",
    "Lee HEIC, WebP, AVIF, TIFF y JPEG XL y guarda en JPEG o PNG, así que también convierte fotos del iPhone.",
    "Si un resultado fuera más grande que el original, se queda el original, y los archivos que ya optimizó se omiten la próxima vez.",
    "No hay límites, cuentas ni analíticas, y todo se ejecuta en tu Mac.",
  ],
  mind: [
    "Necesita un Mac con Apple Silicon y macOS 27 o posterior. La mayoría de las apps anteriores funcionan en sistemas más antiguos y en Mac con Intel.",
    "Por ahora solo guarda en JPEG y PNG.",
    "No trabaja con GIF, SVG, RAW, imágenes animadas, vídeo ni PDF.",
    "No tiene carpetas vigiladas, automatización del portapapeles, herramienta de línea de comandos ni acciones de Atajos.",
    "Es una app joven. Si necesitas algo más, envía tus comentarios desde la página de Soporte e intentaré añadirlo.",
  ],
} as const;

export const fit =
  "Creé Underpressured para reducir una carpeta de imágenes con las mínimas decisiones posibles. Es para quienes procesan fotos o capturas de pantalla una y otra vez y quieren el mismo resultado siempre. Guarda tus ajustes como preajuste una vez y luego arrastra una carpeta. Redimensiona, convierte y comprime de una pasada, conserva la estructura de carpetas al exportar copias y nunca agranda un archivo. Es gratuita y de código abierto, y no sube nada.";

export const limits: readonly string[] = [
  "**Tu Mac tiene un chip Intel o usa macOS 26 o anterior.** Underpressured no funcionará, pero ImageOptim, Clop, Zipic y XnConvert sí.",
  "**Necesitas salida en WebP, AVIF o HEIC.** Underpressured solo guarda en JPEG y PNG por ahora. Echa un vistazo a Clop, Zipic, Squoosh o TinyPNG.",
  "**Quieres comprimir imágenes mientras las copias o arrastras.** Clop está pensado para eso.",
  "**Trabajas con vídeo, GIF, SVG o PDF.** Clop, Compresto y Zipic los cubren. ImageOptim trabaja con GIF y SVG.",
  "**Editas fotos en Lightroom o Photoshop y quieres optimizarlas al exportar.** JPEGmini tiene plugins para ambos.",
  "**Solo necesitas convertir unas pocas fotos del iPhone.** La acción Convertir imagen de Finder ya está en tu Mac.",
];

export const faq: readonly Faq[] = [
  {
    question: "¿Cuál es una buena alternativa gratuita a ImageOptim en Mac?",
    answer:
      "En un Mac con Apple Silicon y macOS 27, Underpressured es gratuita y de código abierto como ImageOptim, y añade redimensionamiento, conversión de formato y preajustes guardados. En un Mac más antiguo o con Intel, ImageOptim sigue siendo la mejor opción gratuita. Squoosh funciona en cualquier navegador si solo tienes una imagen.",
  },
  {
    question: "¿Underpressured sustituye a ImageOptim?",
    answer:
      "Para JPEG y PNG en un Mac reciente con Apple Silicon, sí. ImageOptim sigue trabajando con GIF y SVG y funciona en Mac más antiguos.",
  },
  {
    question: "¿Comprime Underpressured mejor que otras apps?",
    answer:
      "Depende de las imágenes y de los ajustes. Mis pruebas comparan los codificadores de Underpressured con el de Apple y con pngquant. Todavía no he hecho una prueba equivalente frente a otras apps, así que no lo afirmo. [Lee las pruebas](/benchmarks).",
  },
  {
    question: "¿Puedo comprimir imágenes en un Mac sin instalar nada?",
    answer:
      "Sí. La acción rápida Convertir imagen de Finder puede reducir y convertir imágenes, y Vista Previa exporta imágenes sueltas con un control de calidad. En el navegador, Squoosh trabaja en local y TinyPNG sube los archivos a sus servidores.",
  },
  {
    question: "¿Qué compresores de imágenes para Mac mantienen mis archivos en privado?",
    answer:
      "Underpressured, ImageOptim, Clop, Zipic, Compresto, XnConvert y Finder procesan las imágenes en tu Mac. Squoosh se ejecuta en el navegador sin subir nada. TinyPNG sube las imágenes a sus servidores.",
  },
  {
    question: "¿Por qué Underpressured es gratuita?",
    answer: "Es un proyecto de código abierto con licencia MIT. No hay planes de pago.",
  },
];

export const outro =
  "Si aún dudas, ejecuta dos apps sobre copias de la misma carpeta y compara los resultados. Underpressured muestra el cambio de tamaño de cada archivo.";

export const tryDownload = `Descarga Underpressured desde el [Mac App Store](${siteConfig.urls.appStore}) o desde las [versiones de GitHub](${siteConfig.urls.githubReleases}). Si no encaja con tu trabajo, espero que esta página te haya ayudado a encontrar la que sí necesitas.`;
