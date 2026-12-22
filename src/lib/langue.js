/**
 * La langue de l'espace élève : le français pour tous, l'anglais (américain)
 * pour un élève dont la fiche porte `members.langue = 'en'`.
 *
 * Une simple valeur de module plutôt qu'un contexte React : App.jsx la règle
 * avant d'afficher quoi que ce soit derrière la connexion, et tout l'espace
 * se dessine ensuite avec. Le back-office (équipe) reste en français.
 *
 * Les contenus de la base (modules, leçons, jours du workshop, prompts…)
 * portent leur traduction dans une colonne `en` (jsonb), avec les mêmes clés
 * que les colonnes françaises : `tr(ligne, 'title')`. Une traduction absente
 * retombe sur le français.
 */

const CLE = 'espace_langue'

function lireStockee() {
  try {
    return localStorage.getItem(CLE) === 'en' ? 'en' : 'fr'
  } catch {
    return 'fr'
  }
}

let courante = lireStockee()
appliquer()

function appliquer() {
  if (typeof document !== 'undefined') document.documentElement.lang = courante
}

/** Réglée par App.jsx dès que la fiche de l'élève est lue. */
export function definirLangue(l) {
  courante = l === 'en' ? 'en' : 'fr'
  try {
    localStorage.setItem(CLE, courante)
  } catch {
    /* navigation privée : la langue vaut pour cette visite seulement */
  }
  appliquer()
}

/** Pour les écrans de l'équipe : le back-office reste en français. */
export function forcerFrancais() {
  courante = 'fr'
  appliquer()
}

export const langue = () => courante
export const enAnglais = () => courante === 'en'

/** Le texte écrit en dur : `t('Bonjour', 'Hello')`. */
export const t = (fr, en) => (courante === 'en' ? en : fr)

/** Un champ d'une ligne de la base, traduit s'il existe une traduction. */
export function tr(ligne, champ) {
  if (!ligne) return undefined
  if (courante === 'en') {
    const v = ligne.en?.[champ]
    if (v !== undefined && v !== null && v !== '') return v
  }
  return ligne[champ]
}

/** Pour les dates et les heures. */
export const locale = () => (courante === 'en' ? 'en-US' : 'fr-FR')

/** « 1 vidéo », « 3 vidéos » / "1 video", "3 videos". */
export function pluriel(n, fr, en) {
  const [un, plusieurs] = courante === 'en' ? en : fr
  return `${n} ${n > 1 || (courante === 'en' && n === 0) ? plusieurs : un}`
}

/**
 * Les messages d'erreur du serveur (api/*.js) sont en français : on traduit
 * ceux qu'on connaît, les autres passent tels quels.
 */
const ERREURS_SERVEUR = {
  'Non authentifié': 'Not signed in',
  'lessonId manquant': 'Missing lesson',
  "Cette leçon n'a pas encore de contenu.": "This lesson doesn't have any content yet.",
  'Module verrouillé': 'This module is locked',
  "Ce lien d'invitation n'existe pas.": "This invitation link doesn't exist.",
  "Ce lien d'invitation n'est pas valable sur cet espace.": "This invitation link isn't valid for this member area.",
  'Lien ou adresse manquants': 'Missing link or email address',
  "Choisis un mot de passe d'au moins 8 caractères.": 'Choose a password with at least 8 characters.',
  'Ce lien a déjà été utilisé.': 'This link has already been used.',
  "Ce lien a expiré. Demande-en un nouveau à la personne qui t'a appelé.": 'This link has expired. Ask the person who called you for a new one.',
  'Cette adresse a déjà un accès. Connecte-toi avec ton mot de passe.': 'This email address already has access. Sign in with your password.',
}
export function erreurServeur(message) {
  if (!message || courante !== 'en') return message
  return ERREURS_SERVEUR[message] || message
}
