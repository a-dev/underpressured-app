import type { Table } from "../../../shared/types/table";
import type { Section } from "./types";

export const meta = {
  title: "Pruebas de compresión de imágenes de Underpressured",
  description:
    "Tamaños de archivo, puntuaciones de calidad y tiempos de Underpressured al comprimir y redimensionar imágenes, con el método de prueba y sus límites.",
  socialTitle: "Cómo rinde el procesamiento de imágenes de Underpressured",
  socialDescription:
    "Compara resultados de compresión JPEG y PNG, redimensionamiento en luz lineal y procesamiento por lotes. Lee cómo funcionan las pruebas y a qué casos se aplican sus resultados.",
} as const;

export const page = {
  title: "Pruebas",
  navLabel: "Temas de las pruebas",
  overview: { id: "overview", title: "Resumen" },
  setup: { id: "setup", title: "Configuración de las pruebas" },
  method: { id: "method", title: "Método y límites" },
  resultLabel: "Resultado",
  unpublished:
    "Los scripts de las pruebas, las imágenes de origen y los resultados completos aún no son públicos.",
  related:
    "La [comparativa con otros compresores de imágenes para Mac](/compare) repasa precio, formatos y privacidad.",
} as const;

export const intro =
  "Estas pruebas comparan los métodos de procesamiento de imágenes de Underpressured. Miden el tamaño de archivo, la calidad y el tiempo de procesamiento en un solo equipo y con un único conjunto de 40 imágenes, así que tus resultados pueden variar. [SSIMULACRA2] y [Butteraugli] puntúan cada resultado frente a su archivo de origen.";

export const stats = [
  { value: "−11 %", label: "más pequeños los archivos JPEG que con [ImageIO] a la misma calidad" },
  {
    value: "4,45 s",
    label: "tarda Underpressured en redimensionar y codificar 100 fotos de 12 MP",
  },
  { value: "28 %", label: "más pequeñas las capturas de pantalla, sin cambiar ni un píxel" },
  {
    value: "+10",
    label: "puntos de SSIMULACRA2 al redimensionar en luz lineal en lugar de en espacio gamma",
  },
] as const;

export const setup = [
  {
    term: "Equipo",
    text: "Apple M2 (4 núcleos de rendimiento + 4 de eficiencia), 16 GB, macOS 27.",
  },
  {
    term: "Imágenes",
    text: "40 archivos con licencias abiertas de Wikimedia Commons. El conjunto incluye 20 fotos de 12 a 50 MP, 10 capturas de interfaces, 5 PNG con transparencia y 5 casos límite, como una imagen en escala de grises de 16 bits.",
  },
  {
    term: "SSIMULACRA2",
    text: "Mide cuánto se parece el resultado al original. Más alto es mejor, y 100 significa idéntico. A partir de 90 no se aprecia diferencia con zoom 1:1.",
  },
  {
    term: "Butteraugli",
    text: "Mide cuánto se diferencia el resultado del original. Más bajo es mejor.",
  },
] as const;

export const sections: readonly Section[] = [
  {
    id: "jpeg",
    label: "JPEG",
    title: "jpegli frente a Apple ImageIO",
    lead: "Para cada foto, cada codificador busca la Calidad más baja que todavía alcanza la puntuación SSIMULACRA2 objetivo. Después se comparan los tamaños de archivo.",
    verdict:
      "A la misma calidad, los archivos de [jpegli] son entre un 11 y un 14 % más pequeños. Con puntuación 90 ocupan menos de la mitad.",
    chart: {
      title: "Tamaño de jpegli respecto a ImageIO, misma puntuación",
      note: "Mediana por archivo. ImageIO es el 100 %.",
      max: 100,
      bars: [
        { label: "Puntuación 70", value: 86.2, display: "86 %", pick: true },
        { label: "Puntuación 80", value: 89.0, display: "89 %", pick: true },
        { label: "Puntuación 90", value: 44.7, display: "45 %", pick: true },
      ],
    },
    table: {
      caption:
        "Mediana por archivo en 20 fotos. El tamaño es el de jpegli dividido entre el de ImageIO. Los pares muestran jpegli / ImageIO.",
      columns: ["Objetivo", "Archivos", "Tamaño", "Calidad", "Butteraugli"],
      rows: [
        ["70", "20", "0,862", "57,5 / 41", "3,17 / 3,85"],
        ["80", "20", "0,890", "84,5 / 59", "2,08 / 2,44"],
        ["90", "9 alcanzados por ambos", "0,447", "98 / 100", "—"],
      ],
    },
    notes: [
      "Con puntuación 90, ImageIO no alcanzó el objetivo en 11 de 20 fotos, ni siquiera con Calidad 100. jpegli no lo alcanzó en 7.",
      "A la misma puntuación SSIMULACRA2, jpegli también obtiene la menor distancia Butteraugli. Así que los archivos más pequeños no se deben a una sola métrica.",
      "Las dos escalas de Calidad son distintas. Con SSIMULACRA2 80, la Calidad 85 de jpegli da más o menos el mismo resultado que la Calidad 59 de ImageIO.",
    ],
  },
  {
    id: "png-lossy",
    label: "PNG, con pérdida",
    title: "quantizr frente a pngquant",
    lead: "Ambos cuantizadores se ejecutaron sobre 10 capturas de pantalla y 5 PNG con transparencia. Cada ejecución usó una paleta de 16, 32, 64, 128 o 256 colores y un nivel de tramado de 0, 0,5 o 1. Después, [oxipng] optimizó cada resultado. Para cada archivo, se tomó la salida más pequeña que alcanzó el objetivo.",
    verdict:
      "Cuando ambos alcanzan el objetivo, los archivos de [quantizr] son entre un 11 y un 13 % más pequeños con puntuaciones 80 y 85. Además, quantizr tiene una licencia permisiva.",
    chart: {
      title: "Tamaño de quantizr respecto a [pngquant]",
      note: "Mediana de los archivos en los que ambos cuantizadores alcanzaron el objetivo. pngquant es el 100 %.",
      max: 110,
      bars: [
        { label: "Puntuación 80", value: 87.3, display: "87 % · 11 archivos", pick: true },
        { label: "Puntuación 85", value: 88.8, display: "89 % · 6 archivos", pick: true },
        { label: "Puntuación 90", value: 102.0, display: "102 % · 2 archivos", pick: true },
      ],
    },
    table: {
      caption: "Mediana de SSIMULACRA2 de quantizr según el tamaño de paleta y el tramado",
      columns: ["Colores", "Tramado 0", "Tramado 0,5", "Tramado 1"],
      rows: [
        ["16", "22", "26", "32"],
        ["32", "47", "51", "57"],
        ["64", "63", "70", "74"],
        ["128", "76", "79", "80"],
        ["256", "83", "85", "85"],
      ],
    },
    notes: [
      "Un tamaño de paleta fijo no funciona. Con 64 colores, la puntuación va de 33 a más de 80 según la imagen.",
      "La app prueba paletas de menor a mayor. Se queda con la primera que alcanza la puntuación que obtiene jpegli con la misma Calidad. Si ninguna paleta llega a esa puntuación, o el archivo no es más pequeño, la imagen conserva el color completo.",
      "Con la Calidad predeterminada del preajuste Web, 4 de 10 capturas conservan el color completo. El texto y los degradados de las interfaces necesitan más de 256 colores.",
      "pngquant tiene licencia GPL-3. Solo se usó para comparar y no forma parte de la app.",
    ],
  },
  {
    id: "png-lossless",
    label: "PNG, sin pérdida",
    title: "Niveles de compresión de oxipng",
    lead: "oxipng vuelve a comprimir un PNG sin cambiar sus píxeles. Los niveles más altos prueban más estrategias de compresión. Una comprobación píxel a píxel confirmó que todos los resultados eran idénticos a su original.",
    verdict:
      "El nivel 2 ahorra un 28,4 % en 17,6 s. El nivel max ahorra un 29,9 %, pero tarda 209,5 s.",
    chart: {
      title: "Tiempo para optimizar 10 capturas en un núcleo",
      note: "Segundos totales para 9,5 MB de capturas de pantalla.",
      max: 210,
      bars: [
        { label: "-o 2", value: 17.6, display: "17,6 s · 28,4 % ahorrado", pick: true },
        { label: "-o 4", value: 32.8, display: "32,8 s · 29,7 % ahorrado" },
        { label: "-o max", value: 209.5, display: "209,5 s · 29,9 % ahorrado" },
      ],
    },
    table: {
      caption: "Capturas de pantalla, 10 archivos, 9,5 MB",
      columns: [
        "Nivel",
        "Mediana de ahorro",
        "Ahorro total",
        "Mediana (ms), todos los núcleos",
        "Mediana (ms), un núcleo",
      ],
      rows: [
        ["-o 2 (predeterminado)", "33,8 %", "28,4 %", "1269", "1544"],
        ["-o 4", "35,8 %", "29,7 %", "2376", "3094"],
        ["-o max", "36,4 %", "29,9 %", "5738", "20 082"],
      ],
      pickRow: 0,
    },
    notes: [
      "[Zopfli] ahorra un 3 % más que el nivel max, pero tarda de 40 a 85 s por cada archivo de 1 MB. La app no lo ofrece.",
      "La app procesa varias imágenes a la vez, así que el dato importante es el tiempo en un núcleo. Con el nivel 2, un archivo típico tarda de 1,5 a 3,7 s.",
      "Un archivo en escala de grises de 16 bits y 37 MB se reduce un 0,5 % en todos los niveles. En este archivo, los niveles más altos solo añaden tiempo.",
    ],
  },
  {
    id: "resize",
    label: "Redimensionamiento",
    title: "Redimensionar en luz lineal",
    lead: "Se compararon cuatro formas de reducir una imagen en macOS: [vImage] en luz lineal, vImage en espacio gamma, las miniaturas de ImageIO y [Core Graphics]. Los tamaños objetivo eran 2048 px y 1280 px en el lado largo. La referencia es un filtro Lanczos-4 escrito a mano que trabaja en luz lineal.",
    verdict: "vImage Lanczos en luz lineal obtiene la mejor puntuación en todas las imágenes.",
    chart: {
      title: "SSIMULACRA2 frente a la referencia, fotos a 2048 px",
      note: "Mediana de 20 fotos. Más alto es mejor.",
      max: 100,
      bars: [
        { label: "vImage, luz lineal", value: 92.88, display: "92,9", pick: true },
        { label: "vImage, espacio gamma", value: 82.14, display: "82,1" },
        { label: "Miniatura de ImageIO", value: 70.29, display: "70,3" },
        { label: "Core Graphics", value: 68.77, display: "68,8" },
      ],
    },
    table: {
      caption:
        "Mediana de SSIMULACRA2 con la puntuación más baja entre paréntesis, y mediana de ms por foto",
      columns: ["Método", "Fotos 2048", "Fotos 1280", "Capturas 1280", "ms por foto, 2048"],
      rows: [
        ["vImage, luz lineal", "92,9 (91,6)", "93,9 (90,7)", "90,8 (87,6)", "169"],
        ["vImage, espacio gamma", "82,1 (71,8)", "77,4 (63,2)", "61,7 (18,9)", "98"],
        ["Miniatura de ImageIO", "70,3 (46,5)", "65,4 (34,7)", "53,8 (12,8)", "66"],
        ["Core Graphics", "68,8 (56,4)", "63,2 (47,9)", "54,5 (14,7)", "112"],
      ],
      pickRow: 0,
    },
    notes: [
      "Redimensionar píxeles codificados en gamma oscurece o aclara los detalles finos, como el texto, el follaje y las luces. Cuanto mayor es la reducción, mayor es el error.",
      "La luz lineal añade de 60 a 70 ms por foto. Para una foto de 50 MP, el pico de memoria es de 1,3 GB, frente a 602 MB en espacio gamma.",
    ],
  },
  {
    id: "speed",
    label: "Velocidad",
    title: "100 fotos, de principio a fin",
    lead: "Underpressured decodificó 100 fotos de unos 12 MP, de cuatro en cuatro. Redimensionó cada foto a 2048 px en luz lineal, la codificó con jpegli a Calidad 80 y la guardó en disco.",
    verdict: "Underpressured tarda 4,45 s en un M2. El objetivo es 30 s en un M1 básico.",
    chart: {
      title: "Mediana de tiempo por foto y fase",
      note: "Milisegundos, con cuatro fotos en proceso a la vez.",
      max: 100,
      bars: [
        { label: "Decodificar", value: 31.8, display: "31,8 ms" },
        { label: "Redimensionar", value: 95.0, display: "95,0 ms" },
        { label: "Codificar", value: 21.3, display: "21,3 ms" },
        { label: "Guardar", value: 0.5, display: "0,5 ms" },
      ],
    },
    table: {
      caption: "Tiempo real del lote completo de 100 fotos",
      columns: ["Ejecución", "Segundos"],
      rows: [
        ["1", "4,359"],
        ["2", "4,452"],
        ["3", "4,492"],
        ["Mediana", "4,452"],
      ],
      pickRow: 3,
    },
    notes: [
      "Son unas 22 fotos por segundo. El pico de memoria ronda los 0,8 GB.",
      "Para un M1 básico, se estima que el mismo lote tarda 5,3 s. Si el ancho de banda de memoria lo frena más de lo previsto, la estimación es de 6,7 s. Ambas cifras están por debajo de una cuarta parte del objetivo de 30 s.",
      "La cola no es un cuello de botella. Programa 10 000 elementos en 89 ms.",
    ],
  },
];

export const tools = {
  caption: "Versiones fijadas",
  columns: ["Herramienta", "Versión", "Licencia"],
  rows: [
    ["SSIMULACRA2, Butteraugli", "[libjxl] 0.12.0", "BSD-3"],
    ["jpegli", "commit 031a007", "BSD-3"],
    ["oxipng", "10.2.1", "MIT"],
    ["quantizr", "1.4.3", "Tipo MIT"],
    ["pngquant (solo para comparar)", "3.0.3", "GPL-3.0"],
  ],
} as const satisfies Table;

export const caveats = [
  "La mayoría de los tiempos proceden de una sola medición en un equipo que también corría otras pruebas. Considera ruido cualquier diferencia inferior al 10 %. El orden de los resultados se mantuvo entre pruebas.",
  "Las puntuaciones miden cuánto se acerca cada resultado a su original. No miden el gusto. También revisé a ojo los resultados PNG.",
  "Todas las entradas estaban en la caché de disco. Las pruebas no cubrieron la decodificación de HEIC ni de RAW.",
];
