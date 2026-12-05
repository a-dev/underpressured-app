import { referenceLinks } from "../../../shared/config/links";
import { siteConfig } from "../../../shared/config/site";
import type { PrivacySection } from "./types";

export const meta = {
  title: "Politique de confidentialité d’Underpressured",
  description:
    "Underpressured ne collecte aucune donnée personnelle. Vos images restent sur votre Mac. Découvrez comment l’app traite les fichiers, les mises à jour, les rapports de plantage et les e-mails d’assistance.",
} as const;

export const page = {
  title: "Politique de confidentialité",
  updated: {
    iso: "2026-10-29",
    label: "Dernière mise à jour : 29 octobre 2026",
  },
  intro:
    "Underpressured est une app Mac qui compresse, redimensionne et convertit des images. Cette politique couvre les deux versions de l’app : celle du Mac App Store et celle que vous téléchargez sur GitHub ou installez avec Homebrew. Elle couvre aussi les messages que vous envoyez à l’assistance.",
} as const;

export const sections: readonly PrivacySection[] = [
  {
    id: "the-short-version",
    title: "En bref",
    paragraphs: [
      "Underpressured ne collecte aucune donnée personnelle. Vos images ne quittent jamais votre Mac. L’app n’a ni statistiques d’usage, ni publicité, ni pistage, ni compte.",
    ],
  },
  {
    id: "your-images-and-files",
    title: "Vos images et vos fichiers",
    paragraphs: [
      "Tout le traitement des images se fait sur votre Mac. L’app n’envoie jamais d’images, de noms de fichiers, de noms de dossiers ni de métadonnées d’images.",
      "L’app n’ouvre que les fichiers et dossiers que vous lui confiez : en les déposant sur la fenêtre ou sur l’icône du Dock, en les choisissant dans la fenêtre d’ouverture ou avec Ouvrir avec dans le Finder. Elle n’écrit les résultats qu’à côté de ces fichiers ou dans un dossier d’exportation que vous choisissez.",
      "Si l’option **Conserver les métadonnées** est activée dans un préréglage, les fichiers de sortie gardent leurs métadonnées, comme les données EXIF, la position GPS, IPTC et XMP. Désactivez-la pour retirer ces métadonnées, position comprise, des fichiers que l’app écrit. C’est important si vous publiez des images.",
    ],
  },
  {
    id: "data-stored-on-your-mac",
    title: "Données stockées sur votre Mac",
    paragraphs: [
      "L’app enregistre vos préréglages, votre choix de destination, le dossier d’exportation sélectionné et votre préférence de mise à jour dans ses préférences locales. Ces données restent sur votre Mac. Supprimer l’app et ses préférences les efface.",
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    paragraphs: [
      "Si vous autorisez les notifications, l’app affiche une notification locale quand un lot se termine en arrière-plan. La notification est créée sur votre Mac et ne passe par aucun serveur.",
    ],
  },
  {
    id: "network-connections",
    title: "Connexions réseau",
    paragraphs: [
      "**Version Mac App Store :** l’app n’établit aucune connexion réseau. Les mises à jour passent par le Mac App Store.",
      `**Version GitHub et Homebrew :** l’app ne se connecte à Internet que pour rechercher des mises à jour, et seulement si vous activez la recherche automatique ou choisissez vous-même **Rechercher des mises à jour…**. Une recherche télécharge un fichier depuis GitHub Pages (\`a-dev.github.io\`). Si vous installez une mise à jour, l’app la télécharge depuis GitHub Releases. Ces requêtes contiennent le nom et la version de l’app ainsi que la version de macOS, dans l’en-tête standard de la requête. L’app n’envoie aucune autre information sur vous, votre Mac ou vos fichiers. GitHub reçoit votre adresse IP, comme pour toute requête web. Voir la [déclaration de confidentialité de GitHub](${referenceLinks["GitHub Privacy Statement"]}).`,
    ],
  },
  {
    id: "crash-reports",
    title: "Rapports de plantage",
    paragraphs: [
      "L’app n’a pas de système de rapport de plantage à elle. Si vous avez activé **Partager avec les développeurs d’apps** dans macOS (Réglages Système > Confidentialité et sécurité > Analyse et améliorations), Apple peut nous transmettre des rapports de plantage. Apple en retire d’abord les informations d’identification. Ce réglage se gère dans macOS.",
    ],
  },
  {
    id: "email-and-support",
    title: "E-mail et assistance",
    paragraphs: [
      `Si vous nous écrivez par e-mail, via le formulaire d’assistance ou dans une issue GitHub, nous recevons ce que vous envoyez, comme votre adresse e-mail, votre nom et votre message. Nous nous en servons uniquement pour vous répondre et améliorer l’app. Nous ne le vendons pas et ne le partageons avec personne. Le formulaire d’assistance nous transmet votre message via [Web3Forms](${referenceLinks["Web3Forms Privacy"]}), qui le livre par e-mail. Vous pouvez nous demander à tout moment de supprimer vos messages. Les issues GitHub sont publiques et relèvent des conditions d’utilisation de GitHub.`,
    ],
  },
  {
    id: "children",
    title: "Enfants",
    paragraphs: ["L’app ne collecte de données sur personne, enfants compris."],
  },
  {
    id: "your-rights",
    title: "Vos droits",
    paragraphs: [
      `Comme l’app ne collecte aucune donnée personnelle, nous ne détenons aucune donnée vous concernant, hormis les messages envoyés à l’assistance. Selon votre lieu de résidence (par exemple au titre du RGPD dans l’UE et au Royaume-Uni, ou du CCPA en Californie), vous pouvez demander à consulter ou à supprimer ces données. Écrivez à [${siteConfig.supportEmail}](${siteConfig.supportMailto}).`,
    ],
  },
  {
    id: "changes",
    title: "Modifications",
    paragraphs: [
      "Si cette politique change, nous mettrons à jour cette page et la date en haut. Les changements qui touchent à la façon dont l’app traite les données figureront aussi dans les notes de version.",
    ],
  },
  {
    id: "creator",
    title: "Auteur",
    paragraphs: ["Underpressured est développé par [a-dev]."],
  },
];
