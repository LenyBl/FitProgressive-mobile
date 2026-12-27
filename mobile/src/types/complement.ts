export type CategorieComplement = "performance" | "sante" | "alimentation";

// Mêmes champs que la table SQL « complements ».
export type Complement = {
  id: string;
  categorie: CategorieComplement;
  ordre: number;
  nom: string;
  dose: string;
  moment: string | null;
  conseil: string | null;
  lien: string | null;
};
