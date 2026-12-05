import { siteConfig } from "../../../shared/config/site";
import type { Section } from "./types";

export const meta = {
  title: "Ayuda de Underpressured: preajustes, formatos y dónde van los archivos",
  description:
    "Cómo usar Underpressured en Mac: preajustes, Reemplazar originales y Exportar copias, formatos compatibles, resultados, ajustes, atajos y qué significa cada mensaje.",
  socialTitle: "Ayuda de Underpressured",
  socialDescription:
    "Aprende cómo Underpressured comprime, convierte y redimensiona imágenes en tu Mac, y qué hacer cuando una imagen se omite o falla.",
} as const;

export const intro = {
  title: "Ayuda de Underpressured",
  whatsNew: { text: `Novedades de la ${siteConfig.currentVersion} →`, href: "/#whats-new" },
  navLabel: "Temas de ayuda",
  pendingScreenshot: "Captura pendiente:",
} as const;

export const sections: readonly Section[] = [
  {
    id: "how-it-works",
    title: "Cómo funciona",
    blocks: [
      {
        type: "p",
        text: "Elige un preajuste, elige dónde van los resultados y arrastra imágenes o carpetas a la ventana. Underpressured analiza las carpetas, omite lo que no puede leer y procesa varias imágenes a la vez dentro de un límite fijo de memoria. Puedes seguir arrastrando archivos mientras trabaja.",
      },
      {
        type: "shot",
        name: "04-processing",
        alt: "La ventana de Underpressured durante un lote. Están seleccionados JPEG equilibrado y Exportar copias, y cada foto terminada muestra su tamaño anterior, su tamaño nuevo y el porcentaje ahorrado. El pie indica 11 de 19 y 13,8 MB ahorrados.",
      },
      { type: "p", text: "Puedes añadir imágenes de varias formas:" },
      {
        type: "list",
        items: [
          "Arrastra archivos o carpetas a la ventana o al icono de la app en el Dock.",
          "Haz clic en la ventana vacía o elige Archivo > Abrir… (<kbd>⌘O</kbd>).",
          "En Finder, haz clic con la tecla Control pulsada en una imagen y elige Abrir con > Underpressured.",
        ],
      },
      {
        type: "p",
        text: "Cada vez que arrastras algo se crea un lote. Un lote conserva el preajuste y el destino que estaban seleccionados al añadirlo. Así puedes arrastrar una carpeta con Web, cambiar a Pequeño y arrastrar la siguiente mientras la primera sigue en proceso.",
      },
      {
        type: "p",
        text: "Dentro de una carpeta arrastrada, la app omite los archivos ocultos, los enlaces simbólicos y los paquetes, como los paquetes de apps. También omite los archivos que no son imágenes y los cuenta en el resumen. Un archivo oculto que arrastres por separado sí se procesa. Si un archivo ya está en espera o en proceso, la segunda copia se omite como «Ya está en la cola».",
      },
      {
        type: "p",
        text: "Mientras procesa imágenes, la app impide que tu Mac entre en reposo por inactividad.",
      },
      { type: "h3", text: "Cancelar y salir" },
      {
        type: "p",
        text: "Haz clic en Cancelar en el pie de la ventana o pulsa <kbd>⌘.</kbd> para detener toda la cola, incluido un análisis de carpeta en curso. Las imágenes ya terminadas conservan sus resultados. Una imagen que se está guardando termina de guardarse. La app elimina los archivos temporales a medio escribir.",
      },
      {
        type: "p",
        text: "Cerrar la ventana cierra la app. Si todavía hay imágenes en proceso, la app pregunta antes. <kbd>Retorno</kbd> elige Cancelar y salir, y <kbd>Esc</kbd> la mantiene en marcha.",
      },
    ],
  },
  {
    id: "presets",
    title: "Preajustes",
    blocks: [
      {
        type: "p",
        text: "Un preajuste agrupa opciones de procesamiento bajo un nombre. Las etiquetas de la parte superior de la ventana son tus preajustes, y la azul es la activa. Cada preajuste guarda:",
      },
      {
        type: "list",
        items: [
          "Formato de salida. Original mantiene JPEG como JPEG y PNG como PNG. JPEG y PNG convierten todas las imágenes a ese formato.",
          "Calidad, de 0 a 100. Una calidad más alta conserva más detalles, y una más baja crea archivos más pequeños.",
          "Sin pérdida, que ignora la Calidad y conserva intactos los datos de la imagen cuando el formato lo permite.",
          "Una regla de redimensionamiento que limita la anchura, la altura o el lado largo.",
          "Conservar metadatos, que conserva los datos EXIF, GPS, IPTC y XMP. Si no está activado, la app los elimina.",
        ],
      },
      {
        type: "p",
        text: "El destino no forma parte del preajuste. Lo eliges una vez en la barra que hay debajo de los preajustes, como explica [Dónde van los archivos](#where-files-go).",
      },
      {
        type: "shot",
        name: "03-preset-popover",
        alt: "El editor del preajuste Capturas de pantalla PNG: nombre, Formato de salida en PNG, un control de Calidad en 70, una casilla Sin pérdida, Regla de redimensionamiento en Ninguna, Conservar metadatos activado y los botones Duplicar y Eliminar.",
      },
      { type: "h3", text: "Preajustes iniciales" },
      {
        type: "p",
        text: "La app incluye cuatro preajustes, y JPEG equilibrado está activo la primera vez que la abres.",
      },
      {
        type: "table",
        table: {
          caption: "Preajustes iniciales",
          columns: ["Preajuste", "Calidad", "Lado largo", "Salida", "Metadatos"],
          rows: [
            ["JPEG equilibrado", "80", "Sin límite", "JPEG", "Eliminados"],
            ["Web", "80", "2048 px", "Original", "Eliminados"],
            ["Pequeño", "60", "1080 px", "Original", "Eliminados"],
            ["Capturas de pantalla PNG", "70", "Sin límite", "PNG", "Conservados"],
          ],
        },
      },
      {
        type: "p",
        text: "Web y Pequeño usan Original, así que solo aceptan archivos JPEG y PNG. Para HEIC, WebP y otros formatos, usa JPEG equilibrado o Capturas de pantalla PNG, o cambia el formato de salida de un preajuste a JPEG o PNG.",
      },
      { type: "h3", text: "Editar y organizar preajustes" },
      {
        type: "list",
        items: [
          "Haz clic en un preajuste para activarlo. Vuelve a hacer clic en el preajuste activo, o elige Preajustes > Editar preajuste activo…, para abrir su editor. Los cambios se aplican al momento.",
          "Haz clic en <kbd>+</kbd> para copiar el preajuste activo. La copia pasa a ser la activa, así que puedes cambiarle el nombre y los ajustes.",
          "Usa Duplicar y Eliminar en la parte inferior del editor.",
          "Arrastra un preajuste a otra posición, o elige Mover antes o Mover después en su menú contextual o en el menú Preajustes.",
          "Pulsa <kbd>⌘1</kbd> a <kbd>⌘9</kbd> para cambiar a uno de los nueve primeros preajustes.",
        ],
      },
      {
        type: "p",
        text: "Puedes tener hasta 20 preajustes, y dos pueden tener el mismo nombre. La app siempre conserva al menos uno. Editar un preajuste no cambia las imágenes que ya están en la cola.",
      },
      {
        type: "p",
        text: "Deshacer (<kbd>⌘Z</kbd>) y Rehacer (<kbd>⇧⌘Z</kbd>) cubren todos los cambios de preajustes: añadir, duplicar, eliminar, mover y editar un ajuste. Un arrastre del control de Calidad cuenta como un paso. El historial de deshacer se conserva hasta que cierras la app.",
      },
      {
        type: "p",
        text: "Para volver a los cuatro preajustes iniciales, abre Ajustes > General y haz clic en Restablecer preajustes…. Esto elimina tus propios preajustes y no se puede deshacer.",
      },
      { type: "h3", text: "Redimensionar" },
      {
        type: "p",
        text: "Elige Anchura máxima, Altura máxima o Lado largo máximo, e introduce un límite en píxeles. Las imágenes conservan su proporción y nunca se agrandan, así que una imagen pequeña se queda con su tamaño original. La fila muestra las dimensiones anteriores y las nuevas.",
      },
      { type: "h3", text: "Qué hace Sin pérdida" },
      {
        type: "list",
        items: [
          "Un PNG conserva cada píxel. Solo el archivo se hace más pequeño.",
          "Un JPEG que no se redimensiona se reescribe sin decodificarlo, así que sus datos de imagen quedan exactamente iguales.",
          "Un JPEG redimensionado, o una imagen convertida a JPEG, no puede quedar exactamente igual. La app la guarda con calidad sin pérdida perceptible y lo indica en su fila.",
          "JPEG no admite transparencia, así que las zonas transparentes se siguen volviendo blancas.",
        ],
      },
    ],
  },
  {
    id: "where-files-go",
    title: "Dónde van los archivos",
    blocks: [
      {
        type: "p",
        text: "La barra que hay debajo de los preajustes cambia entre Reemplazar originales y Exportar copias. Un cambio se aplica a las imágenes que añadas después, no a las que ya están en la cola.",
      },
      {
        type: "shot",
        name: "09-replace-originals",
        alt: "Reemplazar originales está seleccionado en la barra que hay debajo de los preajustes, y la casilla Mover original a la Papelera está activada.",
      },
      { type: "h3", text: "Reemplazar originales" },
      {
        type: "p",
        text: "La imagen comprimida se guarda en lugar del original, con el mismo nombre. Activa Mover original a la Papelera si quieres conservar los originales en la Papelera en vez de sobrescribirlos. Algunas unidades de red y discos externos no tienen Papelera. En ellos, la imagen falla con «Este volumen no tiene Papelera», y el original se queda donde está.",
      },
      {
        type: "p",
        text: "Cuando un preajuste convierte el formato, la app guarda `photo.jpg` junto a `photo.heic` y después elimina `photo.heic` o lo mueve a la Papelera.",
      },
      { type: "h3", text: "Exportar copias" },
      {
        type: "p",
        text: "Los originales se quedan como están, y los resultados van a una carpeta de exportación que tú eliges. Una carpeta arrastrada conserva sus subcarpetas dentro de la carpeta de exportación. Los archivos que arrastras sueltos van al nivel superior de la carpeta de exportación. La app no analiza la carpeta de exportación, aunque esté dentro de una carpeta que arrastres.",
      },
      {
        type: "p",
        text: "El botón de carpeta junto a Exportar copias abre un menú con Elegir otra carpeta…, Mostrar en Finder y Olvidar carpeta. Olvidar carpeta vuelve a Reemplazar originales. Si la carpeta de exportación está en un disco desconectado, las imágenes fallan con «La carpeta de exportación no está disponible». Vuelve a conectar el disco o elige otra carpeta.",
      },
      {
        type: "shot",
        name: "11-export-folder-menu",
        alt: "La ventana de Underpressured con JPEG equilibrado y Exportar copias seleccionados. El menú Carpeta de exportación: Optimized está abierto y muestra Elegir otra carpeta…, Mostrar en Finder y Olvidar carpeta.",
      },
      {
        type: "p",
        text: "Si la carpeta de exportación ya tiene un archivo con el mismo nombre, el archivo nuevo recibe un número, como en `photo-2.jpg`. La app solo sobrescribe un archivo sin cambios que exportó antes, nunca uno de tus otros archivos.",
      },
      {
        type: "p",
        text: "Una imagen que ya no se puede reducir más se copia igualmente sin cambios a la carpeta de exportación, para que la carpeta quede completa. Los archivos no compatibles no se copian.",
      },
      { type: "h3", text: "Cómo se guardan los archivos" },
      {
        type: "p",
        text: "La app escribe cada resultado primero en un archivo temporal. Justo antes de guardar, comprueba que el original no ha cambiado desde que empezó el procesamiento. Si otra app editó el original mientras tanto, la imagen falla con «El archivo cambió durante el procesamiento», y ambos archivos se quedan como estaban. Los archivos guardados conservan las fechas, las etiquetas de Finder y los permisos del original.",
      },
      { type: "h3", text: "Acceso a carpetas en la versión del Mac App Store" },
      {
        type: "p",
        text: "La versión del Mac App Store se ejecuta en el entorno aislado (sandbox) de macOS. Cuando arrastras un solo archivo, macOS permite a la app modificar ese archivo, pero no crear archivos nuevos en su carpeta. Una conversión como HEIC a JPEG crea un archivo nuevo, así que la app pide primero acceso a la carpeta. Haz clic en Conceder acceso. Si cancelas, las conversiones en esa carpeta fallan con «No tienes permiso para acceder a este archivo o carpeta».",
      },
      {
        type: "p",
        text: "La app no lo pide cuando arrastras una carpeta entera, cuando usas Exportar copias o cuando el formato no cambia. Solo pide acceso a la carpeta de exportación una vez, si no puede escribir en la carpeta que usabas, por ejemplo después de pasarte desde la versión de GitHub.",
      },
      {
        type: "shot",
        name: "12-grant-access",
        alt: "Un panel de carpetas con el texto «Para guardar las imágenes convertidas junto a los originales, Underpressured necesita acceso a «Trip photos».» Muestra tres archivos HEIC en la carpeta Trip photos y los botones Cancelar y Conceder acceso.",
      },
    ],
  },
  {
    id: "formats",
    title: "Formatos y códecs",
    blocks: [
      {
        type: "p",
        text: "Underpressured lee siete formatos y guarda en JPEG o PNG. La salida depende del formato de salida del preajuste:",
      },
      {
        type: "table",
        table: {
          caption: "Formato de salida según el formato de entrada",
          columns: ["Arrastras", "Original", "JPEG", "PNG"],
          rows: [
            ["JPEG", "JPEG", "JPEG", "PNG"],
            ["PNG", "PNG", "JPEG, las zonas transparentes se vuelven blancas", "PNG"],
            [
              "HEIC, WebP, TIFF, AVIF, JPEG XL",
              "Omitida, con una sugerencia para convertir",
              "JPEG",
              "PNG",
            ],
          ],
        },
      },
      {
        type: "p",
        text: "Con Original, una imagen HEIC o WebP se omite con un mensaje como «Aún no se puede guardar en formato HEIC. Elige JPEG o PNG para convertir la imagen». Elige un preajuste que guarde en JPEG o PNG y vuelve a arrastrar la imagen.",
      },
      {
        type: "shot",
        name: "13-conversion-hint",
        alt: "La lista de archivos con el preajuste Web, que mantiene el formato original. Tres fotos HEIC aparecen como Omitida, cada una con la indicación de elegir JPEG o PNG para convertirlas.",
      },
      {
        type: "p",
        text: "No se admiten GIF, archivos RAW de cámara, imágenes animadas ni TIFF de varias páginas. Aparecen como omitidos, con el motivo en la fila.",
      },
      {
        type: "p",
        text: "Un archivo convertido recibe la extensión `.jpg` o `.png`. Con Original, la extensión se queda como estaba, así que `IMG_0042.JPG` conserva sus mayúsculas.",
      },
      { type: "h3", text: "Códecs" },
      {
        type: "list",
        items: [
          "Los archivos JPEG se guardan con [jpegli], un codificador JPEG de Google. Escribe JPEG progresivos con la calidad del preajuste.",
          "El PNG con pérdida usa quantizr para reducir el número de colores. La app conserva la versión reducida solo si se mantiene por encima de una calidad mínima que fija el control de Calidad. Si no, el PNG conserva todos sus colores, y la fila indica «color completo conservado». Con Calidad 98 o superior, la salida PNG es sin pérdida.",
          "El PNG sin pérdida usa [oxipng], que reduce el archivo sin cambiar ningún píxel.",
          "El redimensionamiento usa vImage de Apple con un filtro Lanczos en luz lineal.",
        ],
      },
      {
        type: "p",
        text: "La [página de pruebas](/benchmarks) compara estos códecs con ImageIO de Apple en fotos y capturas de pantalla reales.",
      },
      { type: "h3", text: "Color y metadatos" },
      {
        type: "p",
        text: "La app conserva el perfil de color de cada imagen. Cuando vuelve a codificar una imagen CMYK, la convierte a sRGB. Solo el PNG sin pérdida conserva 16 bits por canal de color. Los mapas de ganancia HDR se eliminan, y la fila muestra «HDR eliminado».",
      },
      {
        type: "p",
        text: "Las fotos mantienen su orientación tanto si conservas los metadatos como si no. Cuando la app cambia los píxeles, los gira según la etiqueta de orientación de la cámara.",
      },
    ],
  },
  {
    id: "results",
    title: "Resultados y vistas previas",
    blocks: [
      {
        type: "p",
        text: "Cada fila muestra una vista previa, el nombre y la carpeta del archivo, el tamaño antes y después y el cambio en porcentaje. La mayoría de las filas muestran un número negativo, que es la parte del tamaño original que ahorraste. Un número positivo significa que el archivo creció, lo que puede pasar al convertir o redimensionar.",
      },
      {
        type: "shot",
        name: "07-missing-output",
        alt: "Resultados de una carpeta de fotos de viaje. Cada fila tiene una miniatura, el tamaño antes y después y el porcentaje ahorrado. Una fila tiene un icono de información gris porque su archivo se movió.",
      },
      {
        type: "p",
        text: "Hasta que la vista previa está lista, el hueco al principio de la fila muestra el estado:",
      },
      {
        type: "table",
        table: {
          caption: "Iconos de estado de las filas",
          columns: ["Icono", "Significado"],
          rows: [
            ["Reloj", "En espera"],
            ["Indicador giratorio", "Procesando"],
            ["Miniatura", "Optimizada"],
            ["Miniatura atenuada", "Omitida, ya optimizada con estos ajustes"],
            ["Círculo gris", "Omitida por otro motivo, o cancelada"],
            ["Aviso naranja", "Fallida. El motivo aparece a la derecha de la fila."],
            [
              "Icono de información gris",
              "El archivo guardado se movió o se eliminó después del procesamiento.",
            ],
          ],
        },
      },
      {
        type: "p",
        text: "Para desactivar las vistas previas, abre Ajustes > General y desactiva Mostrar vistas previas en la lista de archivos.",
      },
      { type: "h3", text: "Resumen y filtros" },
      {
        type: "p",
        text: "Cuando la cola termina, el pie muestra el número de imágenes y el espacio total ahorrado. Haz clic en Optimizada, Omitida, Fallida o Cancelada para ver solo esas filas.",
      },
      {
        type: "shot",
        name: "08-filter-failed",
        alt: "La lista de archivos filtrada por archivos fallidos. Una fila, damaged.jpg, muestra un aviso naranja y el motivo del fallo.",
      },
      { type: "h3", text: "Abrir, Quick Look y Mostrar en Finder" },
      {
        type: "list",
        items: [
          "Pulsa <kbd>Espacio</kbd> para ver los archivos seleccionados en Quick Look. Las flechas recorren la lista mientras Quick Look está abierto.",
          "Pulsa <kbd>Retorno</kbd> o haz doble clic para abrir los archivos.",
          "Haz clic con la tecla Control pulsada en una fila y elige Mostrar en Finder.",
        ],
      },
      {
        type: "p",
        text: "Estos comandos usan el archivo comprimido. Para una imagen omitida, usan la copia exportada o el original. Haz clic con <kbd>⌘</kbd> o con <kbd>⇧</kbd> para seleccionar varias filas.",
      },
      { type: "h3", text: "Ya es óptima y ya optimizada" },
      {
        type: "p",
        text: "Si el archivo comprimido no es más pequeño y el formato y las dimensiones no cambian, la app conserva el original y marca la fila como «Ya es óptima».",
      },
      {
        type: "p",
        text: "Cada archivo que guarda la app recibe una marca de optimización con los ajustes que usó. Si vuelves a arrastrar el mismo archivo con los mismos ajustes, la app lo omite como «Ya se optimizó con estos ajustes». Si el archivo ha cambiado desde entonces, o usas otros ajustes, la app lo vuelve a procesar.",
      },
      { type: "h3", text: "Borrar" },
      {
        type: "p",
        text: "Borrar vacía la lista cuando no hay nada en proceso. No modifica ningún archivo y no se puede deshacer.",
      },
    ],
  },
  {
    id: "settings",
    title: "Ajustes",
    blocks: [
      { type: "p", text: "Elige Underpressured > Ajustes… o pulsa <kbd>⌘,</kbd>." },
      {
        type: "shot",
        name: "10-settings-general",
        alt: "Ajustes, pestaña General: una nota sobre el idioma, tres interruptores de Notificaciones y el interruptor Mostrar vistas previas en la lista de archivos.",
      },
      { type: "h3", text: "General" },
      {
        type: "list",
        items: [
          "Notificar al terminar el procesamiento envía una notificación cuando todo lo que añadiste ha terminado. macOS pide permiso la primera vez. Si las notificaciones están bloqueadas, la app muestra un botón que abre Ajustes del Sistema.",
          "Notificar solo cuando Underpressured esté en segundo plano está activado por defecto. Desactívalo para recibir una notificación incluso con la app en primer plano.",
          "Hacer rebotar el icono del Dock al terminar el procesamiento está desactivado por defecto. El icono rebota una vez, y solo mientras la app está en segundo plano. Funciona tanto si las notificaciones están activadas como si no.",
          "Mostrar vistas previas en la lista de archivos está activado por defecto.",
          "Restablecer preajustes… sustituye todos los preajustes por los cuatro iniciales.",
        ],
      },
      {
        type: "p",
        text: "Llega una notificación por cada ejecución. Una ejecución dura hasta que todo lo que añadiste ha terminado, así que varias tandas seguidas producen una sola notificación. La versión de GitHub también tiene una sección Actualizaciones en esta pestaña.",
      },
      { type: "h3", text: "Soporte" },
      {
        type: "p",
        text: "La pestaña Soporte enlaza a este sitio web, al correo de soporte, a las incidencias de GitHub, a las colaboraciones de traducción y a la política de privacidad.",
      },
      {
        type: "shot",
        name: "14-settings-support",
        alt: "Ajustes, pestaña Soporte. En Obtener ayuda: Documentación (underpressured.app), Correo electrónico (support@underpressured.app), Informar de un problema en GitHub…, una nota sobre las traducciones con Colaborar en la traducción… y Política de privacidad.",
      },
    ],
  },
  {
    id: "privacy-and-updates",
    title: "Privacidad y actualizaciones",
    blocks: [
      {
        type: "p",
        text: "Underpressured procesa todas las imágenes en tu Mac. No sube imágenes, no necesita cuenta y no recopila analíticas. La [política de privacidad](/privacy) tiene los detalles.",
      },
      { type: "h3", text: "Mac App Store o GitHub" },
      {
        type: "p",
        text: "Las dos versiones tienen las mismas funciones. La versión del Mac App Store se ejecuta en el entorno aislado (sandbox), así que a veces pide acceso a carpetas, y se actualiza a través del App Store. La versión de GitHub se actualiza sola.",
      },
      {
        type: "p",
        text: "La primera vez que abres la versión del Mac App Store, importa los preajustes y los ajustes de la versión de GitHub. Después, la versión de GitHub empieza con los ajustes predeterminados. Vuelve a elegir tu carpeta de exportación en la versión del Mac App Store para que pueda escribir en ella.",
      },
      { type: "h3", text: "Actualizaciones en la versión de GitHub" },
      {
        type: "p",
        text: "La app busca actualizaciones solo si permites la comprobación automática o cuando eliges Underpressured > Buscar actualizaciones…. Lee un archivo de actualizaciones en GitHub Pages y descarga desde GitHub Releases. Siempre pregunta antes de instalar. Si hay imágenes en proceso, espera a que la cola termine antes de instalar y reiniciar.",
      },
      {
        type: "shot",
        name: "15-settings-updates",
        alt: "Ajustes, pestaña General en la versión de GitHub, desplazada hasta el final. Debajo de Lista de archivos y Preajustes, la sección Actualizaciones tiene activada la opción Buscar actualizaciones automáticamente y un botón Buscar actualizaciones….",
      },
    ],
  },
  {
    id: "languages",
    title: "Idiomas",
    blocks: [
      {
        type: "p",
        text: "Underpressured está disponible en inglés, español, portugués de Brasil, alemán, francés, árabe, japonés y chino simplificado. Usa el idioma de tu Mac y, si no está disponible, el inglés.",
      },
      { type: "p", text: "Para usar otro idioma solo en Underpressured:" },
      {
        type: "list",
        items: [
          "Abre el menú Apple > Ajustes del Sistema > General > Idioma y región.",
          "En Aplicaciones, haz clic en <kbd>+</kbd> y elige Underpressured y un idioma.",
          "Cierra y vuelve a abrir Underpressured si el idioma no cambia enseguida.",
        ],
      },
      {
        type: "p",
        text: "La app no tiene un ajuste de idioma propio. Ajustes > General muestra qué idioma eligió macOS. Los nombres de los preajustes iniciales siguen el idioma, pero los preajustes que creaste o renombraste conservan su nombre.",
      },
      {
        type: "p",
        text: "Las traducciones las redactaron herramientas de IA y todavía no las han revisado hablantes nativos. Si una palabra te parece incorrecta, abre Ajustes > Soporte y haz clic en Colaborar en la traducción….",
      },
    ],
  },
  {
    id: "shortcuts",
    title: "Atajos de teclado",
    blocks: [
      {
        type: "table",
        table: {
          caption: "Atajos de teclado",
          columns: ["Atajo", "Acción"],
          rows: [
            ["<kbd>⌘O</kbd>", "Elegir archivos o carpetas"],
            ["<kbd>⌘1</kbd> a <kbd>⌘9</kbd>", "Cambiar a uno de los nueve primeros preajustes"],
            ["<kbd>⌘Z</kbd>", "Deshacer un cambio de preajuste"],
            ["<kbd>⇧⌘Z</kbd>", "Rehacer un cambio de preajuste"],
            ["<kbd>⌘.</kbd>", "Cancelar la cola"],
            ["<kbd>Espacio</kbd>", "Ver los archivos seleccionados con Quick Look"],
            ["<kbd>Retorno</kbd>", "Abrir los archivos seleccionados"],
            ["<kbd>↑</kbd> <kbd>↓</kbd>", "Recorrer la lista de archivos"],
            ["<kbd>⌘,</kbd>", "Abrir Ajustes"],
            ["<kbd>⌘?</kbd>", "Abrir la Ayuda de Underpressured"],
          ],
        },
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Solución de problemas",
    blocks: [
      {
        type: "p",
        text: "Cuando una imagen se omite o falla, su fila explica por qué. Filtra la lista por Omitida o Fallida para ver solo esas filas.",
      },
      {
        type: "table",
        table: {
          caption: "Mensajes de solución de problemas",
          cellWrap: "wrap",
          columns: ["Mensaje", "Qué hacer"],
          rows: [
            [
              "Ya está en la cola",
              "El mismo archivo ya está en espera o en proceso. No hay que hacer nada.",
            ],
            [
              "Ya es óptima",
              "Con estos ajustes no se pudo conseguir un archivo más pequeño, así que se queda el original. Prueba una calidad más baja o una regla de redimensionamiento.",
            ],
            [
              "Ya se optimizó con estos ajustes",
              "Underpressured ya guardó este archivo antes con los mismos ajustes. Cambia el preajuste para volver a procesarlo.",
            ],
            [
              "Aún no se puede guardar en formato HEIC. Elige JPEG o PNG para convertir la imagen",
              "El preajuste usa Original. Elige un preajuste que guarde en JPEG o PNG.",
            ],
            [
              "No compatible: GIF",
              "No se admiten GIF, RAW, imágenes animadas ni TIFF de varias páginas.",
            ],
            [
              "No se puede leer esta imagen",
              "macOS no puede decodificar el archivo. Puede que esté dañado. Prueba a abrirlo en Vista Previa.",
            ],
            [
              "El archivo cambió durante el procesamiento",
              "Otra app modificó el original. Vuelve a arrastrarlo cuando esa app termine.",
            ],
            [
              "El archivo o la carpeta ya no existe",
              "El archivo se movió o se eliminó antes de procesarse.",
            ],
            [
              "La carpeta de exportación no está disponible",
              "Falta la carpeta de exportación o su disco está desconectado. Vuelve a conectarlo o elige otra carpeta.",
            ],
            [
              "No tienes permiso para acceder a este archivo o carpeta",
              "En la versión del Mac App Store, arrastra la carpeta en lugar del archivo, o haz clic en Conceder acceso cuando te lo pida. Si no, revisa los permisos del archivo en Finder.",
            ],
            [
              "Este volumen no tiene Papelera",
              "Este disco no tiene Papelera. Desactiva Mover original a la Papelera o usa Exportar copias.",
            ],
            [
              "No hay suficiente espacio en disco",
              "Libera espacio en el disco de destino y vuelve a arrastrar los archivos.",
            ],
            [
              "Se guardó el archivo de salida, pero no se pudo eliminar el original",
              "El archivo convertido está guardado, pero el original sigue ahí. Elimínalo tú.",
            ],
            [
              "No se pudo conservar la calidad JPEG sin pérdida",
              "Vuelve a intentarlo. Si sigue pasando, desactiva Sin pérdida.",
            ],
            [
              "No se pudo codificar esta imagen (error del códec)",
              "Vuelve a intentarlo. Si sigue pasando, envía la imagen a soporte.",
            ],
          ],
        },
      },
      { type: "h3", text: "Un archivo creció" },
      {
        type: "p",
        text: "La app conserva automáticamente el original solo cuando el formato y las dimensiones no cambian. Una conversión, por ejemplo de un PNG pequeño a JPEG o de HEIC a PNG, puede producir un archivo más grande, y entonces la fila muestra un porcentaje positivo. Prueba el otro formato de salida o usa Exportar copias para conservar el original.",
      },
      { type: "h3", text: "No aparecieron algunos archivos" },
      {
        type: "p",
        text: "Los archivos que no son imágenes, los archivos ocultos y los enlaces simbólicos dentro de una carpeta arrastrada se dejan fuera a propósito. El resumen cuenta los archivos ignorados. Si la app no pudo abrir algo que arrastraste, el pie muestra «No se pudieron leer algunas rutas». Haz clic para ver qué rutas y por qué.",
      },
      { type: "h3", text: "¿Sigues sin resolverlo?" },
      {
        type: "p",
        text: `Escribe a [${siteConfig.supportEmail}](${siteConfig.supportMailto}), usa el [formulario de soporte](/support) o [abre una incidencia en GitHub](${siteConfig.urls.githubIssues}). Incluye la versión de macOS y de la app, el preajuste y el mensaje exacto.`,
      },
    ],
  },
];
