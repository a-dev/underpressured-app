import { siteConfig } from "../../../shared/config/site";

export const meta = {
  title: "Support und Fehlerberichte für Underpressured",
  description: `Hilfe zu Underpressured. Melde ein Problem oder schlag eine Verbesserung vor, über das Support-Formular oder per E-Mail an ${siteConfig.supportEmail}.`,
  socialTitle: "Hilfe zu Underpressured",
  socialDescription:
    "Kontaktiere den Support von Underpressured über das Formular oder per E-Mail. Beschreib ein Problem oder schlag eine Verbesserung vor.",
} as const;

export const page = {
  title: "Hilfe zu Underpressured",
  lead: "Funktioniert etwas nicht wie erwartet, oder hast du eine Idee, wie die App besser werden kann? Schreib uns über das Formular unten oder per E-Mail an",
  email: {
    text: siteConfig.supportEmail,
    href: siteConfig.supportMailto,
  },
  sections: [
    {
      id: "support-include",
      title: "Was in die Nachricht gehört",
      text: "Schreib, was du tun wolltest, was passiert ist und was du stattdessen erwartet hast. Nenne deine macOS- und Underpressured-Version, das Bildformat und die verwendete Voreinstellung oder deine Einstellungen. Wenn eine Fehlermeldung erschienen ist, kopiere ihren genauen Wortlaut. Mit diesen Angaben können wir das Problem schnell nachstellen.",
    },
    {
      id: "support-samples",
      title: "Beispielbilder",
      text: "Wenn ein Beispielbild das Problem deutlicher macht, häng es an eine E-Mail statt das Formular zu nutzen. Schick nur Bilder, die du weitergeben darfst, und entferne vorher private Informationen.",
    },
  ],
  form: {
    nameLabel: "Name",
    emailLabel: "E-Mail-Adresse",
    emailHint: "Gib die E-Mail-Adresse ein, an die wir antworten sollen.",
    messageLabel: "Nachricht",
    messageHint:
      "Beschreib das Problem oder deinen Vorschlag. Nenne App-Version, macOS-Version, Bildformat und Voreinstellung oder Einstellungen, falls du sie kennst.",
    requiredNote: "Alle Felder sind Pflichtfelder.",
    submit: "Nachricht senden",
    notice:
      "Dieses Formular schickt deinen Namen, deine E-Mail-Adresse und deine Nachricht über Web3Forms an den Support von Underpressured. Gib keine Passwörter oder andere vertrauliche Daten ein.",
    noScript: "Ohne JavaScript leitet dich das Absenden zum Formulardienst weiter.",
    status: {
      sendingButton: "Nachricht wird gesendet",
      sending: "Deine Nachricht wird gesendet.",
      submitted: "Deine Nachricht wurde gesendet.",
      uncertain: `Wir wissen nicht, ob der Formulardienst deine Nachricht angenommen hat. Versuch es bitte erneut oder schreib an ${siteConfig.supportEmail}.`,
      rejected: `Der Formulardienst konnte deine Nachricht nicht annehmen. Versuch es bitte erneut oder schreib an ${siteConfig.supportEmail}.`,
    },
  },
} as const;
