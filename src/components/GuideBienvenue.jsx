import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import Icone from './Icone.jsx'
import { JOURS_PROGRAMME, MARQUE } from '../lib/marque'
import { enAnglais, t, tr } from '../lib/langue.js'

/**
 * Le guide de bienvenue : quelques cartes posées sur l'espace membre
 * assombri.
 *
 * L'élève vient de créer son accès. Avant d'atterrir sur la liste des
 * modules sans savoir par où commencer, on lui dit, une carte à la fois :
 * où il est, comment marche le workshop, et (s'il y en a une) la vidéo
 * d'introduction. La vidéo n'est pas obligatoire : c'est la fin du guide
 * qui ouvre le programme.
 */
export default function GuideBienvenue({ etat, onFini }) {
  // Sans vidéo d'introduction en base, le guide s'arrête au workshop.
  const avecVideo = (etat.lecons_intro || []).length > 0
  // mon_guide() ne renvoie que les titres français des vidéos d'introduction :
  // pour un élève en anglais, on va chercher leur traduction.
  const [lecons, setLecons] = useState(etat.lecons_intro || [])
  useEffect(() => {
    const ids = (etat.lecons_intro || []).map((l) => l.id)
    if (!enAnglais() || !ids.length) return
    supabase
      .from('lessons')
      .select('id, en')
      .in('id', ids)
      .then(({ data }) => {
        const en = new Map((data || []).map((l) => [l.id, l.en]))
        setLecons((etat.lecons_intro || []).map((l) => ({ ...l, en: en.get(l.id) })))
      })
  }, [etat.lecons_intro])
  const total = avecVideo ? 3 : 2
  const [etape, setEtape] = useState(Math.min(etat.etape || 0, total - 1))

  const avancer = useCallback((suivante) => {
    setEtape(suivante)
    supabase.rpc('guide_avancer', { p_etape: suivante, p_prompt_recu: null })
  }, [])

  async function terminer() {
    await supabase.rpc('guide_termine')
    onFini()
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-canvas/70">
      <div className="flex min-h-full items-start justify-center p-4 sm:items-center sm:p-6">
        <div className="card w-full max-w-xl border-line-strong p-6 shadow-lift sm:p-9">
          <Compteur etape={etape} total={total} />

          {etape === 0 && <Bienvenue prenom={etat.prenom} onSuivant={() => avancer(1)} />}
          {etape === 1 && <Workshop onSuivant={avecVideo ? () => avancer(2) : terminer} dernier={!avecVideo} />}
          {etape === 2 && avecVideo && <Video lecons={lecons} onFini={terminer} />}
        </div>
      </div>
    </div>
  )
}

/* ---------- Le compteur, commun aux cartes ---------- */

function Compteur({ etape, total }) {
  return (
    <div className="flex items-center gap-3">
      <span className="eyebrow">
        {t('Étape', 'Step')} {etape + 1} / {total}
      </span>
      <span className="flex flex-1 gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              i <= etape ? 'bg-grad' : 'bg-line-strong'
            }`}
          />
        ))}
      </span>
    </div>
  )
}

/* ---------- 1. La bienvenue ---------- */

function Bienvenue({ prenom, onSuivant }) {
  return (
    <>
      <h1 className="mt-6 text-[26px] leading-tight sm:text-[32px]">
        {t('Bienvenue dans', 'Welcome to')} <span className="mot-cle">{MARQUE}</span>
        {prenom ? `, ${prenom}` : ''}.
      </h1>

      <p className="mt-4 text-[15px] leading-relaxed">
        {t(
          `Ton accès est ouvert. Ici, tu trouves les modules vidéo de ta formation et ton parcours de ${JOURS_PROGRAMME} jours pour construire ton outil Prisme avec l'IA.`,
          `Your access is open. Here you'll find the video modules of your training and your ${JOURS_PROGRAMME}-day track to build your Prisme tool with AI.`,
        )}
      </p>

      <p className="mt-3 text-[15px] leading-relaxed">
        {t(
          "Ce guide prend une minute : il te montre par où commencer. Ensuite, tout l'espace est à toi.",
          'This guide takes a minute: it shows you where to start. After that, the whole space is yours.',
        )}
      </p>

      <button onClick={onSuivant} className="btn mt-7 w-full">
        {t('Commencer', 'Get started')}
        <Icone nom="fleche" taille={18} />
      </button>
    </>
  )
}

/* ---------- 2. Le workshop ---------- */

function Workshop({ onSuivant, dernier }) {
  return (
    <>
      <h1 className="mt-6 text-[26px] leading-tight sm:text-[32px]">
        {t(
          <>
            Ton outil Prisme
            <br />
            en <span className="mot-cle">{JOURS_PROGRAMME} jours</span>.
          </>,
          <>
            Your Prisme tool
            <br />
            in <span className="mot-cle">{JOURS_PROGRAMME} days</span>.
          </>,
        )}
      </h1>

      <p className="mt-4 text-[15px] leading-relaxed">
        {t(
          "Chaque jour, tu copies un prompt et tu le colles dans Base44 : ton outil de travail se construit page après page. Le jour 0 se fait pendant ton appel de lancement. Ton jour 1 est ouvert dès maintenant, puis un nouveau jour s'ouvre chaque nuit à minuit : tes produits, leur note et ton coach, ta rentabilité, tes pages produit, tes campagnes, le suivi de tes tests et ton tableau de bord.",
          'Each day, you copy a prompt and paste it into Base44: your work tool gets built page by page. Day 0 happens during your launch call. Your Day 1 is open right now, then a new day opens every night at midnight: your products, their scores and your coach, your profitability, your product pages, your campaigns, your test tracking and your dashboard.',
        )}
      </p>

      <p className="mt-3 text-[15px] leading-relaxed">
        {t('Reviens chaque jour : chaque étape sert la suivante.', 'Come back every day: each step builds on the last.')}
      </p>

      <div className="mt-5 rounded-[14px] border border-accent/45 bg-panel p-5">
        <p className="font-title font-bold text-navy">
          {t("Tes modules vidéo s'ouvrent au fil des jours", 'Your video modules open day by day')}
        </p>
        <p className="mt-1.5 text-[15px] leading-relaxed">
          {t(
            "Les premiers sont accessibles tout de suite, les autres de ta formule arrivent quelques jours plus tard. Ceux des autres offres restent visibles, avec le nom de l'offre qui les contient.",
            'The first ones are available right away, and the rest of your plan arrives a few days later. Modules from other plans stay visible, with the name of the plan that includes them.',
          )}
        </p>
      </div>

      <button onClick={onSuivant} className="btn mt-7 w-full">
        {dernier ? t('Entrer dans mon espace', 'Enter my space') : t('Suivant', 'Next')}
        <Icone nom="fleche" taille={18} />
      </button>
    </>
  )
}

/* ---------- 3. La vidéo d'introduction ---------- */

function Video({ lecons, onFini }) {
  const [n, setN] = useState(0)
  const [source, setSource] = useState(null)
  const [erreur, setErreur] = useState(null)
  const cadre = useRef(null)

  const lecon = lecons[n]
  // S'il n'y a pas d'introduction en base, le guide ne doit pas enfermer
  // l'élève devant un cadre vide.
  const sansVideo = !lecon
  const derniere = n >= lecons.length - 1

  useEffect(() => {
    if (sansVideo) return
    setSource(null)
    setErreur(null)
    let vivant = true
    supabase.auth.getSession().then(async ({ data: s }) => {
      try {
        const res = await fetch(`/api/video-token?lessonId=${lecon.id}`, {
          headers: { Authorization: `Bearer ${s.session.access_token}` },
        })
        if (!vivant) return
        if (!res.ok) throw new Error('indisponible')
        setSource(await res.json())
      } catch {
        if (vivant) setErreur(t("La vidéo n'a pas pu être chargée.", "The video couldn't be loaded."))
      }
    })
    return () => {
      vivant = false
    }
  }, [lecon, sansVideo])

  // Vimeo et Loom annoncent la fin par un message de la fenêtre. On
  // s'abonne auprès du lecteur, puis on écoute.
  useEffect(() => {
    if (source?.kind !== 'lecteur') return

    function abonner() {
      for (const value of ['ready', 'ended', 'finish']) {
        try {
          cadre.current?.contentWindow?.postMessage(
            JSON.stringify({ method: 'addEventListener', value }),
            '*',
          )
        } catch {
          /* le lecteur n'est pas encore prêt : le message suivant le trouvera */
        }
      }
    }

    function ecouter(e) {
      if (!/vimeo|loom/.test(e.origin)) return
      let d = e.data
      if (typeof d === 'string') {
        try {
          d = JSON.parse(d)
        } catch {
          return
        }
      }
      const nom = d?.event || d?.type
      if (nom === 'ready') return abonner()
      if (nom === 'ended' || nom === 'finish') marquerVue()
    }

    window.addEventListener('message', ecouter)
    const t = setTimeout(abonner, 1200)
    return () => {
      window.removeEventListener('message', ecouter)
      clearTimeout(t)
    }
  }, [source])

  // La vidéo n'ouvre plus rien, mais la regarder jusqu'au bout doit rester
  // visible dans la progression de l'élève.
  async function marquerVue() {
    if (!lecon) return
    const { data: s } = await supabase.auth.getSession()
    await supabase
      .from('lesson_progress')
      .upsert(
        { lesson_id: lecon.id, member_id: s.session.user.id },
        { onConflict: 'member_id,lesson_id', ignoreDuplicates: true },
      )
  }

  return (
    <>
      <h1 className="mt-6 text-[26px] leading-tight sm:text-[32px]">
        {tr(lecon, 'title') || t('Introduction au programme', 'Introduction to the program')}
      </h1>

      <p className="mt-4 text-[15px] leading-relaxed">
        {t(
          <>
            Dernière étape : {lecons.length > 1 ? 'ces vidéos t\'expliquent' : "cette vidéo t'explique"}{' '}
            comment le programme est construit et dans quel ordre avancer. Prends le temps de
            {lecons.length > 1 ? ' les ' : ' la '}regarder — tu la retrouveras dans ton espace
            quand tu voudras.
          </>,
          lecons.length > 1
            ? 'Last step: these videos explain how the program is built and in what order to move through it. Take the time to watch them — you can find them in your space whenever you want.'
            : 'Last step: this video explains how the program is built and in what order to move through it. Take the time to watch it — you can find it in your space whenever you want.',
        )}
      </p>

      {lecons.length > 1 && (
        <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-muted">
          {t(`Vidéo ${n + 1} sur ${lecons.length}`, `Video ${n + 1} of ${lecons.length}`)}
        </p>
      )}

      {!sansVideo && (
        <div className="mt-5 aspect-video overflow-hidden rounded-[12px] bg-panel">
          {source?.kind === 'lecteur' ? (
            <iframe
              key={source.url}
              ref={cadre}
              src={source.url}
              title={tr(lecon, 'title')}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : source?.kind ? (
            <video
              key={source.url}
              src={source.url}
              controls
              controlsList="nodownload"
              onEnded={marquerVue}
              onContextMenu={(e) => e.preventDefault()}
              className="h-full w-full"
            />
          ) : (
            <div className="grid h-full place-items-center px-6 text-center text-sm text-ink">
              {erreur || t('Préparation de la vidéo…', 'Preparing the video…')}
            </div>
          )}
        </div>
      )}

      <button onClick={onFini} className="btn mt-6 w-full">
        {t('Accéder à mon espace membre', 'Go to my member area')}
        <Icone nom="fleche" taille={18} />
      </button>

      {lecons.length > 1 && !derniere && (
        <button
          onClick={() => setN(n + 1)}
          className="mx-auto mt-3 block text-xs font-semibold text-muted underline"
        >
          {t('Passer à la vidéo suivante', 'Skip to the next video')}
        </button>
      )}
    </>
  )
}
