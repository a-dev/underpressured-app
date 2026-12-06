export const layout = {
  skipLink: "Aller au contenu",
  lastUpdated: "Dernière mise à jour : {date}",
  socialImageAlt:
    "Icône de l’app Underpressured avec le texte en anglais « Compress, convert, and resize images on Mac. Process a folder of images together. »",
} as const;

export const header = {
  languageLabel: "Langue",
} as const;

export const footer = {
  label: "Pied de page",
  links: [
    { href: "/help", label: "Aide", hint: "Guides et réponses" },
    { href: "/compare", label: "Comparatif", hint: "Face aux autres apps" },
    { href: "/benchmarks", label: "Mesures", hint: "Vitesse et taille" },
    { href: "/support", label: "Assistance", hint: "Écrire au développeur" },
    {
      href: "/privacy",
      label: "Confidentialité",
      hint: "Ce qui reste sur votre Mac",
    },
  ],
  license: "Licence MIT, 2026",
  builtBy: "créé par",
} as const;

export const notFound = {
  title: "Underpressured, page introuvable",
  heading: "Cette page n’existe pas.",
  text: "Le lien est peut-être périmé, ou l’adresse contient une erreur. Revenez à l’accueil pour voir Underpressured et ses mesures.",
  navLabel: "Page introuvable",
  home: "Retour à Underpressured",
  support: "Contacter l’assistance",
} as const;
