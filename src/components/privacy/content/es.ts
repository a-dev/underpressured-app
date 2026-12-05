import { referenceLinks } from "../../../shared/config/links";
import { siteConfig } from "../../../shared/config/site";
import type { PrivacySection } from "./types";

export const meta = {
  title: "Política de privacidad de Underpressured",
  description:
    "Underpressured no recopila datos personales. Las imágenes se quedan en tu Mac. Lee cómo trata la app los archivos, las actualizaciones, los informes de fallos y los correos de soporte.",
} as const;

export const page = {
  title: "Política de privacidad",
  updated: {
    iso: "2026-10-29",
    label: "Última actualización: 29 de octubre de 2026",
  },
  intro:
    "Underpressured es una app para Mac que comprime, redimensiona y convierte imágenes. Esta política cubre las dos versiones de la app: la del Mac App Store y la que descargas de GitHub o instalas con Homebrew. También cubre los mensajes que envías a soporte.",
} as const;

export const sections: readonly PrivacySection[] = [
  {
    id: "the-short-version",
    title: "En resumen",
    paragraphs: [
      "Underpressured no recopila datos personales. Tus imágenes nunca salen de tu Mac. La app no tiene analíticas, publicidad, rastreo ni cuentas.",
    ],
  },
  {
    id: "your-images-and-files",
    title: "Tus imágenes y archivos",
    paragraphs: [
      "Todo el procesamiento de imágenes ocurre en tu Mac. La app nunca sube imágenes, nombres de archivo, nombres de carpeta ni metadatos de imagen.",
      "La app abre solo los archivos y carpetas que tú le das: arrastrándolos a la ventana o al icono del Dock, eligiéndolos en el panel Abrir o usando Abrir con en Finder. Solo guarda los resultados junto a esos archivos o en la carpeta de exportación que elijas.",
      "Si un preajuste tiene activado **Conservar metadatos**, los archivos de salida conservan metadatos como EXIF, ubicación GPS, IPTC y XMP. Desactívalo para eliminar esos metadatos, incluida la ubicación, de los archivos que guarda la app. Esto es importante cuando compartes imágenes públicamente.",
    ],
  },
  {
    id: "data-stored-on-your-mac",
    title: "Datos guardados en tu Mac",
    paragraphs: [
      "La app guarda en sus ajustes locales tus preajustes, el destino elegido, la carpeta de exportación seleccionada y tu preferencia de actualizaciones. Estos datos se quedan en tu Mac. Si eliminas la app y sus preferencias, se borran.",
    ],
  },
  {
    id: "notifications",
    title: "Notificaciones",
    paragraphs: [
      "Si permites las notificaciones, la app muestra una notificación local cuando un lote termina en segundo plano. La notificación se crea en tu Mac y no pasa por ningún servidor.",
    ],
  },
  {
    id: "network-connections",
    title: "Conexiones de red",
    paragraphs: [
      "**Versión del Mac App Store:** la app no hace ninguna conexión de red. Las actualizaciones llegan a través del Mac App Store.",
      `**Versión de GitHub y Homebrew:** la app se conecta a internet solo para buscar actualizaciones, y solo si activas la comprobación automática o eliges tú mismo **Buscar actualizaciones…**. Al buscar actualizaciones, descarga un archivo de GitHub Pages (\`a-dev.github.io\`). Si instalas una actualización, la app la descarga de GitHub Releases. Estas solicitudes incluyen el nombre y la versión de la app, junto con la versión de macOS, en la cabecera estándar de la solicitud. La app no envía ninguna otra información sobre ti, tu Mac o tus archivos. GitHub recibe tu dirección IP como parte de cualquier solicitud web. Consulta la [declaración de privacidad de GitHub](${referenceLinks["GitHub Privacy Statement"]}).`,
    ],
  },
  {
    id: "crash-reports",
    title: "Informes de fallos",
    paragraphs: [
      "La app no tiene un sistema propio de informes de fallos. Si tienes activada la opción **Compartir con desarrolladores de apps** en macOS (Ajustes del Sistema > Privacidad y seguridad > Análisis y mejoras), Apple puede compartir informes de fallos con nosotros. Apple elimina antes la información identificativa. Tú controlas este ajuste en macOS.",
    ],
  },
  {
    id: "email-and-support",
    title: "Correo y soporte",
    paragraphs: [
      `Si nos escribes, usas el formulario de soporte o abres una incidencia en GitHub, recibimos lo que envías, como tu dirección de correo, tu nombre y tu mensaje. Lo usamos solo para responderte y mejorar la app. No lo vendemos ni lo compartimos con nadie. El formulario de soporte nos envía tu mensaje a través de [Web3Forms](${referenceLinks["Web3Forms Privacy"]}), que lo entrega por correo. Puedes pedirnos en cualquier momento que borremos tus mensajes. Las incidencias de GitHub son públicas y se rigen por las condiciones de GitHub.`,
    ],
  },
  {
    id: "children",
    title: "Menores",
    paragraphs: ["La app no recopila datos de nadie, tampoco de menores."],
  },
  {
    id: "your-rights",
    title: "Tus derechos",
    paragraphs: [
      `Como la app no recopila datos personales, no guardamos datos sobre ti, salvo los mensajes que hayas enviado a soporte. Según dónde vivas (por ejemplo, con el RGPD en la UE y el Reino Unido o con la CCPA en California), puedes pedir ver o borrar esos datos. Escribe a [${siteConfig.supportEmail}](${siteConfig.supportMailto}).`,
    ],
  },
  {
    id: "changes",
    title: "Cambios",
    paragraphs: [
      "Si esta política cambia, actualizaremos esta página y la fecha de arriba. Los cambios que afecten a cómo trata la app los datos también aparecerán en las notas de la versión.",
    ],
  },
  {
    id: "creator",
    title: "Creador",
    paragraphs: ["Underpressured es obra de [a-dev]."],
  },
];
