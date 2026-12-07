# À compléter — espace membre L'Institut Digital

## Branchements (rien n'est créé : accord de Martin requis)
- [ ] Projet Supabase de l'Institut, puis `~/Marcel Base44/CRM/supabase/INSTALLATION.sql` et `scripts/contenu-institut.sql`
- [ ] URL du projet → `VITE_SUPABASE_URL` et `SUPABASE_URL` (Vercel, et `.env` en local)
- [ ] Clé anon → `VITE_SUPABASE_ANON_KEY` (Vercel, et `.env` en local)
- [ ] Clé service_role → `SUPABASE_SERVICE_ROLE_KEY`, **dans Vercel seulement**, sans préfixe `VITE_`
- [ ] Supabase → Authentication : inscriptions libres fermées (on n'entre que par invitation)
- [ ] Premier compte admin (ligne dans `staff` côté CRM, ou `members.role = 'admin'`)
- [ ] Domaine de l'espace membre → à donner au CRM (`ESPACE_URL`, lien d'invitation)

## À recouper avec le CRM (même base)
L'espace est la copie de celui d'ACE Club : il attend exactement le schéma de
`~/CRM ACE Club/supabase/INSTALLATION.sql`. Le CRM de l'Institut doit garder :
- tables : `members`, `plans` (+ colonne `dernier_module`), `plan_modules`, `modules`, `lessons`, `lesson_progress`, `invites`, `tools`, `prochaines_etapes`, `workshop_reglages` (`prompt_j0`, `prompts_sos`, `video_systeme_url`, `modules_avant_j3`, `jour_deblocage`), `workshop_jours` (`titre`, `resume`, `prompt`, `prompt_2`, `video_url`, `consignes`), captures des jours (+ bucket), vue `suivi_workshop`
- RPC : `mon_guide`, `mon_etat_workshop`, `workshop_demarrer(p_fuseau)`, `mon_workshop`, `my_modules`, `plan_matrix`, `formules_recalculer`, `creer_acces_espace(p_lead)` (côté CRM)
- formules (décision de Martin, 07/12) : les mêmes qu'ACE / Sirius, **Mensuel Builder** (`mensuel`), **Annuel Starter** (`annuel`), **Annuel Builder** (`annuel_builder`). Pas de formule `acces`.
- répartition des modules (même logique qu'ACE, la plus haute ouvre tout) : mensuel = modules 1-3, annuel = 1-5, annuel_builder = 1-7. Modifiable dans `scripts/contenu-institut.sql` (`dernier_module`), puis rejouer le fichier.
- `api/` (Vercel) : `invite-accept`, `reset-password`, `video-token` (clé service_role)

## Contenu
- [ ] [À FOURNIR] titres définitifs et vidéos des modules (aujourd'hui 7 modules repris de la page : bienvenue, recherche produit, boutique IA, pubs IA, campagnes, chiffres, scaling) → back-office → Contenu
- [ ] [À VALIDER] le découpage du parcours en 7 jours (`src/lib/atelier.js`, titres tirés de la méthode de la page)
- [ ] [À FOURNIR] les étapes et les critères de réussite de chaque jour (`src/lib/atelier.js`), et ce que l'élève prépare avant l'appel (jour 0)
- [ ] [À FOURNIR] les prompts de chaque jour, s'il y en a (back-office → Parcours 7 jours) : un jour sans prompt n'en affiche pas. Aucun prompt dans le dépôt.
- [ ] [À FOURNIR] les consignes de secours (back-office → Parcours 7 jours), sinon la page « Si ça ne marche pas » affiche un emplacement
- [ ] Outils recommandés (la plateforme partenaire et les autres, codes promo) → back-office → Outils

## Lives et appel de lancement
- [ ] [À FOURNIR] lien et horaire des lives du lundi au vendredi → `LIVES` dans `src/lib/marque.js`
- [ ] [À VALIDER] nommer la plateforme partenaire dans l'espace (`OUTIL` dans `src/lib/marque.js`, aujourd'hui « l'outil IA ») ; la page de vente ne la nomme pas

## Accompagnement
- [ ] [À VALIDER avec le client : à quel moment et comment]. Carte en bas de l'accueil quand tous les jours sont ouverts ou tous les modules vus
- [ ] [À FOURNIR] texte (2-3 phrases) et lien → back-office → Accompagnement, puis cocher « Afficher ». Aucun prix, aucun chiffre de revenus, aucune promesse de gain

## Charte
- [x] Même DA que la page de vente : fond #0a0a0a, cartes #101010 / #141414, lignes #262626, dégradé #a855f7 → #e935e3, Space Grotesk + Inter en local (`public/fonts/`)
- [x] Logo texte (`src/components/Logo.jsx`) et favicon monogramme ID (`public/favicon.png`)
