export type DonneePartagee =
  | "pas"
  | "distance"
  | "depense_energetique"
  | "fc_repos"
  | "sommeil"
  | "frequence_cardiaque"
  | "activite_physique"
  | "seances_sportives";

// Mêmes champs que la table SQL « clients », limités à ceux affichés.
export type Client = {
  id: string;
  prenom: string;
  nom: string;
  // Vient du compte Supabase (auth.users), pas de la table « clients ».
  email: string;
  telephone: string | null;
  age: number;
  taille_cm: number | null;
  poids_depart_kg: number | null;
  debut: string | null;
  cible: string | null;
  partages_sante: DonneePartagee[];
};
