export type Note = 1 | 2 | 3 | 4 | 5;

// Mêmes champs que la table SQL « journees ».
// null = non renseigné, à ne jamais compter comme zéro.
export type Journee = {
  date: string;
  poids_kg: number | null;
  fc_repos: number | null;
  coucher: string | null;
  reveil: string | null;
  sommeil_qualite: Note | null;
  calories: number | null;
  proteines_g: number | null;
  glucides_g: number | null;
  lipides_g: number | null;
  fibres_g: number | null;
  sel_g: number | null;
  eau_l: number | null;
  faim: Note | null;
  digestion: Note | null;
  energie: Note | null;
  stress: Note | null;
  hors_programme: boolean | null;
  troubles_digestifs: boolean | null;
  pas: number | null;
  cardio_min: number | null;
};

// Mêmes champs que la table SQL « mensurations ». « semaine » est un lundi.
export type Mensuration = {
  semaine: string;
  epaules_cm: number | null;
  poitrine_cm: number | null;
  taille_cm: number | null;
  fessiers_cm: number | null;
  cuisse_droite_cm: number | null;
  cuisse_gauche_cm: number | null;
  bras_droit_cm: number | null;
  bras_gauche_cm: number | null;
  masse_grasse_pct: number | null;
};
