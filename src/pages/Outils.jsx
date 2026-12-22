import { t, tr } from '../lib/langue.js'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'

export default function Outils() {
  const [tools, setTools] = useState(null)
  const [copied, setCopied] = useState(null)

  useEffect(() => {
    supabase
      .from('tools')
      .select('id, name, description, promo_code, url')
      .order('position')
      .then(({ data }) => setTools(data || []))
  }, [])

  function copy(tool) {
    navigator.clipboard.writeText(tool.promo_code)
    setCopied(tool.id)
    setTimeout(() => setCopied(null), 2500)
  }

  if (!tools) return <p className="text-muted">{t('Chargement…', 'Loading…')}</p>

  return (
    <>
      <Link to="/" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-muted transition hover:text-navy">
        {t('Retour au programme', 'Back to the program')}
      </Link>

      <p className="eyebrow mt-4">{t('Ton équipement', 'Your toolkit')}</p>
      <h1 className="mt-2 text-[28px] sm:text-[38px]">
        {t(<>Outils pour bien <span className="mot-cle">avancer</span></>, <>Tools to keep <span className="mot-cle">moving</span></>)}
      </h1>
      <p className="mt-2 text-sm">
        {t(
          "Les outils qu'on utilise au quotidien, avec leurs liens et les éventuels codes de réduction.",
          'The tools we use every day, with their links and any discount codes.',
        )}
      </p>

      {!tools.length && (
        <p className="mt-6">
          <span className="todo">
            {t('[À FOURNIR : les outils recommandés, depuis le back-office]', '[TO COME: the recommended tools]')}
          </span>
        </p>
      )}

      <div className="mt-6 space-y-4">
        {tools.map((o) => (
          <article key={o.id} className="card p-6">
            <div className="flex flex-wrap items-start gap-4">
              <div className="min-w-0 flex-1">
                <h2 className="text-lg">{o.name}</h2>
                {tr(o, 'description') && <p className="mt-1 text-sm">{tr(o, 'description')}</p>}
              </div>

              {o.url && (
                <a
                  href={o.url}
                  target="_blank"
                  rel="noopener"
                  className="btn whitespace-nowrap"
                >
                  {t("Ouvrir l'outil", 'Open the tool')}
                </a>
              )}
            </div>

            {o.promo_code && (
              <button
                onClick={() => copy(o)}
                className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-accent bg-accent-pastel px-4 py-3 text-left"
              >
                <span className="text-xs font-extrabold uppercase tracking-[.16em] text-muted">
                  {t('Code promo', 'Promo code')}
                </span>
                <span className="font-display text-lg font-bold text-navy">
                  {o.promo_code}
                </span>
                <span className="text-sm font-bold text-navy">
                  {copied === o.id ? t('✓ copié', '✓ copied') : t('copier', 'copy')}
                </span>
              </button>
            )}
          </article>
        ))}
      </div>
    </>
  )
}
