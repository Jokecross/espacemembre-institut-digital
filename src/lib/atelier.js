/* Le parcours « Construis ton outil Prisme en 7 jours » : jour 0 (l'appel de
   lancement) + 7 jours. Chaque jour, l'élève colle un prompt dans son app
   Base44 et construit une page de son outil de travail : ses produits, leur
   note et son coach, sa rentabilité, ses pages produit, ses campagnes, le
   suivi de ses tests, puis son tableau de bord.

   AUCUN PROMPT ICI. Le dépôt est public : les prompts vivent dans la base,
   pour qu'un jour à venir ne parte pas dans le navigateur et qu'on puisse les
   corriger depuis le back-office (onglet Parcours). Un bloc « prompt » ne
   porte que l'identifiant, relié à sa colonne par `lib/useWorkshop.js`. */

export const COMMENT_CA_MARCHE = [
  "Un prompt par jour, dans l'ordre, sans en sauter.",
  "Le jour 0 crée ton app Prisme dans Base44, souvent pendant ton appel de lancement. Tous les prompts suivants se collent dans le chat de CETTE app, jamais dans une nouvelle.",
  "Attends que Base44 ait fini avant d'envoyer autre chose.",
  "Après chaque prompt, sers-toi tout de suite de ta nouvelle page avec un vrai produit, puis dépose ta capture pour valider ta mission du jour.",
  "Le jour suivant s'ouvre chaque nuit, à minuit chez toi.",
  "Une seule correction par message.",
  "Une question ? Garde-la pour le live du jour, du lundi au vendredi. Ça coince ? Va dans « Si ça ne marche pas », ou demande à ton coach.",
]

/** Les étapes communes du début de chaque jour : coller le prompt du jour. */
const coller = (n) => [
  'Ouvre ton app Prisme dans Base44, celle que tu as créée au jour 0.',
  `Copie le prompt du jour ${n} avec le bouton ci-dessous, colle-le dans le chat de ton app et envoie. Attends que Base44 ait fini.`,
]

export const JOURS = [
  {
    jour: 0,
    titre: 'Ton appel de lancement',
    construit:
      "Pendant ton appel de lancement, tu crées la base de ton outil Prisme : le menu, le tableau de bord et les pages, encore vides. Si tu l'as déjà fait en appel, passe directement au jour 1.",
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          'Garde ton téléphone à portée de main et réponds, même si le numéro t’est inconnu : un membre de l’équipe t’appelle.',
          'Ouvre Base44 et connecte-toi à ton compte.',
          'Copie le prompt du jour 0 avec le bouton ci-dessous.',
          'Dans Base44, colle-le dans l’encadré de création d’une nouvelle app, puis envoie. Attends que Base44 ait fini : ça prend quelques minutes.',
          'Si Base44 te dit qu’il n’a pas pu régler l’accès lui-même : ouvre les paramètres de ton app, puis App Visibility, et choisis « Espace de travail ».',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Garde bien cette app : c’est dans son chat que tu colleras tous les prompts suivants.',
          'Les pages vides sont normales : chacune se construit le jour indiqué dessus.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J0', titre: 'Le prompt du jour 0' },
      {
        type: 'reussite',
        items: [
          'Sans connexion, ton app affiche une page de connexion en français.',
          'Le menu affiche les sept pages : Tableau de bord, Produits, Scoring, Rentabilité, Pages produit, Campagnes Ads et Tests en cours.',
          'Ton app est sombre, et son bouton principal est en dégradé violet → magenta.',
          'En bas du menu, tu vois « Workshop · Jour 0 / 7 ».',
        ],
      },
    ],
  },
  {
    jour: 1,
    titre: 'Ta liste de produits',
    construit:
      "Ta page Produits : chaque produit que tu repères s'y range avec son prix, sa photo et tes remarques, et l'IA te donne son avis sur chacun. Tu ajoutes aussi le mode clair à ton outil.",
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(1),
          'Ouvre Produits et clique sur « + Ajouter un produit ». Remplis le nom, le prix d’achat et le fournisseur, puis importe une photo.',
          'Sur la carte du produit, clique sur « Analyser avec l’IA ».',
          'Ajoute au moins cinq produits : tu les noteras demain.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Le champ Notes compte : dimensions, matière, à qui ça sert. Plus tu en mets, meilleur sera le texte de ta page produit au jour 4.',
          'Le bouton en haut à droite bascule entre le mode sombre et le mode clair. Ton choix est gardé.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J1', titre: 'Le prompt du jour 1' },
      {
        type: 'reussite',
        items: [
          'Tu recharges la page : tes produits et leurs photos sont toujours là.',
          'La photo s’affiche sur la carte, pas l’initiale du produit.',
          'L’analyse de l’IA s’affiche, et elle est encore là après rechargement.',
          'En bas du menu : « Workshop · Jour 1 / 7 ».',
        ],
      },
    ],
  },
  {
    jour: 2,
    titre: 'Le scoring et ton coach',
    construit:
      "Ta page Scoring : tes produits notés sur six critères, avec une note sur 100 pour savoir lequel lancer en premier. Puis ton coach IA, qui connaît tes produits et que tu retrouves sur WhatsApp. Aujourd'hui, il y a 2 prompts.",
    blocs: [
      { type: 'partie', titre: 'Partie 1 · Le scoring' },
      {
        type: 'etapes',
        debut: 1,
        items: [
          'Copie le prompt « Jour 2 · Le scoring », colle-le dans le chat de ton app et envoie. Attends que Base44 ait fini.',
          'Ouvre Scoring, choisis un produit à gauche, puis clique sur « Laisse l’IA noter ce produit ».',
          'Pas d’accord avec une note ? Bouge le curseur : la note se recalcule.',
          'En bas de la page, coche deux à quatre produits et clique sur « Comparer avec l’IA » : elle te dit lequel lancer en premier.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Un produit noté 70 ou plus passe tout seul au statut « À tester ».',
          'Un produit jamais noté affiche « — » : c’est normal, il n’a pas encore de note.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J2', titre: 'Jour 2 · Le scoring' },
      { type: 'partie', titre: 'Partie 2 · Ton coach IA' },
      {
        type: 'etapes',
        debut: 5,
        items: [
          'Copie le prompt « Jour 2 · Ton coach », colle-le dans le chat de la même app et envoie. Attends que Base44 ait fini.',
          'Ouvre le coach et écris-lui : « Je fais quoi ? ». Il lit tes produits et te répond.',
          'Pour l’avoir aussi sur WhatsApp : clique sur le bouton de connexion WhatsApp, puis écris-lui le premier message. C’est toujours toi qui écris en premier.',
        ],
      },
      {
        type: 'aide',
        titre: 'Si le bouton WhatsApp ne marche pas',
        debut: 1,
        items: [
          'Dans Base44, ouvre Agents, puis le Coach, puis Modifier.',
          'Va dans WhatsApp, clique sur Send to Chat, puis sur Enregistrer.',
          'Sur ton téléphone, écris le premier message à ton coach.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Tu peux lui dicter tes chiffres du jour (« 30 € de pub aujourd’hui, 1 vente, 49 € ») : il les enregistre sur le bon produit.',
          'Il ne supprime jamais rien sans que tu aies dit oui.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J2_COACH', titre: 'Jour 2 · Ton coach' },
      {
        type: 'reussite',
        items: [
          'Les six curseurs se placent, chaque note est justifiée, et la note est encore là après rechargement.',
          'Le comparateur te répond en texte, sans tableau.',
          'Ton coach te répond en citant tes produits.',
          'En bas du menu : « Workshop · Jour 2 / 7 ».',
        ],
      },
    ],
  },
  {
    jour: 3,
    titre: 'La rentabilité',
    construit:
      'Ta page Rentabilité : le calculateur qui te dit si un produit peut vraiment te faire gagner de l’argent, et le minimum que tes publicités doivent rapporter.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(3),
          'Ouvre Rentabilité et choisis un produit dans la liste.',
          'Saisis le prix de vente que tu envisages : les six chiffres se calculent.',
          'Clique sur « Demander l’avis de l’IA ».',
          'Refais le calcul pour tes produits les mieux notés.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Le ROAS minimum, c’est ce que chaque euro de pub doit te rapporter pour ne pas perdre d’argent. Un ROAS de 2, c’est 2 € de ventes pour 1 € de pub.',
          'Sous 50 % de marge, c’est trop juste : monte ton prix ou change de produit.',
          'Un produit sans prix d’achat affiche un avertissement : complète d’abord sa fiche.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J3', titre: 'Le prompt du jour 3' },
      {
        type: 'reussite',
        items: [
          'Tes six chiffres sont encore là après rechargement.',
          'Les trois scénarios (prix −20 %, ton prix, prix +20 %) affichent trois marges différentes.',
          'Le tableau « Mes prix de vente » liste tes produits calculés.',
          'En bas du menu : « Workshop · Jour 3 / 7 ».',
        ],
      },
    ],
  },
  {
    jour: 4,
    titre: 'Ta page produit',
    construit:
      'Ta page Pages produit : l’IA écrit le texte de ta page produit à partir de ta fiche. Titres, description, arguments, questions fréquentes, réassurance.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(4),
          'Ouvre Pages produit, choisis un produit, puis clique sur « Générer ma page produit ».',
          'Relis chaque bloc. Un bloc ne te plaît pas ? Clique sur « Régénérer ce bloc ».',
          'Complète ce qui est entre crochets, puis clique sur « Tout copier » pour le coller dans ta boutique.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Ce qui est entre crochets, comme [dimensions] ou [matière], c’est une info que l’IA n’a pas. Complète-la toi-même plutôt que d’inventer.',
          'Plus tes notes du jour 1 sont précises, plus ta page est concrète.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J4', titre: 'Le prompt du jour 4' },
      {
        type: 'reussite',
        items: [
          'Tous les blocs sont là, et encore là après rechargement.',
          '« Régénérer ce bloc » ne refait que ce bloc.',
          'Tes trois titres prennent trois angles différents.',
          'En bas du menu : « Workshop · Jour 4 / 7 ».',
        ],
      },
    ],
  },
  {
    jour: 5,
    titre: 'Tes campagnes Ads',
    construit:
      'Ta page Campagnes Ads : l’IA te prépare ta campagne prête à coller, avec mots-clés, annonces et budget, et elle te dit le budget minimum pour ton produit.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(5),
          'Ouvre Campagnes Ads, choisis un produit et indique ton budget quotidien.',
          'Lance la génération de ta campagne.',
          'Un avertissement orange sur ton budget ? Lis-le : il te donne le minimum pour ce produit.',
          'Suis le plan de lancement et coche chaque étape au fur et à mesure.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Jamais le prix dans un titre ni dans un mot-clé : c’est voulu, ça fait perdre le clic.',
          'Les titres font 30 caractères au maximum et les descriptions 90 : le compteur passe au rouge au-delà.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J5', titre: 'Le prompt du jour 5' },
      {
        type: 'reussite',
        items: [
          'Ta campagne est encore là après rechargement.',
          'La répartition du budget s’affiche en pourcentages, et les montants font bien ton budget quotidien.',
          'Les cases du plan de lancement restent cochées après rechargement.',
          'En bas du menu : « Workshop · Jour 5 / 7 ».',
        ],
      },
    ],
  },
  {
    jour: 6,
    titre: 'Le suivi de tes tests',
    construit:
      'Ta page Tests en cours, celle que tu ouvriras tous les soirs : tu notes tes chiffres en dix secondes, et l’outil te dit si tu gagnes ou si tu perds de l’argent.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(6),
          'Dans Produits, passe le produit que tu lances au statut « En test ».',
          'Ouvre Tests en cours : note ta dépense, tes ventes et ton chiffre d’affaires, puis clique sur « Enregistrer ma journée ».',
          'Clique sur « Analyser mes résultats ».',
          'Reviens chaque soir noter ta journée.',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Le verdict se base d’abord sur ton bénéfice réel, pas sur le ROAS : un bon ROAS peut cacher une perte.',
          'Avant trois jours de résultats, c’est trop tôt pour juger.',
          'Tu peux aussi dicter tes chiffres à ton coach.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J6', titre: 'Le prompt du jour 6' },
      {
        type: 'reussite',
        items: [
          'Ta journée apparaît dans la carte, le graphique et l’historique, à la bonne date.',
          'Elle est encore là après rechargement.',
          'Un produit qui perd de l’argent a un bandeau rouge, même avec un bon ROAS.',
          'En bas du menu : « Workshop · Jour 6 / 7 ».',
        ],
      },
    ],
  },
  {
    jour: 7,
    titre: 'Ton tableau de bord',
    construit:
      'On relie tout : ton tableau de bord avec tes chiffres de la semaine et ton bilan IA, et une page Récapitulatif que tu peux exporter.',
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          ...coller(7),
          'Ouvre le tableau de bord et clique sur « Faire mon bilan de la semaine ».',
          'Regarde « À faire aujourd’hui » : chaque ligne te mène à la bonne page.',
          'Ouvre Récapitulatif et clique sur « Exporter en CSV ».',
        ],
      },
      {
        type: 'savoir',
        items: [
          'Ton meilleur produit, c’est celui qui te rapporte le plus de bénéfice réel, pas celui qui a le meilleur ROAS.',
          'Utilise ton outil tous les jours : note tes résultats, demande ton analyse, coupe ce qui perd, augmente ce qui gagne.',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J7', titre: 'Le prompt du jour 7' },
      {
        type: 'reussite',
        items: [
          '« À faire aujourd’hui » dit la même chose que les verdicts de Tests en cours.',
          'Ton bilan s’enregistre et reste consultable.',
          'Ton export CSV s’ouvre avec les accents.',
          'En bas du menu : « Workshop · Jour 7 / 7 — terminé ».',
        ],
      },
      {
        type: 'fin',
        texte:
          'Ton outil est complet. La suite : t’en servir chaque jour et n’augmenter que ce qui gagne. On en parle pendant les lives, du lundi au vendredi.',
      },
    ],
  },
]

export const SECOURS = {
  intro:
    'Un souci dans ton outil ? Choisis ce qui correspond à ton problème, copie la consigne et colle-la dans le chat de ton app Prisme. Un seul souci à la fois. Tu peux aussi poser ta question pendant le live du jour.',
  prompts: [
    { id: 'SOS_BUG', titre: 'Un bug sur une page', avant: 'Remplace ce qui est entre crochets par ta situation avant d’envoyer.' },
    { id: 'SOS_DESIGN', titre: 'Les couleurs de ton outil ont changé', avant: null },
    { id: 'SOS_MENU', titre: 'Une page a disparu du menu', avant: null },
    { id: 'SOS_ACCUEIL', titre: 'L’avancement du workshop est faux', avant: 'Remplace le numéro entre crochets par le dernier jour que tu as fait.' },
    { id: 'SOS_COACH', titre: 'Le coach ne répond pas', avant: null },
    { id: 'SOS_EXPERT', titre: 'Le coach répond à côté', avant: null },
  ],
}

/* ---------- Selon la langue de l'élève ----------
   Les constantes ci-dessus restent le français (le back-office s'en sert).
   L'espace élève passe par ces trois fonctions. */
import { COMMENT_CA_MARCHE_EN, JOURS_EN, SECOURS_EN } from './atelier-en.js'
import { enAnglais } from './langue.js'

export const reglesAtelier = () => (enAnglais() ? COMMENT_CA_MARCHE_EN : COMMENT_CA_MARCHE)
export const joursAtelier = () => (enAnglais() ? JOURS_EN : JOURS)
export const secoursAtelier = () => (enAnglais() ? SECOURS_EN : SECOURS)
