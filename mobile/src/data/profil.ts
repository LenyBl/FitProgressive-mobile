// Données d'exemple, à supprimer une fois l'API branchée.

import type { Client, DonneePartagee } from "@/types/profil";

export const CLIENT_EXEMPLE: Client = {
  id: "client-1",
  prenom: "Thomas",
  nom: "Renaud",
  email: "thomas.renaud@exemple.fr",
  telephone: "06 12 34 56 78",
  age: 31,
  taille_cm: 181,
  poids_depart_kg: 89.6,
  debut: "2026-10-26",
  cible: "2027-04-11",
  partages_sante: ["pas", "fc_repos", "sommeil"],
};

// Pour dessiner les écrans vides : rien n'est encore préparé par le coach.
export const CLIENT_NOUVEAU_EXEMPLE: Client = {
  id: "client-2",
  prenom: "Camille",
  nom: "Morel",
  email: "camille.morel@exemple.fr",
  telephone: "06 12 34 56 78",
  age: 27,
  taille_cm: 168,
  poids_depart_kg: 64,
  debut: null,
  cible: null,
  partages_sante: [],
};

// Libellés des interrupteurs « Données partagées », dans l'ordre d'affichage.
// Ce n'est pas un exemple : cette liste reste après le branchement de l'API.
export const DONNEES_PARTAGEES: { cle: DonneePartagee; titre: string }[] = [
  { cle: "pas", titre: "Pas" },
  { cle: "distance", titre: "Distance" },
  { cle: "depense_energetique", titre: "Dépense énergétique" },
  { cle: "fc_repos", titre: "Fréquence cardiaque au repos" },
  { cle: "sommeil", titre: "Sommeil" },
  { cle: "frequence_cardiaque", titre: "Fréquence cardiaque" },
  { cle: "activite_physique", titre: "Activité physique" },
  { cle: "seances_sportives", titre: "Séances sportives" },
];
