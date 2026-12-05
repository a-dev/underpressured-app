import { siteConfig } from "../../../shared/config/site";

export const meta = {
  title: "Soporte de Underpressured e informes de errores",
  description: `Obtén ayuda con Underpressured. Envía un mensaje con el formulario de soporte o escribe a ${siteConfig.supportEmail} para informar de un problema o sugerir una mejora.`,
  socialTitle: "Ayuda con Underpressured",
  socialDescription:
    "Contacta con el soporte de Underpressured mediante el formulario o por correo. Describe un problema o sugiere una mejora.",
} as const;

export const page = {
  title: "Ayuda con Underpressured",
  lead: "¿Algo no funciona como esperabas o tienes una idea para mejorar la app? Escríbenos con el formulario de abajo o por correo a",
  email: {
    text: siteConfig.supportEmail,
    href: siteConfig.supportMailto,
  },
  sections: [
    {
      id: "support-include",
      title: "Qué incluir",
      text: "Cuéntanos qué intentabas hacer, qué pasó y qué esperabas que pasara. Añade tus versiones de macOS y de Underpressured, el formato de la imagen y el preajuste o los ajustes que usaste. Si viste un mensaje de error, copia su texto exacto. Estos detalles nos ayudan a reproducir el problema rápidamente.",
    },
    {
      id: "support-samples",
      title: "Imágenes de muestra",
      text: "Si una imagen de muestra ayuda a entender el problema, adjúntala a un correo en lugar de usar el formulario. Envía solo imágenes que tengas permiso para compartir y elimina antes cualquier información privada.",
    },
  ],
  form: {
    nameLabel: "Nombre",
    emailLabel: "Correo electrónico",
    emailHint: "Escribe la dirección de correo en la que quieres recibir la respuesta.",
    messageLabel: "Mensaje",
    messageHint:
      "Describe el problema o la sugerencia. Incluye la versión de la app, la versión de macOS, el formato de la imagen y el preajuste o los ajustes, si los conoces.",
    requiredNote: "Todos los campos son obligatorios.",
    submit: "Enviar mensaje",
    notice:
      "Este formulario envía tu nombre, tu correo electrónico y tu mensaje al soporte de Underpressured a través de Web3Forms. No incluyas contraseñas ni otra información sensible.",
    noScript: "Sin JavaScript, al enviar el formulario se abrirá el servicio de formularios.",
    status: {
      sendingButton: "Enviando mensaje",
      sending: "Enviando tu mensaje.",
      submitted: "Tu mensaje se ha enviado.",
      uncertain: `No sabemos si el servicio de formularios aceptó tu mensaje. Vuelve a intentarlo o escribe a ${siteConfig.supportEmail}.`,
      rejected: `El servicio de formularios no pudo aceptar tu mensaje. Vuelve a intentarlo o escribe a ${siteConfig.supportEmail}.`,
    },
  },
} as const;
