-- FitProgressive : les 29 tables, avec leurs liens et leurs limites.
-- A lancer une seule fois, sur une base Supabase vide (en ligne ou sur votre serveur).
-- Chaque table est fermee par defaut : personne ne peut la lire tant que ses droits
-- (grant) et ses regles (policy) ne sont pas ecrits. C'est l'etape 8 de la roadmap.

begin;

-- Comptes et inscription
create table coachs (
  id uuid primary key references auth.users(id),
  prenom text not null,
  nom text not null
);

create table demandes (
  id uuid primary key default gen_random_uuid(),
  prenom text not null,
  nom text not null,
  age integer not null check (age between 16 and 100),
  taille_cm numeric check (taille_cm between 100 and 250),
  poids_kg numeric check (poids_kg between 30 and 300),
  objectif text not null check (objectif in ('perdre_gras','prendre_muscle','gagner_force','autre')),
  seances_semaine integer check (seances_semaine between 0 and 5),
  telephone text not null,
  email text not null,
  parent_nom text,
  parent_telephone text,
  accord_le timestamptz not null,
  statut text not null default 'nouvelle' check (statut in ('nouvelle','acceptee','refusee')),
  creee_le timestamptz not null default now(),
  check (age >= 18 or (parent_nom is not null and parent_telephone is not null))
);

create table clients (
  id uuid primary key references auth.users(id),
  coach_id uuid not null references coachs(id),
  demande_id uuid unique references demandes(id) on delete set null,
  prenom text not null,
  nom text not null,
  telephone text,
  age integer not null check (age between 16 and 100),
  age_saisi_le date not null default current_date,
  taille_cm numeric check (taille_cm between 100 and 250),
  poids_depart_kg numeric check (poids_depart_kg between 30 and 300),
  accord_parental_le date,
  debut date,
  cible date check (cible > debut),
  partages_sante text[] not null default '{}',
  statut text not null default 'actif' check (statut in ('actif','ferme')),
  ferme_le date,
  suppression_demandee_le timestamptz,
  check (statut = 'actif' or ferme_le is not null)
);

create table consentements (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  type text not null check (type in ('sante','conditions')),
  version text not null,
  accepte_le timestamptz not null default now(),
  unique (client_id, type, version)
);

create table appareils (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  jeton text not null unique,
  systeme text not null check (systeme in ('ios','android')),
  maj_le timestamptz not null default now()
);

create table echeances (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  date date not null,
  statut text not null default 'a_venir' check (statut in ('a_venir','payee')),
  unique (client_id, date)
);

-- Plan préparé par le coach
create table objectifs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  debut date not null,
  principal text not null,
  court_terme text,
  long_terme text,
  pas_jour integer check (pas_jour between 0 and 100000),
  cardio_seances integer check (cardio_seances between 0 and 14),
  cardio_minutes integer check (cardio_minutes between 0 and 600),
  seances_semaine integer check (seances_semaine between 0 and 14),
  unique (client_id, debut)
);

create table objectifs_nutrition (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  type_jour text not null check (type_jour in ('entrainement','repos')),
  debut date not null,
  calories integer not null check (calories between 0 and 12000),
  proteines_g numeric check (proteines_g between 0 and 1000),
  glucides_g numeric check (glucides_g between 0 and 2000),
  lipides_g numeric check (lipides_g between 0 and 1000),
  fibres_g numeric check (fibres_g between 0 and 300),
  eau_l numeric check (eau_l between 0 and 20),
  unique (client_id, type_jour, debut)
);

create table habitudes (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  ordre integer not null,
  texte text not null
);

create table complements (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  categorie text not null check (categorie in ('performance','sante','alimentation')),
  ordre integer not null,
  nom text not null,
  dose text not null,
  moment text,
  conseil text,
  lien text
);

create table phases (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  nom text not null,
  ordre integer not null,
  unique (client_id, ordre)
);

create table semaines (
  id uuid primary key default gen_random_uuid(),
  phase_id uuid not null references phases(id) on delete cascade,
  lundi date not null check (extract(isodow from lundi) = 1),
  strategie text,
  organisation text,
  evenement text,
  note text,
  ajustements text,
  objectif_suivant text,
  unique (phase_id, lundi)
);

-- Entraînement
create table exercices (
  id uuid primary key default gen_random_uuid(),
  nom text not null unique
);

create table programmes (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  nom text not null,
  debut date not null check (extract(isodow from debut) = 1),
  duree_semaines integer not null check (duree_semaines between 1 and 52),
  fin date check (fin >= debut),
  statut text not null default 'brouillon' check (statut in ('brouillon','actif','archive'))
);

create table seances_prevues (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid not null references programmes(id) on delete cascade,
  nom text not null,
  muscles text,
  ordre integer not null
);

create table exercices_prevus (
  id uuid primary key default gen_random_uuid(),
  seance_prevue_id uuid not null references seances_prevues(id) on delete cascade,
  exercice_id uuid not null references exercices(id),
  ordre integer not null,
  series integer not null check (series between 1 and 20),
  repetitions text,
  tempo text,
  repos_s integer check (repos_s between 0 and 1800),
  consigne text,
  unique (seance_prevue_id, ordre)
);

create table seances_realisees (
  id uuid primary key,
  client_id uuid not null references clients(id) on delete cascade,
  seance_prevue_id uuid references seances_prevues(id) on delete set null,
  nom_libre text,
  semaine date not null check (extract(isodow from semaine) = 1),
  faite_le date not null,
  unique (client_id, seance_prevue_id, semaine)
);

create table series_realisees (
  id uuid primary key,
  seance_realisee_id uuid not null references seances_realisees(id) on delete cascade,
  exercice_id uuid not null references exercices(id),
  numero integer not null check (numero between 1 and 30),
  charge_kg numeric check (charge_kg between 0 and 1000),
  repetitions integer check (repetitions between 0 and 200),
  unique (seance_realisee_id, exercice_id, numero)
);

-- Suivi quotidien et check-in
create table journees (
  client_id uuid not null default auth.uid() references clients(id) on delete cascade,
  date date not null,
  poids_kg numeric check (poids_kg between 30 and 300),
  fc_repos integer check (fc_repos between 25 and 200),
  coucher time,
  reveil time,
  sommeil_qualite integer check (sommeil_qualite between 1 and 5),
  calories integer check (calories between 0 and 12000),
  proteines_g numeric check (proteines_g between 0 and 1000),
  glucides_g numeric check (glucides_g between 0 and 2000),
  lipides_g numeric check (lipides_g between 0 and 1000),
  fibres_g numeric check (fibres_g between 0 and 300),
  sel_g numeric check (sel_g between 0 and 100),
  eau_l numeric check (eau_l between 0 and 20),
  faim integer check (faim between 1 and 5),
  digestion integer check (digestion between 1 and 5),
  energie integer check (energie between 1 and 5),
  stress integer check (stress between 1 and 5),
  hors_programme boolean,
  troubles_digestifs boolean,
  pas integer check (pas between 0 and 100000),
  cardio_min integer check (cardio_min between 0 and 1000),
  modifiee_le timestamptz not null default now(),
  primary key (client_id, date)
);

create table mensurations (
  client_id uuid not null default auth.uid() references clients(id) on delete cascade,
  semaine date not null check (extract(isodow from semaine) = 1),
  epaules_cm numeric check (epaules_cm between 20 and 300),
  poitrine_cm numeric check (poitrine_cm between 20 and 300),
  taille_cm numeric check (taille_cm between 20 and 300),
  fessiers_cm numeric check (fessiers_cm between 20 and 300),
  cuisse_droite_cm numeric check (cuisse_droite_cm between 10 and 150),
  cuisse_gauche_cm numeric check (cuisse_gauche_cm between 10 and 150),
  bras_droit_cm numeric check (bras_droit_cm between 10 and 100),
  bras_gauche_cm numeric check (bras_gauche_cm between 10 and 100),
  masse_grasse_pct numeric check (masse_grasse_pct between 2 and 70),
  primary key (client_id, semaine)
);

create table check_ins (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  prevu_le date not null,
  envoye_le timestamptz,
  retour text,
  retour_le timestamptz,
  unique (client_id, prevu_le)
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  check_in_id uuid not null references check_ins(id) on delete cascade,
  ordre integer not null,
  texte text not null,
  type text not null check (type in ('texte','note','pourcentage','oui_non')),
  unique (check_in_id, ordre)
);

create table reponses (
  question_id uuid primary key references questions(id) on delete cascade,
  valeur text not null,
  modifiee_le timestamptz not null default now()
);

create table fichiers (
  id uuid primary key default gen_random_uuid(),
  check_in_id uuid not null references check_ins(id) on delete cascade,
  chemin text not null unique,
  type text not null check (type in ('photo','video','document'))
);

-- Vidéos et corrections
create table dossiers (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  seance_prevue_id uuid not null references seances_prevues(id) deferrable initially deferred,
  nom text not null,
  semaine date not null check (extract(isodow from semaine) = 1)
);

create table videos (
  id uuid primary key default gen_random_uuid(),
  dossier_id uuid not null references dossiers(id) on delete cascade,
  exercice_id uuid references exercices(id),
  chemin text not null unique,
  duree_s integer check (duree_s between 1 and 600),
  octets integer check (octets > 0),
  creee_le timestamptz not null default now(),
  recue_le timestamptz
);

create table corrections (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  chemin text not null unique,
  duree_s integer check (duree_s between 1 and 3600),
  a_travailler text,
  publiee_le timestamptz,
  vue_le timestamptz
);

create table corrections_videos (
  correction_id uuid not null references corrections(id) on delete cascade,
  video_id uuid not null references videos(id) on delete cascade,
  primary key (correction_id, video_id)
);

create table remarques (
  id uuid primary key default gen_random_uuid(),
  correction_id uuid not null references corrections(id) on delete cascade,
  instant_s integer not null check (instant_s >= 0),
  texte text not null
);

create unique index un_programme_actif on programmes (client_id) where statut = 'actif';

-- Fermer toutes les tables
alter table coachs enable row level security;
alter table demandes enable row level security;
alter table clients enable row level security;
alter table consentements enable row level security;
alter table appareils enable row level security;
alter table echeances enable row level security;
alter table objectifs enable row level security;
alter table objectifs_nutrition enable row level security;
alter table habitudes enable row level security;
alter table complements enable row level security;
alter table phases enable row level security;
alter table semaines enable row level security;
alter table exercices enable row level security;
alter table programmes enable row level security;
alter table seances_prevues enable row level security;
alter table exercices_prevus enable row level security;
alter table seances_realisees enable row level security;
alter table series_realisees enable row level security;
alter table journees enable row level security;
alter table mensurations enable row level security;
alter table check_ins enable row level security;
alter table questions enable row level security;
alter table reponses enable row level security;
alter table fichiers enable row level security;
alter table dossiers enable row level security;
alter table videos enable row level security;
alter table corrections enable row level security;
alter table corrections_videos enable row level security;
alter table remarques enable row level security;

commit;
