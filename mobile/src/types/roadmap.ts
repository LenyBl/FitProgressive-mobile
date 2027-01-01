// Mêmes champs que les tables SQL « phases » et « semaines ».

export type Semaine = {
  id: string;
  lundi: string;
  strategie: string | null;
  organisation: string | null;
  evenement: string | null;
  note: string | null;
  ajustements: string | null;
  objectif_suivant: string | null;
};

export type Phase = {
  id: string;
  nom: string;
  ordre: number;
  semaines: Semaine[];
};

// Se déduit de « lundi », absent de la base.
export type Periode = "passee" | "actuelle" | "a_venir";

// Un chiffre de la carte d'une semaine, par exemple « 10 000 » et « Pas par jour ».
export type Indicateur = { valeur: string; libelle: string };
