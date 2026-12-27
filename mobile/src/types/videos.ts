import type { Exercice, SeancePrevue } from "@/types/training";

// Mêmes champs que les tables SQL « dossiers », « videos », « corrections »,
// « corrections_videos » et « remarques ».

export type VideoClient = {
  id: string;
  exercice: Exercice | null;
  chemin: string;
  duree_s: number | null;
  creee_le: string;
};

export type Dossier = {
  id: string;
  seance_prevue: Omit<SeancePrevue, "exercices">;
  nom: string;
  semaine: string;
  videos: VideoClient[];
};

export type Remarque = {
  id: string;
  instant_s: number;
  texte: string;
};

export type Correction = {
  id: string;
  chemin: string;
  duree_s: number | null;
  a_travailler: string | null;
  publiee_le: string | null;
  // null = pas encore regardée, donc « Nouvelle correction ».
  vue_le: string | null;
  // Vidéos auxquelles le coach répond (table « corrections_videos »).
  video_ids: string[];
  remarques: Remarque[];
};
