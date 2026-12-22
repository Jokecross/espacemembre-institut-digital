import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import { OFFRE, OFFRE_EN } from '../lib/marque'
import { erreurServeur, t } from '../lib/langue.js'
import Logo from '../components/Logo.jsx'

/**
 * Page d'atterrissage d'un lien d'invitation, accessible sans compte.
 * L'élève choisit son mot de passe et entre directement : le lien lui a été
 * remis par un setter pendant l'appel, un e-mail de vérification en plus ne
 * ferait que perdre du monde en route.
 */
export default function Invite() {
  const { token } = useParams()
  const [form, setForm] = useState({ firstName: '', email: '', password: '' })
  const [state, setState] = useState('idle') // idle | sending
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setState('sending')
    setError('')

    let res
    try {
      res = await fetch('/api/invite-accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, ...form }),
      })
    } catch {
      setError(t('Le serveur ne répond pas. Vérifie ta connexion et réessaie.', "The server isn't responding. Check your connection and try again."))
      return setState('idle')
    }

    if (!res.ok) {
      const corps = await res.json().catch(() => ({}))
      setError(erreurServeur(corps.error) || t("La création de l'accès a échoué. Réessaie dans un instant.", "We couldn't create your access. Try again in a moment."))
      return setState('idle')
    }

    // Le compte existe : on l'ouvre tout de suite, sans repasser par une
    // boîte mail. App.jsx voit la session apparaître et affiche le programme.
    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: form.email.trim(),
      password: form.password,
    })
    if (loginError) {
      setError(t('Ton accès est créé, mais la connexion a échoué. Va sur la page de connexion.', "Your access is created, but signing in failed. Go to the sign-in page."))
      return setState('idle')
    }

    // On quitte l'adresse du lien : elle ne sert qu'une fois, et la garder
    // rendrait un rafraîchissement déroutant.
    window.location.replace('/')
  }

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <div className="card page-in w-full max-w-md p-6 sm:p-9">
        <Logo />

        <p className="eyebrow mt-9">{t(OFFRE, OFFRE_EN)}</p>
        <h1 className="mt-2.5 text-[28px] sm:text-[32px]">
          {t(<>Crée ton <span className="mot-cle">accès</span></>, <>Create your <span className="mot-cle">access</span></>)}
        </h1>
        <p className="mt-2 text-sm">
          {t(
            "Choisis un mot de passe et tu entres dans le programme : ton jour 1 est ouvert tout de suite. Ce lien ne fonctionne qu'une fois.",
            'Choose a password and you are in the program: your Day 1 opens right away. This link only works once.',
          )}
        </p>

        <form onSubmit={submit} className="mt-6 space-y-3">
          <input
            className="field"
            placeholder={t('Ton prénom', 'Your first name')}
            autoComplete="given-name"
            required
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />
          <input
            className="field"
            type="email"
            placeholder={t('ton@email.com', 'you@email.com')}
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <div>
            <input
              className="field"
              type="password"
              placeholder={t('Ton mot de passe', 'Your password')}
              autoComplete="new-password"
              minLength={8}
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <p className="mt-1.5 text-xs text-muted">
              {t(
                "Huit caractères au minimum. Note-le, c'est lui qui ouvrira ton espace.",
                "At least eight characters. Write it down: it's what opens your member area.",
              )}
            </p>
          </div>

          {error && <p className="text-sm font-semibold text-red-700">{error}</p>}

          <button className="btn w-full" disabled={state === 'sending'}>
            {state === 'sending' ? t('Création de ton accès…', 'Creating your access…') : t('Entrer dans le programme', 'Enter the program')}
          </button>
        </form>
      </div>
    </div>
  )
}
