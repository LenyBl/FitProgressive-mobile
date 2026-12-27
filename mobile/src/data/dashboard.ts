// Données d'exemple, à supprimer une fois l'API branchée.
//
// Le Dashboard réutilise aussi :
// - CLIENT_EXEMPLE (profil.ts) : nom, âge, taille, dates, poids de départ
// - JOURNEES_EXEMPLE (tracking.ts) : poids, courbe, moyenne de nutrition
// - CHECK_INS_EXEMPLE (check-in.ts) : prochain check-in
// - CORRECTIONS_EXEMPLE (videos.ts) : bandeau « Correction disponible »

import type { Echeance, Habitude, Objectif, ObjectifNutrition } from "@/types/dashboard";

export const OBJECTIF_EXEMPLE: Objectif = {
  id: "objectif-1",
  debut: "2026-10-26",
  principal: "Atteindre 80 kg en gardant sa force",
  court_terme: "Force",
  long_terme: "Recomposition corporelle",
  pas_jour: 10000,
  cardio_seances: 3,
  cardio_minutes: 25,
  seances_semaine: 3,
};

export const OBJECTIFS_NUTRITION_EXEMPLE: ObjectifNutrition[] = [
  {
    id: "nutrition-entrainement",
    type_jour: "entrainement",
    debut: "2026-10-26",
    calories: 2450,
    proteines_g: 180,
    glucides_g: 270,
    lipides_g: 72,
    fibres_g: 35,
    eau_l: 4.2,
  },
  {
    id: "nutrition-repos",
    type_jour: "repos",
    debut: "2026-10-26",
    calories: 2150,
    proteines_g: 180,
    glucides_g: 190,
    lipides_g: 74,
    fibres_g: 35,
    eau_l: 4.2,
  },
];

export const HABITUDES_EXEMPLE: Habitude[] = [
  { id: "habitude-1", ordre: 1, texte: "5 g de sel par jour" },
  { id: "habitude-2", ordre: 2, texte: "1 litre d’eau pour 20 kg de poids, soit 4,2 L" },
  { id: "habitude-3", ordre: 3, texte: "Peser les aliments crus" },
  { id: "habitude-4", ordre: 4, texte: "Minimum 7 heures de sommeil" },
  { id: "habitude-5", ordre: 5, texte: "2 caféines maximum, aucune après 16 h" },
  { id: "habitude-6", ordre: 6, texte: "Porter sa montre connectée" },
  { id: "habitude-7", ordre: 7, texte: "Envoyer son check-in le jour prévu" },
];

export const ECHEANCES_EXEMPLE: Echeance[] = [
  { id: "echeance-1", date: "2026-11-01", statut: "payee" },
  { id: "echeance-2", date: "2026-12-01", statut: "payee" },
  { id: "echeance-3", date: "2027-01-01", statut: "a_venir" },
];
