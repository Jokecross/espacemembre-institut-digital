# Espace membre — L'Institut Digital (formation e-commerce + IA)

Le portail des élèves de L'Institut Digital, après le paiement de 14,99 € sur la
page de vente et l'appel de lancement : le parcours « Ton lancement en 7 jours »
(jour 0 = l'appel, puis un jour s'ouvre chaque nuit), les modules vidéo de la
formation, les lives du lundi au vendredi, puis la proposition d'accompagnement.
Vite + React + Tailwind, fonctions `api/` sur Vercel ; données, comptes et vidéos
dans la base Supabase de l'Institut, partagée avec la page de vente et le CRM
(`~/Marcel Base44/`).

Repris de l'espace membre d'ACE Club (même mécanique), aux couleurs de la page de
vente : fond #0a0a0a, cartes #101010 / #141414, lignes #262626, dégradé violet →
magenta (#a855f7 → #e935e3) réservé aux actions principales et aux progressions,
Space Grotesk pour les titres, Inter pour le texte, polices en local
(`public/fonts/`). Variables dans `src/index.css` (`:root`), noms dans
`tailwind.config.js` (`bg-grad` = le dégradé).

Noms affichés : `src/lib/marque.js` (MARQUE, OFFRE, JOURS, OUTIL, LIVES,
ACCOMPAGNEMENT).

```
src/lib/marque.js            noms, durées (programme 10, workshop 7), accompagnement
src/lib/atelier.js           le parcours : jour 0 + 7 jours (étapes, réussite, prompt), secours
src/lib/programme.js         modules de la formule + modules des autres offres (verrouillés)
src/lib/useWorkshop.js       les jours tels que la base les ouvre
src/pages/Login.jsx          connexion (e-mail + mot de passe)
src/pages/Invite.jsx         /bienvenue/<jeton> : l'élève crée son compte
src/pages/Modules.jsx        accueil : prochaine action, lives et appel, outils, programme, accompagnement
src/pages/Lesson.jsx         le lecteur, « j'ai terminé », le programme à droite
src/pages/Workshop.jsx       « Ta boutique, en 7 jours » : le jour 0 et les 7 jours
src/pages/WorkshopJour.jsx   un jour : ce qu'on construit, vidéo, blocs, prompt(s), capture
src/pages/WorkshopSecours.jsx « Si ça ne marche pas » : les consignes de secours
src/pages/WorkshopAdmin.jsx  back-office : les prompts, le rythme, les vidéos
src/pages/Outils.jsx         les outils recommandés
src/pages/Admin.jsx          back-office : invitations, suivi, membres, formules, contenu,
                             parcours 7 jours, outils, accompagnement
src/components/CarteCoach.jsx          les lives (lun → ven) et l'appel de lancement
src/components/PromptJ0.jsx            le prompt du jour 0 sous les invitations
src/components/PromptAtelier.jsx       un prompt à copier, tel qu'il est en base (rien s'il est vide)
src/components/CarteAccompagnement.jsx la carte d'accompagnement
api/invite-accept.js         crée le compte depuis une invitation (clé service_role)
api/reset-password.js        un admin pose un nouveau mot de passe
api/video-token.js           URL de lecture d'une leçon, après contrôle des droits
scripts/contenu-institut.sql les modules, leurs leçons, les formules, les 7 jours (sans prompt)
scripts/captures.mjs         captures d'écran sur données de démonstration (Playwright)
```

**Aucun prompt n'entre dans ce dépôt.** Les prompts vivent dans la base
(`workshop_reglages.prompt_j0` et `prompts_sos`, `workshop_jours.prompt`) et se
corrigent dans le back-office, onglet « Parcours 7 jours ».

## Installer la base

Voir `supabase/LISEZMOI.md` et `A-COMPLETER.md`.

## Aperçu local

    npm install
    npm run dev -- --host 127.0.0.1 --port 8262      # besoin d'un .env (voir .env.example)

Captures sur données de démonstration, sans base :

    VITE_SUPABASE_URL=https://demo.supabase.co VITE_SUPABASE_ANON_KEY=demo npx vite build --outDir dist-demo
    node scripts/captures.mjs                         # images dans captures/
