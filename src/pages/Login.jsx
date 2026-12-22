import { useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { OFFRE, OFFRE_EN } from '../lib/marque'
import { t } from '../lib/langue.js'
import Logo from '../components/Logo.jsx'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [state, setState] = useState('idle') // idle | sending
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setState('sending')
    setError('')

    const { error } = await supabase.auth.signInWithPassword({
      email: form.email.trim(),
      password: form.password,
    })

    if (error) {
      // Le message de Supabase est en anglais et vague : on dit ce qui se
      // passe vraiment, sans révéler si l'adresse existe.
      setError(
        /invalid login/i.test(error.message)
          ? t('Adresse ou mot de passe incorrect.', 'Incorrect email or password.')
          : error.message
      )
      setState('idle')
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <div className="card page-in w-full max-w-md p-6 sm:p-9">
        <Logo />

        <p className="eyebrow mt-9">{t(OFFRE, OFFRE_EN)}</p>
        <h1 className="mt-2.5 text-[28px] sm:text-[32px]">
          {t(<>Accéder à mon <span className="mot-cle">programme</span></>, <>Access my <span className="mot-cle">program</span></>)}
        </h1>
        <p className="mt-2 text-sm">
          {t(
            "Entre l'adresse et le mot de passe que tu as choisis en activant ton accès.",
            'Enter the email and password you chose when you activated your access.',
          )}
        </p>

        <form onSubmit={submit} className="mt-6 space-y-3">
          <input
            className="field"
            type="email"
            placeholder={t('ton@email.com', 'you@email.com')}
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="field"
            type="password"
            placeholder={t('Ton mot de passe', 'Your password')}
            autoComplete="current-password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          {error && <p className="text-sm font-semibold text-red-700">{error}</p>}

          <button className="btn w-full" disabled={state === 'sending'}>
            {state === 'sending' ? t('Connexion…', 'Signing in…') : t('Me connecter', 'Sign in')}
          </button>
        </form>

        <p className="mt-5 text-xs text-muted">
          {t(
            "Mot de passe oublié ? Écris à la personne de l'équipe qui t'a appelé : elle te le réinitialise.",
            'Forgot your password? Message the team member who called you: they will reset it for you.',
          )}
        </p>
      </div>
    </div>
  )
}
