// Mêmes champs que les tables SQL « check_ins », « questions », « reponses »
// et « fichiers ».

export type TypeQuestion = "texte" | "note" | "pourcentage" | "oui_non";

export type Question = {
  id: string;
  ordre: number;
  texte: string;
  type: TypeQuestion;
  // Toujours du texte, comme en base : "4", "90", "oui" ou une phrase.
  // null = pas encore de réponse.
  reponse: string | null;
};

export type Fichier = {
  id: string;
  chemin: string;
  type: "photo" | "video" | "document";
};

export type CheckIn = {
  id: string;
  prevu_le: string;
  // null = pas encore envoyé.
  envoye_le: string | null;
  retour: string | null;
  retour_le: string | null;
  questions: Question[];
  fichiers: Fichier[];
};
