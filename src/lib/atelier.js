/* Le parcours « Ton lancement en 7 jours » : jour 0 (l'appel de lancement)
   + 7 jours.

   La mécanique est celle du template : un jour s'ouvre chaque nuit, chaque
   jour a ses étapes, ses « à savoir », son prompt et ses critères de
   réussite. Les titres des jours reprennent la méthode de la page de vente
   (créer ta boutique avec l'IA, créer tes pubs avec l'IA, tester avec un
   petit budget) et la formation (recherche produit, création de pubs,
   lancement des campagnes, scaling).
   [À VALIDER avec le client : le découpage en 7 jours]
   [À FOURNIR : les étapes détaillées de chaque jour et ses critères de
   réussite]. Rien n'est inventé ici au-delà de ce que dit la page.

   AUCUN PROMPT ICI. Le dépôt peut être public : les prompts vivent dans la
   base, pour qu'un jour à venir ne parte pas dans le navigateur et qu'on
   puisse les corriger depuis le back-office (onglet Parcours). Un bloc
   « prompt » ne porte que l'identifiant, relié à sa colonne par
   `lib/useWorkshop.js`. Un jour sans prompt en base affiche un emplacement
   [À FOURNIR]. */

const A_FOURNIR_ETAPES = (n) => `[À FOURNIR : les étapes du jour ${n}]`
const A_FOURNIR_REUSSITE = (n) => `[À FOURNIR : à quoi l'élève voit que son jour ${n} est réussi]`

export const COMMENT_CA_MARCHE = [
  'Un jour après l’autre, dans l’ordre, sans en sauter.',
  'Chaque jour : regarde la vidéo, suis les étapes, puis dépose ta capture pour valider ta mission.',
  'Le jour suivant s’ouvre chaque nuit, à minuit chez toi.',
  'Une question ? Garde-la pour le live du jour, du lundi au vendredi.',
  'Ça coince ? Va dans « Si ça ne marche pas ».',
]

function jour(n, titre, construit, promptTitre) {
  return {
    jour: n,
    titre,
    construit,
    blocs: [
      { type: 'etapes', debut: 1, items: [A_FOURNIR_ETAPES(n)] },
      { type: 'prompt', id: `PROMPT_J${n}`, titre: promptTitre || `Le prompt du jour ${n}` },
      { type: 'reussite', items: [A_FOURNIR_REUSSITE(n)] },
    ],
  }
}

export const JOURS = [
  {
    jour: 0,
    titre: 'Ton appel de lancement',
    construit:
      "Un membre de l'équipe t'appelle pour faire le point sur ton projet et valider avec toi le lancement de ta boutique. Si tu l'as déjà fait en appel, passe directement au jour 1.",
    blocs: [
      {
        type: 'etapes',
        debut: 1,
        items: [
          'Garde ton téléphone à portée de main et réponds, même si le numéro t’est inconnu.',
          'Pendant l’appel, on fait le point sur ton projet et on valide ensemble le lancement de ta boutique.',
          '[À FOURNIR : ce que l’élève prépare avant l’appel]',
        ],
      },
      { type: 'prompt', id: 'PROMPT_J0', titre: 'Le prompt du jour 0' },
      {
        type: 'reussite',
        items: ['Ton appel de lancement est fait.', '[À FOURNIR : ce que l’élève a en main à la fin de l’appel]'],
      },
    ],
  },
  jour(1, 'Ta niche et ton produit', 'Tu choisis ta niche et ton premier produit à tester, avec la méthode de recherche produit.'),
  jour(2, 'Ta boutique créée par l’IA', 'Le questionnaire, puis ta boutique générée par l’IA : niche, produits, fiches et design.'),
  jour(3, 'Ta fiche produit et la mise en ligne', 'Tu finalises ta fiche produit, puis tu branches ton fournisseur et le paiement.'),
  jour(4, 'Tes visuels avec l’IA', 'Tu importes ton produit dans le studio publicitaire et tu génères tes images et tes vidéos.'),
  jour(5, 'Tes textes et scripts de pub', 'Tu prépares ta campagne : les textes et les scripts de tes publicités.'),
  jour(6, 'Ta campagne test', 'Tu lances ta campagne avec un petit budget quotidien, objectif achats.'),
  {
    ...jour(7, 'Lire tes chiffres', 'Tu suis ta campagne, tu lis tes conversions et tu décides : insister, ou passer au produit suivant.'),
    blocs: [
      ...jour(7, '', '').blocs,
      {
        type: 'fin',
        texte:
          'Ton parcours est terminé. La suite : n’augmenter que ce qui fonctionne. On en parle pendant les lives, du lundi au vendredi.',
      },
    ],
  },
]

export const SECOURS = {
  intro:
    'Un souci ? Choisis ce qui correspond à ton problème et suis la consigne. Un seul à la fois. Tu peux aussi poser ta question pendant le live du jour.',
  prompts: [
    { id: 'SOS_BUG', titre: 'Un bug sur ta boutique', avant: 'Remplace ce qui est entre crochets par ta situation avant d’envoyer.' },
    { id: 'SOS_DESIGN', titre: 'Le design de ta boutique a changé', avant: null },
    { id: 'SOS_MENU', titre: 'Une page a disparu du menu', avant: null },
    { id: 'SOS_ACCUEIL', titre: 'Un jour reste « À faire »', avant: 'Vérifie d’abord que tu as bien fait la mission du jour.' },
    { id: 'SOS_COACH', titre: 'L’IA ne répond pas', avant: null },
    { id: 'SOS_EXPERT', titre: 'L’IA répond à côté', avant: null },
  ],
}
