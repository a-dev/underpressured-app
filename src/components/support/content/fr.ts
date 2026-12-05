import { siteConfig } from "../../../shared/config/site";

export const meta = {
  title: "Assistance Underpressured et signalement de bugs",
  description: `Obtenez de l’aide sur Underpressured. Envoyez un message via le formulaire d’assistance ou écrivez à ${siteConfig.supportEmail} pour signaler un problème ou proposer une amélioration.`,
  socialTitle: "Aide pour Underpressured",
  socialDescription:
    "Contactez l’assistance d’Underpressured via le formulaire ou par e-mail. Décrivez un problème ou proposez une amélioration.",
} as const;

export const page = {
  title: "Aide pour Underpressured",
  lead: "Quelque chose ne fonctionne pas comme prévu, ou vous avez une idée pour améliorer l’app ? Écrivez-nous avec le formulaire ci-dessous ou par e-mail à",
  email: {
    text: siteConfig.supportEmail,
    href: siteConfig.supportMailto,
  },
  sections: [
    {
      id: "support-include",
      title: "Ce qu’il faut indiquer",
      text: "Dites-nous ce que vous avez essayé de faire, ce qui s’est passé et ce que vous attendiez. Précisez vos versions de macOS et d’Underpressured, le format de l’image et le préréglage ou les réglages utilisés. Si un message d’erreur s’est affiché, recopiez-le mot pour mot. Avec ces détails, on reproduit le problème bien plus vite.",
    },
    {
      id: "support-samples",
      title: "Images d’exemple",
      text: "Si une image d’exemple aide à comprendre le problème, joignez-la à un e-mail plutôt qu’au formulaire. N’envoyez que des images que vous avez le droit de partager, et retirez-en d’abord toute information privée.",
    },
  ],
  form: {
    nameLabel: "Nom",
    emailLabel: "Adresse e-mail",
    emailHint: "Indiquez l’adresse e-mail à laquelle vous souhaitez recevoir la réponse.",
    messageLabel: "Message",
    messageHint:
      "Décrivez le problème ou votre suggestion. Indiquez la version de l’app, celle de macOS, le format de l’image et le préréglage ou les réglages, si vous les connaissez.",
    requiredNote: "Tous les champs sont obligatoires.",
    submit: "Envoyer le message",
    notice:
      "Ce formulaire transmet votre nom, votre adresse e-mail et votre message à l’assistance d’Underpressured via Web3Forms. N’y mettez ni mot de passe ni autre information sensible.",
    noScript:
      "Sans JavaScript, l’envoi du formulaire vous redirige vers le service de formulaires.",
    status: {
      sendingButton: "Envoi du message",
      sending: "Envoi de votre message en cours.",
      submitted: "Votre message a été envoyé.",
      uncertain: `Impossible de savoir si le service de formulaires a accepté votre message. Réessayez ou écrivez à ${siteConfig.supportEmail}.`,
      rejected: `Le service de formulaires n’a pas pu accepter votre message. Réessayez ou écrivez à ${siteConfig.supportEmail}.`,
    },
  },
} as const;
