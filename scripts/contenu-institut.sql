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
--  Les vidéos : le dossier Google Drive « Video BASE44 » (08/12/2026),
--  sous-dossiers Starter et Builder, fichiers ouverts « tous les
--  utilisateurs disposant du lien ». Les liens pris sont ceux du dossier
--  Builder (il contient tout). Répartition décidée par Martin le 08/12 :
--         Mensuel Builder (mensuel)         intro + modules 1 à 4
--         Annuel Starter  (annuel)          intro + modules 1 à 7
--         Annuel Builder  (annuel_builder)  intro + modules 1 à 7 + bonus
--  L'intro est ouverte à tous ; le module bonus n'est attaché qu'à
--  l'Annuel Builder. Pour changer la répartition : modifier
--  `dernier_module` ci-dessous et rejouer ce fichier.
--
--  Une leçon qui a déjà un fichier déposé dans le back-office (video_path)
--  garde son fichier. Aucun prompt n'entre jamais dans ce dépôt.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Les formules
-- ---------------------------------------------------------------------
alter table public.plans add column if not exists dernier_module int;

insert into public.plans (code, label, rank, dernier_module) values
  ('mensuel',        'Mensuel Builder', 1, 4),
  ('annuel',         'Annuel Starter',  2, 7),
  ('annuel_builder', 'Annuel Builder',  3, 7)
on conflict (code) do update
  set label = excluded.label, rank = excluded.rank, dernier_module = excluded.dernier_module;

-- ---------------------------------------------------------------------
-- 2. Les modules : intro (position 0), programme (1 à 7), bonus (8)
-- ---------------------------------------------------------------------
insert into public.modules (position, title, is_intro, is_bonus)
select position, title, is_intro, is_bonus from (values
  (0, 'Bienvenue dans l’Institut',                                  true,  false),
  (1, 'Connecter Claude à Copyfy',                                  false, false),
  (2, 'La recherche produit',                                       false, false),
  (3, 'La création de ton site',                                    false, false),
  (4, 'Connecter TikTok Ads Manager et créer ton pixel sur Shopify', false, false),
  (5, 'Créer tes pubs avec l’IA',                                    false, false),
  (6, 'Lire ton dashboard TikTok Ads Manager',                      false, false),
  (7, 'Gérer le stress des premières heures sans vente',            false, false),
  (8, 'Bonus Builder',                                              false, true)
) as a(position, title, is_intro, is_bonus)
on conflict (position) do update
  set title = excluded.title, is_intro = excluded.is_intro, is_bonus = excluded.is_bonus;

-- ---------------------------------------------------------------------
-- 3. Les leçons et leur vidéo Drive
-- ---------------------------------------------------------------------
insert into public.lessons (module_id, position, title, vimeo_url)
select m.id, v.pos, v.titre, 'https://drive.google.com/file/d/' || v.drive || '/preview'
from (values
  (0, 1, 'Introduction',                                         '11wQAbKVpnjm9EpPivdWoyrP2Nm2bf2tX'),
  (1, 1, 'Connecter Claude à Copyfy',                            '1_nVrwhaazfiVVwUGej_L2s_Sj6pwvaha'),
  (2, 1, 'La recherche produit',                                 '1i3cr2kMOblzsCe9u312j1GSpyHp7x_eh'),
  (3, 1, 'La création de ton site',                              '1G8TEAjQQHEkKFb5LWbxpGWJzO8DAyk7i'),
  (4, 1, 'Connecter TikTok Ads Manager et créer ton pixel sur Shopify', '1VjrKdVhLX-9wS4_ciy1nhckiozGuk9Yp'),
  (5, 1, 'Introduction',                                         '1xywOIgsmqNPLBWk3u-2R3kl_lt8Iq-xT'),
  (5, 2, 'Créer des UGC avec Hypermotion',                       '11TiRrOUiE9tSXcHyCqE_j5FjXzCQ9_69'),
  (5, 3, 'Le studio photo, vidéo et traduction',                 '1COptpiLZQAX1_14rBAX6khdi5E7GWyh8'),
  (5, 4, 'Utiliser Genjutsu',                                    '1w24Ih-5JV4_QKiffxjSq-c-ALnhXT3kG'),
  (6, 1, 'Lire ton dashboard TikTok Ads Manager',                '1PL23v9fiL7RUvcbE5OGKlAJlURTNXMRE'),
  (7, 1, 'Gérer le stress des premières heures sans vente',      '1yPCv-3qYyDCQvgKy-avFhgWirvcvZJL0'),
  (8, 1, 'Choisir son marché',                                   '1aPQatavFp1m1n7jp0-MgzphqeEJMNXUp'),
  (8, 2, 'Importer et expédier ses produits avec DSers',         '1Ki0_qDT7yQ9-ZBR-YTaa91Ww-ftasMuE'),
  (8, 3, 'Fournisseurs premium en Chine (PDF)',                  '1KvFcH5u2ueeL6FWrwMR2CJMkk0M_wrne')
) as v(module_pos, pos, titre, drive)
join public.modules m on m.position = v.module_pos
on conflict (module_id, position) do update
  set title = excluded.title,
      vimeo_url = case when public.lessons.video_path is null then excluded.vimeo_url else public.lessons.vimeo_url end;

-- Le bonus : Annuel Builder seulement (formules_recalculer ne touche pas
-- aux modules intro et bonus).
delete from public.plan_modules pm using public.modules m
 where pm.module_id = m.id and m.is_bonus and pm.plan_code <> 'annuel_builder';
insert into public.plan_modules (plan_code, module_id)
select 'annuel_builder', m.id from public.modules m where m.is_bonus
on conflict do nothing;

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

-- 3 lignes attendues : mensuel 4, annuel 7, annuel_builder 8 (7 + le bonus).
select p.code, p.label, count(pm.module_id) as modules
  from public.plans p
  left join public.plan_modules pm on pm.plan_code = p.code
 group by p.code, p.label, p.rank
 order by p.rank;

select jour, titre, (prompt is not null) as a_un_prompt from public.workshop_jours order by jour;
