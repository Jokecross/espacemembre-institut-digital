# Base de données

L'espace membre partage la base Supabase de L'Institut Digital avec la page de
vente (`~/Marcel Base44/Page de vente`) et le CRM (`~/Marcel Base44/CRM`).
Le projet Supabase n'existe pas encore : il se crée avec l'accord de Martin.

Dans Supabase → SQL Editor, dans cet ordre (les deux sont rejouables) :

    1. ~/Marcel Base44/CRM/supabase/INSTALLATION.sql       tout le schéma
    2. ~/Marcel Base44/Espace Membre/scripts/contenu-institut.sql
                                                  les 7 modules, une leçon chacun,
                                                  les formules, les 7 jours
                                                  (titres et résumés, sans prompt),
                                                  la carte accompagnement (éteinte)

Le contrat entre la base et ce front : `~/Marcel Base44/CRM/docs/CONTRAT-BASE.md`
(s'il est repris du CRM ACE Club). Ce que l'espace attend de la base est listé
dans `A-COMPLETER.md`, section « À recouper avec le CRM ».
