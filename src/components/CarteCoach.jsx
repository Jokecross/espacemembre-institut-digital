import Icone from './Icone.jsx'
import { LIVES } from '../lib/marque'

/**
 * Les rendez-vous avec l'équipe de l'Institut, annoncés sur la page de
 * vente : les lives de coaching du lundi au vendredi, et l'appel de
 * lancement réservé après le paiement.
 *
 * Le lien et l'horaire des lives se règlent dans src/lib/marque.js (LIVES).
 * Tant qu'ils manquent, la carte le dit au lieu d'envoyer nulle part.
 */
export default function CarteCoach({ compact = false }) {
  const lien = LIVES.lien && LIVES.lien !== '#' ? LIVES.lien : null
  return (
    <section className={`card grid gap-px overflow-hidden bg-line sm:grid-cols-2 ${compact ? '' : 'mt-6'}`}>
      <div className={`flex items-start gap-4 bg-surface ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}`}>
        <span className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-accent/40 bg-accent-pastel text-accent">
          <Icone nom="live" taille={21} />
        </span>
        <div className="min-w-0 flex-1">
          <b className="block font-title text-[15.5px] font-bold text-navy">Les lives de coaching</b>
          <span className="mt-0.5 block text-[14px] leading-relaxed">
            {LIVES.jours}
            {LIVES.horaire ? `, ${LIVES.horaire}` : ''}. Tu avances avec les coachs et tu poses tes questions en direct.
          </span>
          <div className="mt-3">
            {lien ? (
              <a href={lien} target="_blank" rel="noopener" className="btn-ghost whitespace-nowrap">
                Rejoindre le live
                <Icone nom="fleche" taille={17} />
              </a>
            ) : (
              <span className="todo">[À FOURNIR : lien et horaire des lives]</span>
            )}
          </div>
        </div>
      </div>

      <div className={`flex items-start gap-4 bg-surface ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}`}>
        <span className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-accent/40 bg-accent-pastel text-accent">
          <Icone nom="telephone" taille={20} />
        </span>
        <div className="min-w-0 flex-1">
          <b className="block font-title text-[15.5px] font-bold text-navy">Ton appel de lancement</b>
          <span className="mt-0.5 block text-[14px] leading-relaxed">
            Un membre de l'équipe t'appelle pour faire le point sur ton projet et valider avec toi le
            lancement de ta boutique. Réponds, même si le numéro t'est inconnu.
          </span>
        </div>
      </div>
    </section>
  )
}
