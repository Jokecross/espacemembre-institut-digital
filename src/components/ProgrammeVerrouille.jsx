import { t } from '../lib/langue.js'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icone from './Icone.jsx'
import { supabase } from '../lib/supabase.js'

/**
 * Le bandeau qui annonce l'ouverture du reste du programme.
 *
 * Les premiers modules sont ouverts dès l'inscription ; tous les autres de
 * sa formule arrivent au jour réglé dans le back-office (3 par défaut).
 * Plutôt que de laisser l'élève buter sur des cadenas sans explication, on
 * lui dit quand et pourquoi, et on l'envoie avancer sur son workshop.
 */
/** Le nombre vient du réglage du back-office : aucun texte ne l'écrit en dur. */
export function videosOuvertes(n) {
  if (n === 1) return t('ton premier module', 'your first module')
  return n > 1 ? t(`tes ${n} premiers modules`, `your first ${n} modules`) : t('tes premiers modules', 'your first modules')
}

export default function ProgrammeVerrouille({ etat }) {
  if (!etat || etat.dispense || etat.equipe) return null
  if (etat.jour >= etat.jour_deblocage) return null

  const restants = etat.jour_deblocage - etat.jour
  const ouverts = videosOuvertes(etat.modules_avant ?? 1)

  return (
    <section className="card flex flex-wrap items-center gap-4 border-accent/30 bg-panel p-5">
      <span className="grid h-12 w-12 flex-none place-items-center rounded-xl border border-accent/50 bg-accent-pastel text-accent">
        <Icone nom="cadenas" taille={20} />
      </span>

      {/* Largeur minimale : sous ce seuil, le bouton passe à la ligne au lieu
          d'écraser le texte en un mot par ligne. */}
      <div className="min-w-[200px] flex-1">
        <b className="block font-title font-extrabold text-navy">
          {t(
            `Tout ton programme s'ouvre au jour ${etat.jour_deblocage} de ton lancement`,
            `Your whole program opens on Day ${etat.jour_deblocage} of your launch`,
          )}
        </b>
        <span className="text-sm">
          {restants === 1
            ? t(
                'Demain, tous tes modules seront accessibles. En attendant, avance sur ton lancement.',
                'Tomorrow, all your modules will be available. Until then, keep working on your launch.',
              )
            : t(
                `Encore ${restants} jours. En attendant, tu as ${ouverts} et ton lancement.`,
                `${restants} more days. Until then, you have ${ouverts} and your launch.`,
              )}
        </span>
      </div>

      <Link to="/workshop" className="btn w-full whitespace-nowrap px-5 py-2.5 text-[13px] sm:w-auto">
        {etat.jour === 0 ? t('Voir mon lancement', 'See my launch') : t(`Faire le jour ${etat.jour}`, `Do Day ${etat.jour}`)}
      </Link>
    </section>
  )
}

/** L'état du workshop, partagé par la page d'accueil. */
export function useEtatWorkshop(actif = true) {
  const [etat, setEtat] = useState(null)
  useEffect(() => {
    if (!actif) return
    supabase.rpc('mon_etat_workshop').then(({ data }) => setEtat(data || null))
  }, [actif])
  return etat
}
