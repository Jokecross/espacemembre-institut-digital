import { Link } from 'react-router-dom'
import PromptAtelier from '../components/PromptAtelier.jsx'
import Icone from '../components/Icone.jsx'
import { textePrompt, useWorkshop } from '../lib/useWorkshop.js'
import { secoursAtelier } from '../lib/atelier.js'
import { t } from '../lib/langue.js'

/** Les consignes de secours, ouvertes à tous quel que soit le jour. */
export default function WorkshopSecours() {
  const { jours, reglages } = useWorkshop()
  const SECOURS = secoursAtelier()

  return (
    <div className="max-w-[860px]">
      <Link
        to="/workshop"
        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-muted hover:text-navy"
      >
        <span className="rotate-180"><Icone nom="fleche" taille={15} /></span>
        {t('Tous les jours', 'All days')}
      </Link>
      <h1 className="mt-2 text-[28px] sm:text-[38px]">
        {t(<>Si ça ne <span className="mot-cle">marche pas</span></>, <>If something <span className="mot-cle">isn’t working</span></>)}
      </h1>
      <p className="mt-2.5 max-w-[62ch] text-[15px] leading-relaxed">{SECOURS.intro}</p>

      {!reglages ? (
        <p className="mt-6 text-muted">{t('Chargement…', 'Loading…')}</p>
      ) : !SECOURS.prompts.some((p) => textePrompt(p.id, jours, reglages)) ? (
        <p className="mt-6">
          <span className="todo">{t('[À FOURNIR : les consignes de secours, à remplir dans le back-office]', '[TO COME: the troubleshooting instructions]')}</span>
        </p>
      ) : (
        SECOURS.prompts.map((p) => (
          <PromptAtelier
            key={p.id}
            id={p.id}
            titre={p.titre}
            avant={p.avant}
            texte={textePrompt(p.id, jours, reglages)}
          />
        ))
      )}
    </div>
  )
}
