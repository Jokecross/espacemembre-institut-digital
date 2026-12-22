/* Les noms affichés partout dans l'espace membre. Un seul endroit à
   modifier quand l'offre ou l'outil changent de nom. */

export const MARQUE = "L'Institut Digital"

// Deux espaces membres partagent la même base et les mêmes modules
// (L'Institut Digital et The Brand Boss) : chaque élève n'ouvre que le sien.
// Même valeur dans api/_espace.js.
export const ESPACE = 'institut'

// L'offre, telle qu'elle figure sur la page de vente : la boutique créée par
// l'IA, les pubs préparées avec l'IA, la formation, les lives et l'appel de
// lancement.
export const OFFRE = 'Formation e-commerce + IA'
// La même, pour un élève en anglais (members.langue = 'en').
export const OFFRE_EN = 'E-commerce + AI training'

// La page de vente vise des « premiers résultats en 7 jours » : c'est la
// durée du parcours jour par jour. Elle sert dans les textes (« ton
// lancement en 7 jours »).
export const JOURS_PROGRAMME = 7

// Le parcours jour par jour : un jour 0 (l'appel de lancement), puis 7 jours.
// Le jour 1 s'ouvre à l'inscription, puis un jour de plus à chaque minuit chez
// l'élève. C'est la base qui compte les jours (workshop_jour, plafond 7) : ce
// nombre ne sert qu'à l'affichage des compteurs (« Jour 3 / 7 »).
export const JOURS_WORKSHOP = 7

// La plateforme IA partenaire qui crée et héberge la boutique. La page de
// vente ne la nomme pas (« une plateforme partenaire »).
// [À VALIDER avec le client : la nommer ici (Base44 ?) ou rester neutre].
// Écrit pour se lire dans une phrase : « colle ce prompt dans l'outil IA ».
export const OUTIL = "l'outil IA"

// Ce que l'élève construit pendant le parcours. Écrit pour se lire seul :
// « ta boutique prend forme ».
export const APP = 'ta boutique'

// Les lives de coaching et l'appel de lancement, annoncés sur la page de vente.
// [À FOURNIR : lien des lives (Zoom, Meet, Discord…) et horaires].
export const LIVES = {
  jours: 'Du lundi au vendredi',
  horaire: '', // [À FOURNIR : l'heure des lives, ex. « 19 h »]
  lien: '', // [À FOURNIR]
}

// L'accompagnement proposé dans l'espace membre, après le parcours.
// [À VALIDER avec le client : à quel moment et comment]. Aujourd'hui la
// carte apparaît quand tous les jours du parcours sont ouverts, ou quand
// tous les modules de la formule sont vus.
// Le texte se règle dans le back-office (onglet Accompagnement, table
// prochaines_etapes) ; ces valeurs ne servent que si la base n'a rien.
// Aucun prix, aucun chiffre de revenus, aucune promesse de gain.
export const ACCOMPAGNEMENT = {
  eyebrow: "Accompagnement · L'Institut Digital",
  titre: "Passe à la suite avec l'Institut",
  texte: "[À FOURNIR : ce que contient l'accompagnement, en deux ou trois phrases]",
  bouton: "Découvrir l'accompagnement",
  lien: '', // [À FOURNIR]
}

export const ACCOMPAGNEMENT_EN = {
  eyebrow: "Coaching · L'Institut Digital",
  titre: 'Take the next step with the Institut',
  texte: '[TO COME: what the coaching program includes, in two or three sentences]',
  bouton: 'Discover the coaching program',
}
