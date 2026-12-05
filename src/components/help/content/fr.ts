import { siteConfig } from "../../../shared/config/site";
import type { Section } from "./types";

export const meta = {
  title: "Aide Underpressured : préréglages, formats et emplacement des fichiers",
  description:
    "Comment utiliser Underpressured sur Mac : préréglages, Remplacer les originaux et Exporter des copies, formats pris en charge, résultats, réglages, raccourcis et signification de chaque message.",
  socialTitle: "Aide Underpressured",
  socialDescription:
    "Découvrez comment Underpressured compresse, convertit et redimensionne les images sur votre Mac, et que faire quand une image est ignorée ou échoue.",
} as const;

export const intro = {
  title: "Aide Underpressured",
  whatsNew: {
    text: `Nouveautés de la version ${siteConfig.currentVersion} →`,
    href: "/#whats-new",
  },
  navLabel: "Rubriques d’aide",
  pendingScreenshot: "Capture d’écran à venir :",
} as const;

export const sections: readonly Section[] = [
  {
    id: "how-it-works",
    title: "Fonctionnement",
    blocks: [
      {
        type: "p",
        text: "Choisissez un préréglage et l’endroit où enregistrer les résultats, puis déposez des images ou des dossiers sur la fenêtre. Underpressured parcourt les dossiers, ignore ce qu’il ne sait pas lire et traite plusieurs images à la fois, dans une limite de mémoire fixe. Vous pouvez continuer à déposer des fichiers pendant le traitement.",
      },
      {
        type: "shot",
        name: "04-processing",
        alt: "La fenêtre d’Underpressured pendant un lot. JPEG équilibré et Exporter des copies sont sélectionnés, et chaque photo terminée affiche son ancienne taille, sa nouvelle taille et le pourcentage gagné. Le pied de fenêtre indique 11 sur 19, 13,8 Mo économisés.",
      },
      { type: "p", text: "Il y a plusieurs façons d’ajouter des images :" },
      {
        type: "list",
        items: [
          "Déposez des fichiers ou des dossiers sur la fenêtre, ou sur l’icône de l’app dans le Dock.",
          "Cliquez dans la fenêtre vide, ou choisissez Fichier > Ouvrir… (<kbd>⌘O</kbd>).",
          "Dans le Finder, cliquez sur une image en maintenant la touche Contrôle enfoncée, puis choisissez Ouvrir avec > Underpressured.",
        ],
      },
      {
        type: "p",
        text: "Chaque dépôt forme un lot. Un lot garde le préréglage et la destination sélectionnés au moment où vous l’avez ajouté. Vous pouvez donc déposer un dossier avec Web, passer à Petit et déposer le dossier suivant pendant que le premier est encore en cours.",
      },
      {
        type: "p",
        text: "Dans un dossier déposé, l’app ignore les fichiers masqués, les liens symboliques et les paquets, comme les bundles d’apps. Elle ignore aussi les fichiers qui ne sont pas des images et les compte dans le récapitulatif. Un fichier masqué que vous déposez seul est traité. Si un fichier est déjà en attente ou en cours de traitement, le second exemplaire est ignoré avec le message « Déjà dans la file d’attente ».",
      },
      {
        type: "p",
        text: "Pendant le traitement, l’app empêche votre Mac de se mettre en veille par inactivité.",
      },
      { type: "h3", text: "Annuler et quitter" },
      {
        type: "p",
        text: "Cliquez sur Annuler dans le pied de fenêtre ou appuyez sur <kbd>⌘.</kbd> pour arrêter toute la file d’attente, y compris l’analyse d’un dossier en cours. Les images déjà terminées gardent leur résultat. Une image en cours d’enregistrement finit d’être enregistrée. L’app supprime les fichiers temporaires à moitié écrits.",
      },
      {
        type: "p",
        text: "Fermer la fenêtre quitte l’app. Si des images sont encore en cours de traitement, l’app vous demande d’abord confirmation. <kbd>Retour</kbd> choisit Annuler et quitter, et <kbd>Échap</kbd> la laisse continuer.",
      },
    ],
  },
  {
    id: "presets",
    title: "Préréglages",
    blocks: [
      {
        type: "p",
        text: "Un préréglage est un ensemble nommé de réglages de traitement. Les badges en haut de la fenêtre sont vos préréglages, et le bleu est le préréglage actif. Chaque préréglage enregistre ces réglages :",
      },
      {
        type: "list",
        items: [
          "Format de sortie. Original garde le JPEG en JPEG et le PNG en PNG. JPEG et PNG convertissent toutes les images dans ce format.",
          "Qualité, de 0 à 100. Une qualité élevée conserve plus de détails, une qualité plus faible produit des fichiers plus légers.",
          "Sans perte, qui ignore la qualité et préserve les données de l’image quand le format le permet.",
          "Une règle de redimensionnement qui limite la largeur, la hauteur ou le grand côté.",
          "Conserver les métadonnées, qui garde les données EXIF, GPS, IPTC et XMP. Sans cette option, l’app les supprime.",
        ],
      },
      {
        type: "p",
        text: "La destination ne fait pas partie d’un préréglage. Vous la réglez une fois dans la barre sous les préréglages, comme l’explique [Emplacement des fichiers](#where-files-go).",
      },
      {
        type: "shot",
        name: "03-preset-popover",
        alt: "L’éditeur du préréglage Captures d’écran PNG : nom, Format de sortie sur PNG, curseur Qualité à 70, case Sans perte, Règle de redimensionnement sur Aucun, Conserver les métadonnées coché, et boutons Dupliquer et Supprimer.",
      },
      { type: "h3", text: "Préréglages de départ" },
      {
        type: "p",
        text: "L’app est fournie avec quatre préréglages, et JPEG équilibré est actif à la première ouverture.",
      },
      {
        type: "table",
        table: {
          caption: "Préréglages de départ",
          columns: ["Préréglage", "Qualité", "Grand côté", "Sortie", "Métadonnées"],
          rows: [
            ["JPEG équilibré", "80", "Sans limite", "JPEG", "Supprimées"],
            ["Web", "80", "2048 px", "Original", "Supprimées"],
            ["Petit", "60", "1080 px", "Original", "Supprimées"],
            ["Captures d’écran PNG", "70", "Sans limite", "PNG", "Conservées"],
          ],
        },
      },
      {
        type: "p",
        text: "Web et Petit utilisent Original : ils n’acceptent donc que les fichiers JPEG et PNG. Pour le HEIC, le WebP et les autres formats, utilisez JPEG équilibré ou Captures d’écran PNG, ou réglez le format de sortie d’un préréglage sur JPEG ou PNG.",
      },
      { type: "h3", text: "Modifier et organiser les préréglages" },
      {
        type: "list",
        items: [
          "Cliquez sur un préréglage pour l’activer. Cliquez de nouveau sur le préréglage actif, ou choisissez Préréglages > Modifier le préréglage actif…, pour ouvrir son éditeur. Les modifications s’appliquent immédiatement.",
          "Cliquez sur <kbd>+</kbd> pour copier le préréglage actif. La copie devient active : vous pouvez la renommer et modifier ses réglages.",
          "Utilisez Dupliquer et Supprimer en bas de l’éditeur.",
          "Faites glisser un préréglage vers une nouvelle position, ou choisissez Déplacer plus haut ou Déplacer plus bas dans son menu contextuel ou dans le menu Préréglages.",
          "Appuyez sur <kbd>⌘1</kbd> à <kbd>⌘9</kbd> pour passer à l’un des neuf premiers préréglages.",
        ],
      },
      {
        type: "p",
        text: "Vous pouvez garder jusqu’à 20 préréglages, et deux d’entre eux peuvent porter le même nom. L’app en conserve toujours au moins un. Modifier un préréglage ne change rien aux images déjà dans la file d’attente.",
      },
      {
        type: "p",
        text: "Annuler (<kbd>⌘Z</kbd>) et Rétablir (<kbd>⇧⌘Z</kbd>) couvrent toutes les modifications de préréglages : ajout, duplication, suppression, déplacement et changement d’un réglage. Un mouvement du curseur Qualité compte pour une étape. L’historique d’annulation dure jusqu’à ce que vous quittiez l’app.",
      },
      {
        type: "p",
        text: "Pour revenir aux quatre préréglages de départ, ouvrez Réglages > Général et cliquez sur Réinitialiser les préréglages…. Vos propres préréglages sont alors supprimés, et c’est irréversible.",
      },
      { type: "h3", text: "Redimensionnement" },
      {
        type: "p",
        text: "Choisissez Largeur maximale, Hauteur maximale ou Grand côté maximal, et saisissez une limite en pixels. Les images gardent leurs proportions et ne sont jamais agrandies : une petite image passe à sa taille d’origine. La ligne affiche les anciennes et les nouvelles dimensions.",
      },
      { type: "h3", text: "Ce que fait Sans perte" },
      {
        type: "list",
        items: [
          "Un PNG conserve chaque pixel. Seul le fichier devient plus léger.",
          "Un JPEG qui n’est pas redimensionné est réécrit sans être décodé : ses données d’image restent strictement identiques.",
          "Un JPEG redimensionné, ou une image convertie en JPEG, ne peut pas rester strictement identique. L’app l’enregistre avec une qualité visuellement sans perte et l’indique sur sa ligne.",
          "Le JPEG ne gère pas la transparence : les zones transparentes deviennent blanches malgré tout.",
        ],
      },
    ],
  },
  {
    id: "where-files-go",
    title: "Emplacement des fichiers",
    blocks: [
      {
        type: "p",
        text: "La barre sous les préréglages bascule entre Remplacer les originaux et Exporter des copies. Un changement s’applique aux images que vous ajoutez ensuite, pas à celles déjà dans la file d’attente.",
      },
      {
        type: "shot",
        name: "09-replace-originals",
        alt: "Remplacer les originaux est sélectionné dans la barre sous les préréglages, et la case Placer l’original dans la corbeille est cochée.",
      },
      { type: "h3", text: "Remplacer les originaux" },
      {
        type: "p",
        text: "L’image compressée est enregistrée à la place de l’original, sous le même nom. Activez Placer l’original dans la corbeille si vous préférez garder les originaux dans la corbeille plutôt que de les écraser. Certains disques réseau et disques externes n’ont pas de corbeille. Dans ce cas, l’image échoue avec « Aucune corbeille sur ce volume », et l’original reste à sa place.",
      },
      {
        type: "p",
        text: "Quand un préréglage convertit le format, l’app enregistre `photo.jpg` à côté de `photo.heic`, puis supprime `photo.heic` ou le place dans la corbeille.",
      },
      { type: "h3", text: "Exporter des copies" },
      {
        type: "p",
        text: "Les originaux restent tels quels, et les résultats vont dans un dossier d’exportation de votre choix. Un dossier déposé y garde ses sous-dossiers. Les fichiers déposés seuls vont à la racine du dossier d’exportation. L’app ne parcourt pas le dossier d’exportation, même s’il se trouve dans un dossier que vous déposez.",
      },
      {
        type: "p",
        text: "Le bouton de dossier à côté d’Exporter des copies ouvre un menu avec Choisir un autre dossier…, Afficher dans le Finder et Oublier le dossier. Oublier le dossier repasse en mode Remplacer les originaux. Si le dossier d’exportation est sur un disque déconnecté, les images échouent avec « Dossier d’exportation indisponible ». Reconnectez le disque ou choisissez un autre dossier.",
      },
      {
        type: "shot",
        name: "11-export-folder-menu",
        alt: "La fenêtre d’Underpressured avec JPEG équilibré et Exporter des copies sélectionnés. Le menu Dossier d’exportation : Optimized est ouvert et propose Choisir un autre dossier…, Afficher dans le Finder et Oublier le dossier.",
      },
      {
        type: "p",
        text: "Si le dossier d’exportation contient déjà un fichier du même nom, le nouveau fichier reçoit un numéro, comme `photo-2.jpg`. L’app n’écrase qu’un fichier qu’elle a elle-même exporté auparavant et qui n’a pas changé, jamais l’un de vos autres fichiers.",
      },
      {
        type: "p",
        text: "Une image qui ne peut pas être plus légère est quand même copiée telle quelle dans le dossier d’exportation, pour que le dossier soit complet. Les fichiers non pris en charge ne sont pas copiés.",
      },
      { type: "h3", text: "Comment les fichiers sont enregistrés" },
      {
        type: "p",
        text: "L’app écrit d’abord chaque résultat dans un fichier temporaire. Juste avant l’enregistrement, elle vérifie que l’original n’a pas changé depuis le début du traitement. Si une autre app a modifié l’original entre-temps, l’image échoue avec « Le fichier a changé pendant le traitement », et les deux fichiers restent tels quels. Les fichiers enregistrés gardent les dates, les tags du Finder et les autorisations de l’original.",
      },
      { type: "h3", text: "Accès aux dossiers dans la version Mac App Store" },
      {
        type: "p",
        text: "La version Mac App Store tourne dans le bac à sable (sandbox) de macOS. Quand vous déposez un seul fichier, macOS autorise l’app à modifier ce fichier, mais pas à créer de nouveaux fichiers dans son dossier. Une conversion, par exemple de HEIC en JPEG, crée un nouveau fichier : l’app demande donc d’abord l’accès au dossier. Cliquez sur Autoriser l’accès. Si vous annulez, les conversions dans ce dossier échouent avec « Aucune autorisation d’accès à ce fichier ou dossier ».",
      },
      {
        type: "p",
        text: "L’app ne demande rien quand vous déposez un dossier entier, quand vous utilisez Exporter des copies ou quand le format ne change pas. Elle ne demande l’accès au dossier d’exportation qu’une fois, si elle ne peut pas écrire dans le dossier utilisé précédemment, par exemple après être passée de la version GitHub à celle du Mac App Store.",
      },
      {
        type: "shot",
        name: "12-grant-access",
        alt: "Un panneau de dossier qui indique « Pour enregistrer les images converties à côté des originaux, Underpressured a besoin d’accéder à « Trip photos ». » Il montre trois fichiers HEIC dans le dossier Trip photos, avec les boutons Annuler et Autoriser l’accès.",
      },
    ],
  },
  {
    id: "formats",
    title: "Formats et codecs",
    blocks: [
      {
        type: "p",
        text: "Underpressured lit sept formats et enregistre en JPEG ou en PNG. Le résultat dépend du format de sortie du préréglage :",
      },
      {
        type: "table",
        table: {
          caption: "Format de sortie selon le format d’entrée",
          columns: ["Vous déposez", "Original", "JPEG", "PNG"],
          rows: [
            ["JPEG", "JPEG", "JPEG", "PNG"],
            ["PNG", "PNG", "JPEG, les zones transparentes deviennent blanches", "PNG"],
            [
              "HEIC, WebP, TIFF, AVIF, JPEG XL",
              "Ignoré, avec une suggestion de conversion",
              "JPEG",
              "PNG",
            ],
          ],
        },
      },
      {
        type: "p",
        text: "Avec Original, une image HEIC ou WebP est ignorée avec un message comme « Impossible d’écrire au format HEIC pour l’instant. Choisissez JPEG ou PNG pour convertir l’image ». Choisissez un préréglage qui enregistre en JPEG ou en PNG, puis déposez de nouveau l’image.",
      },
      {
        type: "shot",
        name: "13-conversion-hint",
        alt: "La liste des fichiers avec le préréglage Web, qui conserve le format d’origine. Trois photos HEIC sont marquées Ignorée, chacune avec une indication pour choisir JPEG ou PNG afin de les convertir.",
      },
      {
        type: "p",
        text: "Le GIF, les fichiers RAW d’appareils photo, les images animées et les TIFF multipages ne sont pas pris en charge. Ils apparaissent comme ignorés, avec la raison sur la ligne.",
      },
      {
        type: "p",
        text: "Un fichier converti reçoit l’extension `.jpg` ou `.png`. Avec Original, l’extension ne change pas : `IMG_0042.JPG` garde ses majuscules.",
      },
      { type: "h3", text: "Codecs" },
      {
        type: "list",
        items: [
          "Les fichiers JPEG sont enregistrés avec [jpegli], un encodeur JPEG de Google. Il écrit des JPEG progressifs à la qualité du préréglage.",
          "Le PNG avec perte utilise quantizr pour réduire le nombre de couleurs. L’app ne garde la version réduite que si elle reste au-dessus d’un seuil de qualité fixé par le réglage Qualité. Sinon, le PNG garde toutes ses couleurs, et la ligne indique « toutes les couleurs conservées ». À partir d’une qualité de 98, la sortie PNG est sans perte.",
          "Le PNG sans perte utilise [oxipng], qui allège le fichier sans modifier aucun pixel.",
          "Le redimensionnement utilise vImage d’Apple avec un filtre Lanczos en lumière linéaire.",
        ],
      },
      {
        type: "p",
        text: "La [page des mesures](/benchmarks) compare ces codecs à ImageIO d’Apple sur de vraies photos et captures d’écran.",
      },
      { type: "h3", text: "Couleur et métadonnées" },
      {
        type: "p",
        text: "L’app conserve le profil colorimétrique de chaque image. Quand elle réencode une image CMJN, elle la convertit en sRGB. Seul le PNG sans perte garde 16 bits par canal de couleur. Les cartes de gain HDR sont supprimées, et la ligne affiche « HDR supprimé ».",
      },
      {
        type: "p",
        text: "Les photos restent à l’endroit, que vous gardiez les métadonnées ou non. Quand l’app modifie les pixels, elle les fait pivoter selon la balise d’orientation de l’appareil photo.",
      },
    ],
  },
  {
    id: "results",
    title: "Résultats et aperçus",
    blocks: [
      {
        type: "p",
        text: "Chaque ligne affiche un aperçu, le nom du fichier et son dossier, la taille avant et après, et la variation en pourcentage. La plupart des lignes affichent un nombre négatif : c’est la part de la taille d’origine que vous avez gagnée. Un nombre positif signifie que le fichier a grossi, ce qui peut arriver lors d’une conversion ou d’un redimensionnement.",
      },
      {
        type: "shot",
        name: "07-missing-output",
        alt: "Les résultats d’un dossier de photos de voyage. Chaque ligne a une vignette, la taille avant et après, et le pourcentage gagné. Une ligne porte une icône d’information grise, car son fichier a été déplacé.",
      },
      {
        type: "p",
        text: "Tant que l’aperçu n’est pas prêt, l’emplacement en début de ligne indique l’état :",
      },
      {
        type: "table",
        table: {
          caption: "Icônes d’état des lignes",
          columns: ["Icône", "Signification"],
          rows: [
            ["Horloge", "En attente"],
            ["Indicateur d’activité", "En cours"],
            ["Vignette", "Optimisée"],
            ["Vignette estompée", "Ignorée, déjà optimisée avec ces réglages"],
            ["Cercle gris", "Ignorée pour une autre raison, ou annulée"],
            ["Alerte orange", "Échec. La raison figure à droite de la ligne."],
            [
              "Icône d’information grise",
              "Le fichier enregistré a été déplacé ou supprimé après le traitement.",
            ],
          ],
        },
      },
      {
        type: "p",
        text: "Pour désactiver les aperçus, ouvrez Réglages > Général et désactivez Afficher les aperçus dans la liste des fichiers.",
      },
      { type: "h3", text: "Récapitulatif et filtres" },
      {
        type: "p",
        text: "Une fois la file d’attente terminée, le pied de fenêtre affiche le nombre d’images et l’espace total économisé. Cliquez sur Optimisées, Ignorées, Échecs ou Annulées pour n’afficher que ces lignes.",
      },
      {
        type: "shot",
        name: "08-filter-failed",
        alt: "La liste des fichiers filtrée sur les échecs. Une seule ligne, damaged.jpg, affiche une alerte orange et la raison de l’échec.",
      },
      { type: "h3", text: "Ouvrir, Quick Look et Afficher dans le Finder" },
      {
        type: "list",
        items: [
          "Appuyez sur <kbd>Espace</kbd> pour voir les fichiers sélectionnés dans Quick Look. Les touches fléchées parcourent la liste tant que Quick Look est ouvert.",
          "Appuyez sur <kbd>Retour</kbd> ou double-cliquez pour ouvrir les fichiers.",
          "Cliquez sur une ligne en maintenant la touche Contrôle enfoncée, puis choisissez Afficher dans le Finder.",
        ],
      },
      {
        type: "p",
        text: "Ces commandes utilisent le fichier compressé. Pour une image ignorée, elles utilisent la copie exportée ou l’original. Cliquez en maintenant <kbd>⌘</kbd> ou <kbd>⇧</kbd> pour sélectionner plusieurs lignes.",
      },
      { type: "h3", text: "Déjà optimale et déjà optimisée" },
      {
        type: "p",
        text: "Si le fichier compressé n’est pas plus léger et que le format et les dimensions ne changent pas, l’app garde l’original et marque la ligne « Déjà optimale ».",
      },
      {
        type: "p",
        text: "Chaque fichier enregistré par l’app reçoit une marque d’optimisation qui retient les réglages utilisés. Si vous déposez de nouveau le même fichier avec les mêmes réglages, l’app l’ignore avec « Déjà optimisée avec ces réglages ». Si le fichier a changé depuis, ou si vous utilisez d’autres réglages, l’app le traite de nouveau.",
      },
      { type: "h3", text: "Effacer" },
      {
        type: "p",
        text: "Effacer vide la liste quand aucun traitement n’est en cours. Cela ne modifie aucun fichier, et c’est irréversible.",
      },
    ],
  },
  {
    id: "settings",
    title: "Réglages",
    blocks: [
      {
        type: "p",
        text: "Choisissez Underpressured > Réglages… ou appuyez sur <kbd>⌘,</kbd>.",
      },
      {
        type: "shot",
        name: "10-settings-general",
        alt: "Réglages, onglet Général : une note sur la langue, trois interrupteurs pour les notifications et l’interrupteur Afficher les aperçus dans la liste des fichiers.",
      },
      { type: "h3", text: "Général" },
      {
        type: "list",
        items: [
          "Notifier à la fin du traitement envoie une notification quand tout ce que vous avez ajouté est terminé. macOS demande l’autorisation la première fois. Si les notifications sont bloquées, l’app affiche un bouton qui ouvre Réglages Système.",
          "Notifier uniquement lorsque Underpressured est en arrière-plan est activé par défaut. Désactivez-le pour recevoir une notification même quand l’app est au premier plan.",
          "Faire rebondir l’icône du Dock à la fin du traitement est désactivé par défaut. L’icône rebondit une fois, et seulement si l’app est en arrière-plan. Cela fonctionne que les notifications soient activées ou non.",
          "Afficher les aperçus dans la liste des fichiers est activé par défaut.",
          "Réinitialiser les préréglages… remplace tous les préréglages par les quatre préréglages de départ.",
        ],
      },
      {
        type: "p",
        text: "Une notification arrive une fois par session de traitement. Une session dure jusqu’à ce que tout ce que vous avez ajouté soit terminé : plusieurs dépôts à la suite donnent donc une seule notification. La version GitHub a aussi une section Mises à jour dans cet onglet.",
      },
      { type: "h3", text: "Assistance" },
      {
        type: "p",
        text: "L’onglet Assistance renvoie vers ce site, l’e-mail d’assistance, les issues GitHub, les contributions aux traductions et la politique de confidentialité.",
      },
      {
        type: "shot",
        name: "14-settings-support",
        alt: "Réglages, onglet Assistance. Sous Obtenir de l’aide : Documentation (underpressured.app), E-mail (support@underpressured.app), Signaler un problème sur GitHub…, une note sur les traductions avec Contribuer à la traduction…, et Politique de confidentialité.",
      },
    ],
  },
  {
    id: "privacy-and-updates",
    title: "Confidentialité et mises à jour",
    blocks: [
      {
        type: "p",
        text: "Underpressured traite chaque image sur votre Mac. Il n’envoie aucune image en ligne, ne demande pas de compte et ne collecte aucune statistique d’usage. La [politique de confidentialité](/privacy) donne les détails.",
      },
      { type: "h3", text: "Mac App Store ou GitHub" },
      {
        type: "p",
        text: "Les deux versions ont les mêmes fonctions. La version Mac App Store tourne dans le bac à sable : elle demande donc parfois l’accès à un dossier, et elle se met à jour via l’App Store. La version GitHub se met à jour toute seule.",
      },
      {
        type: "p",
        text: "À sa première ouverture, la version Mac App Store reprend les préréglages et les réglages de la version GitHub. Ensuite, la version GitHub démarre avec les réglages par défaut. Choisissez de nouveau votre dossier d’exportation dans la version Mac App Store pour qu’elle puisse y écrire.",
      },
      { type: "h3", text: "Mises à jour de la version GitHub" },
      {
        type: "p",
        text: "L’app ne recherche des mises à jour que si vous autorisez la recherche automatique, ou quand vous choisissez Underpressured > Rechercher des mises à jour…. Elle lit un flux sur GitHub Pages et télécharge depuis GitHub Releases. Elle demande toujours avant d’installer. Si des images sont en cours de traitement, elle attend que la file d’attente soit vide pour installer et redémarrer.",
      },
      {
        type: "shot",
        name: "15-settings-updates",
        alt: "Réglages, onglet Général dans la version GitHub, défilé jusqu’en bas. Sous Liste des fichiers et Préréglages, la section Mises à jour a l’option Rechercher automatiquement les mises à jour activée et un bouton Rechercher des mises à jour….",
      },
    ],
  },
  {
    id: "languages",
    title: "Langues",
    blocks: [
      {
        type: "p",
        text: "Underpressured est disponible en anglais, espagnol, portugais (Brésil), allemand, français, arabe, japonais et chinois simplifié. Il utilise la langue de votre Mac, et l’anglais par défaut.",
      },
      {
        type: "p",
        text: "Pour utiliser une autre langue uniquement dans Underpressured :",
      },
      {
        type: "list",
        items: [
          "Ouvrez le menu Pomme > Réglages Système > Général > Langue et région.",
          "Sous Applications, cliquez sur <kbd>+</kbd>, puis choisissez Underpressured et une langue.",
          "Quittez puis rouvrez Underpressured si la langue ne change pas tout de suite.",
        ],
      },
      {
        type: "p",
        text: "L’app n’a pas de réglage de langue à elle. Réglages > Général indique la langue choisie par macOS. Les noms des préréglages de départ suivent la langue, mais les préréglages que vous avez créés ou renommés gardent leur nom.",
      },
      {
        type: "p",
        text: "Les traductions ont été rédigées avec des outils d’IA et n’ont pas encore été relues par des locuteurs natifs. Si un mot vous semble faux, ouvrez Réglages > Assistance et cliquez sur Contribuer à la traduction….",
      },
    ],
  },
  {
    id: "shortcuts",
    title: "Raccourcis clavier",
    blocks: [
      {
        type: "table",
        table: {
          caption: "Raccourcis clavier",
          columns: ["Raccourci", "Action"],
          rows: [
            ["<kbd>⌘O</kbd>", "Choisir des fichiers ou des dossiers"],
            ["<kbd>⌘1</kbd> à <kbd>⌘9</kbd>", "Passer à l’un des neuf premiers préréglages"],
            ["<kbd>⌘Z</kbd>", "Annuler une modification de préréglage"],
            ["<kbd>⇧⌘Z</kbd>", "Rétablir une modification de préréglage"],
            ["<kbd>⌘.</kbd>", "Annuler la file d’attente"],
            ["<kbd>Espace</kbd>", "Afficher les fichiers sélectionnés dans Quick Look"],
            ["<kbd>Retour</kbd>", "Ouvrir les fichiers sélectionnés"],
            ["<kbd>↑</kbd> <kbd>↓</kbd>", "Parcourir la liste des fichiers"],
            ["<kbd>⌘,</kbd>", "Ouvrir les réglages"],
            ["<kbd>⌘?</kbd>", "Ouvrir l’Aide Underpressured"],
          ],
        },
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Dépannage",
    blocks: [
      {
        type: "p",
        text: "Quand une image est ignorée ou échoue, sa ligne explique pourquoi. Filtrez la liste sur Ignorées ou Échecs pour n’afficher que ces lignes.",
      },
      {
        type: "table",
        table: {
          caption: "Messages et solutions",
          cellWrap: "wrap",
          columns: ["Message", "Que faire"],
          rows: [
            [
              "Déjà dans la file d’attente",
              "Le même fichier est déjà en attente ou en cours de traitement. Rien à faire.",
            ],
            [
              "Déjà optimale",
              "Impossible d’obtenir un fichier plus léger avec ces réglages : l’original est conservé. Essayez une qualité plus basse ou une règle de redimensionnement.",
            ],
            [
              "Déjà optimisée avec ces réglages",
              "Underpressured a déjà enregistré ce fichier avec les mêmes réglages. Modifiez le préréglage pour le traiter de nouveau.",
            ],
            [
              "Impossible d’écrire au format HEIC pour l’instant. Choisissez JPEG ou PNG pour convertir l’image",
              "Le préréglage utilise Original. Choisissez un préréglage qui enregistre en JPEG ou en PNG.",
            ],
            [
              "Non pris en charge : GIF",
              "Le GIF, le RAW, les images animées et les TIFF multipages ne sont pas pris en charge.",
            ],
            [
              "Impossible de lire cette image",
              "macOS n’arrive pas à décoder le fichier. Il est peut-être endommagé. Essayez de l’ouvrir dans Aperçu.",
            ],
            [
              "Le fichier a changé pendant le traitement",
              "Une autre app a modifié l’original. Déposez-le de nouveau quand cette app a terminé.",
            ],
            [
              "Le fichier ou le dossier n’existe plus",
              "Le fichier a été déplacé ou supprimé avant d’être traité.",
            ],
            [
              "Dossier d’exportation indisponible",
              "Le dossier d’exportation est introuvable, ou son disque est déconnecté. Reconnectez-le ou choisissez un autre dossier.",
            ],
            [
              "Aucune autorisation d’accès à ce fichier ou dossier",
              "Dans la version Mac App Store, déposez le dossier plutôt que le fichier, ou cliquez sur Autoriser l’accès quand l’app le demande. Sinon, vérifiez les autorisations du fichier dans le Finder.",
            ],
            [
              "Aucune corbeille sur ce volume",
              "Ce disque n’a pas de corbeille. Désactivez Placer l’original dans la corbeille, ou utilisez Exporter des copies.",
            ],
            [
              "Espace disque insuffisant",
              "Libérez de l’espace sur le disque de destination et déposez de nouveau les fichiers.",
            ],
            [
              "Fichier de sortie enregistré ; impossible de supprimer l’original",
              "Le fichier converti est enregistré, mais l’original est toujours là. Supprimez-le vous-même.",
            ],
            [
              "Impossible de conserver la qualité JPEG sans perte",
              "Réessayez. Si le problème persiste, désactivez Sans perte.",
            ],
            [
              "Impossible d’encoder cette image (erreur de codec)",
              "Réessayez. Si le problème persiste, envoyez l’image à l’assistance.",
            ],
          ],
        },
      },
      { type: "h3", text: "Un fichier a grossi" },
      {
        type: "p",
        text: "L’app ne garde automatiquement l’original que si le format et les dimensions ne changent pas. Une conversion, par exemple d’un petit PNG en JPEG ou d’un HEIC en PNG, peut produire un fichier plus lourd ; la ligne affiche alors un pourcentage positif. Essayez l’autre format de sortie, ou utilisez Exporter des copies pour garder l’original.",
      },
      { type: "h3", text: "Certains fichiers n’apparaissent pas" },
      {
        type: "p",
        text: "Dans un dossier déposé, les fichiers qui ne sont pas des images, les fichiers masqués et les liens symboliques sont volontairement écartés. Le récapitulatif compte les fichiers ignorés. Si l’app n’a pas pu ouvrir un élément déposé, le pied de fenêtre affiche « Certains chemins n’ont pas pu être lus ». Cliquez dessus pour voir lesquels, et pourquoi.",
      },
      { type: "h3", text: "Toujours bloqué ?" },
      {
        type: "p",
        text: `Écrivez à [${siteConfig.supportEmail}](${siteConfig.supportMailto}), utilisez le [formulaire d’assistance](/support) ou [ouvrez une issue sur GitHub](${siteConfig.urls.githubIssues}). Indiquez vos versions de macOS et de l’app, le préréglage et le message exact.`,
      },
    ],
  },
];
