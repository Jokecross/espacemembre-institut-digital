-- =====================================================================
--  L'Institut Digital — le contenu de l'espace membre
--  À passer APRÈS ~/Marcel Base44/CRM/supabase/INSTALLATION.sql.
--  Supabase → SQL Editor → New query → coller → Run. Rejouable.
--
--  Ce que ce fichier pose :
--    1. les formules (mêmes clés que la base du CRM) ;
--    2. les modules de la formation, dans l'ordre, avec une leçon chacun ;
--    3. quels modules chaque formule contient (formules_recalculer) ;
--    4. les titres et résumés des 7 jours du parcours « Ton lancement » ;
--    5. la carte « accompagnement », éteinte.
--
--  Les formules : les mêmes qu'ACE Club et Sirius (offres du logiciel
--  partenaire), avec la même logique de répartition : la formule la plus
--  haute ouvre tout, les autres moins. Pour les 7 modules actuels :
--         Mensuel Builder (mensuel)         modules 1 à 3
--         Annuel Starter  (annuel)          modules 1 à 5
--         Annuel Builder  (annuel_builder)  modules 1 à 7
--  Pour changer la répartition : modifier `dernier_module` ci-dessous et
--  rejouer ce fichier (formules_recalculer renumérote tout).
--  [À FOURNIR] les titres définitifs des modules : ceux-ci reprennent la
--  formation annoncée sur la page (recherche produit, création de pubs,
--  lancement des campagnes, scaling).
--
--  Ce qu'il ne pose PAS : aucune vidéo (back-office, onglet Contenu),
--  aucun prompt (onglet Parcours 7 jours). Aucun prompt n'entre jamais
--  dans ce dépôt.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Les formules
-- ---------------------------------------------------------------------
alter table public.plans add column if not exists dernier_module int;

insert into public.plans (code, label, rank, dernier_module) values
  ('mensuel',        'Mensuel Builder', 1, 3),
  ('annuel',         'Annuel Starter',  2, 5),
  ('annuel_builder', 'Annuel Builder',  3, 7)
on conflict (code) do update
  set label = excluded.label, rank = excluded.rank, dernier_module = excluded.dernier_module;

-- ---------------------------------------------------------------------
-- 2. Les modules et leur leçon
-- ---------------------------------------------------------------------
insert into public.modules (position, title)
select position, title from (values
  (1, 'Bienvenue dans l’Institut'),
  (2, 'La recherche produit'),
  (3, 'Ta boutique créée par l’IA'),
  (4, 'Créer tes pubs avec l’IA'),
  (5, 'Lancer tes campagnes'),
  (6, 'Lire tes chiffres'),
  (7, 'Le scaling')
) as a(position, title)
on conflict (position) do update set title = excluded.title;

-- Une leçon par module, au même titre. La vidéo se dépose ensuite dans le
-- back-office : [À FOURNIR : vidéo du module X].
insert into public.lessons (module_id, position, title)
select m.id, 1, m.title
  from public.modules m
 where m.position between 1 and 7
on conflict (module_id, position) do update set title = excluded.title;

-- ---------------------------------------------------------------------
-- 4. Les 7 jours du parcours : titres et résumés, rien d'autre
-- ---------------------------------------------------------------------
-- Les textes de chaque jour sont dans src/lib/atelier.js ; les prompts,
-- jamais ici. Base neuve : on pose aussi les titres.
insert into public.workshop_jours (jour, titre, resume) values
  (1, 'Ta niche et ton produit',              'Ta niche et ton premier produit à tester.'),
  (2, 'Ta boutique créée par l''IA',          'Le questionnaire, puis ta boutique générée par l''IA.'),
  (3, 'Ta fiche produit et la mise en ligne', 'Ta fiche produit, ton fournisseur et le paiement.'),
  (4, 'Tes visuels avec l''IA',               'Tes images et tes vidéos publicitaires.'),
  (5, 'Tes textes et scripts de pub',         'Les textes et les scripts de ta campagne.'),
  (6, 'Ta campagne test',                     'Un petit budget quotidien, objectif achats.'),
  (7, 'Lire tes chiffres',                    'Tes conversions : insister, ou passer au produit suivant.')
on conflict (jour) do update set titre = excluded.titre, resume = excluded.resume;

-- ---------------------------------------------------------------------
-- 5. La carte « accompagnement », éteinte
-- ---------------------------------------------------------------------
insert into public.prochaines_etapes (id, actif, eyebrow, titre, texte, cta_libelle, cta_url, note)
values (
  1,
  false,
  'Accompagnement · L''Institut Digital',
  'Passe à la suite avec l''Institut',
  '[À FOURNIR : ce que contient l''accompagnement, en deux ou trois phrases]',
  'Découvrir l''accompagnement',
  '#',
  null
)
on conflict (id) do update
  set eyebrow = excluded.eyebrow, titre = excluded.titre, texte = excluded.texte,
      cta_libelle = excluded.cta_libelle
  where public.prochaines_etapes.texte like '[À COMPL%' or public.prochaines_etapes.texte like '[À FOURNIR%';

-- Les formules, renumérotées d'un coup (service_role / SQL Editor seulement).
select * from public.formules_recalculer();

-- ---------------------------------------------------------------------
-- Vérification
-- ---------------------------------------------------------------------
select m.position, m.title, count(distinct l.id) as lecons,
       string_agg(distinct pm.plan_code, ', ' order by pm.plan_code) as formules
  from public.modules m
  left join public.lessons l       on l.module_id = m.id
  left join public.plan_modules pm on pm.module_id = m.id
 group by m.position, m.title
 order by m.position;

-- 3 lignes attendues : mensuel 3, annuel 5, annuel_builder 7.
select p.code, p.label, count(pm.module_id) as modules
  from public.plans p
  left join public.plan_modules pm on pm.plan_code = p.code
 group by p.code, p.label, p.rank
 order by p.rank;

select jour, titre, (prompt is not null) as a_un_prompt from public.workshop_jours order by jour;
