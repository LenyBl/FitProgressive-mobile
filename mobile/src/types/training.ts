// Mêmes champs que les tables SQL « exercices », « programmes », « seances_prevues »,
// « exercices_prevus », « seances_realisees » et « series_realisees ».
// Les lignes liées sont imbriquées, comme les renverra Supabase.

export type Exercice = {
  id: string;
  nom: string;
};

export type ExercicePrevu = {
  id: string;
  exercice: Exercice;
  ordre: number;
  series: number;
  repetitions: string | null;
  tempo: string | null;
  repos_s: number | null;
  consigne: string | null;
};

export type SeancePrevue = {
  id: string;
  programme_id: string;
  nom: string;
  muscles: string | null;
  ordre: number;
  exercices: ExercicePrevu[];
};

export type Programme = {
  id: string;
  nom: string;
  debut: string;
  duree_semaines: number;
  fin: string | null;
  statut: "brouillon" | "actif" | "archive";
  seances: SeancePrevue[];
};

export type SerieRealisee = {
  id: string;
  exercice: Exercice;
  numero: number;
  charge_kg: number | null;
  repetitions: number | null;
};

export type SeanceRealisee = {
  id: string;
  // null pour une séance libre : son nom est alors dans « nom_libre ».
  seance_prevue: Omit<SeancePrevue, "exercices"> | null;
  nom_libre: string | null;
  semaine: string;
  faite_le: string;
  series: SerieRealisee[];
};
