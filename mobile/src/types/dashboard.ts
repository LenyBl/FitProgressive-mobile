// Mêmes champs que les tables SQL « objectifs », « objectifs_nutrition »,
// « habitudes » et « echeances ».

export type Objectif = {
  id: string;
  debut: string;
  principal: string;
  court_terme: string | null;
  long_terme: string | null;
  pas_jour: number | null;
  cardio_seances: number | null;
  cardio_minutes: number | null;
  seances_semaine: number | null;
};

export type TypeJour = "entrainement" | "repos";

export type ObjectifNutrition = {
  id: string;
  type_jour: TypeJour;
  debut: string;
  calories: number;
  proteines_g: number | null;
  glucides_g: number | null;
  lipides_g: number | null;
  fibres_g: number | null;
  eau_l: number | null;
};

export type Habitude = {
  id: string;
  ordre: number;
  texte: string;
};

export type Echeance = {
  id: string;
  date: string;
  statut: "a_venir" | "payee";
};
