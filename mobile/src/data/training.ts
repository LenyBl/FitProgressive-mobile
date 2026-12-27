// Données d'exemple, à supprimer une fois l'API branchée.

import type { Exercice, Programme, SeancePrevue, SeanceRealisee, SerieRealisee } from "@/types/training";

const EXERCICES = {
  developpe_couche: { id: "developpe_couche", nom: "Développé couché" },
  developpe_incline: { id: "developpe_incline", nom: "Développé incliné" },
  elevations_laterales: { id: "elevations_laterales", nom: "Élévations latérales" },
  extension_triceps: { id: "extension_triceps", nom: "Extension triceps" },
  tirage_vertical: { id: "tirage_vertical", nom: "Tirage vertical" },
  rowing_barre: { id: "rowing_barre", nom: "Rowing barre" },
  elevations_arriere: { id: "elevations_arriere", nom: "Élévations arrière" },
  curl_incline: { id: "curl_incline", nom: "Curl incliné" },
  squat: { id: "squat", nom: "Squat" },
  presse: { id: "presse", nom: "Presse" },
  leg_curl: { id: "leg_curl", nom: "Leg curl" },
  extension_jambes: { id: "extension_jambes", nom: "Extension de jambes" },
} satisfies Record<string, Exercice>;

type CleExercice = keyof typeof EXERCICES;

export const EXERCICES_EXEMPLE: Exercice[] = Object.values(EXERCICES);

// ---------- Ce que le coach a préparé ----------

// Les trois programmes d'exemple partagent les mêmes séances Push, Pull et Legs.
// Seul le nombre de séries au squat change : une de plus dans le Bloc Force.
function seancesPrevues(programme_id: string, seriesSquat: number): SeancePrevue[] {
  const push = `${programme_id}-push`;
  const pull = `${programme_id}-pull`;
  const legs = `${programme_id}-legs`;

  return [
    {
      id: push,
      programme_id,
      nom: "Push",
      muscles: "Pectoraux, épaules, triceps",
      ordre: 1,
      exercices: [
        {
          id: `${push}-1`,
          exercice: EXERCICES.developpe_couche,
          ordre: 1,
          series: 4,
          repetitions: "8 à 12",
          tempo: "3-1-1",
          repos_s: 150,
          consigne: "Omoplates serrées, descente contrôlée jusqu’au bas des pectoraux.",
        },
        {
          id: `${push}-2`,
          exercice: EXERCICES.developpe_incline,
          ordre: 2,
          series: 3,
          repetitions: "8 à 12",
          tempo: "3-0-1",
          repos_s: 120,
          consigne: "Banc à 30 degrés, coudes à 45 degrés du buste.",
        },
        {
          id: `${push}-3`,
          exercice: EXERCICES.elevations_laterales,
          ordre: 3,
          series: 3,
          repetitions: "12 à 15",
          tempo: "2-1-2",
          repos_s: 75,
          consigne: "Monter à hauteur d’épaules, sans élan.",
        },
        {
          id: `${push}-4`,
          exercice: EXERCICES.extension_triceps,
          ordre: 4,
          series: 3,
          repetitions: "10 à 15",
          tempo: "2-0-1",
          repos_s: 75,
          consigne: "Coudes fixes, extension complète.",
        },
      ],
    },
    {
      id: pull,
      programme_id,
      nom: "Pull",
      muscles: "Dos, arrière d’épaules, biceps",
      ordre: 2,
      exercices: [
        {
          id: `${pull}-1`,
          exercice: EXERCICES.tirage_vertical,
          ordre: 1,
          series: 3,
          repetitions: "8 à 12",
          tempo: "3-1-1",
          repos_s: 120,
          consigne: "Tirer les coudes vers les hanches.",
        },
        {
          id: `${pull}-2`,
          exercice: EXERCICES.rowing_barre,
          ordre: 2,
          series: 3,
          repetitions: "8 à 10",
          tempo: "2-1-1",
          repos_s: 120,
          consigne: "Buste fixe à 45 degrés, barre au nombril.",
        },
        {
          id: `${pull}-3`,
          exercice: EXERCICES.elevations_arriere,
          ordre: 3,
          series: 3,
          repetitions: "12 à 15",
          tempo: "2-1-2",
          repos_s: 75,
          consigne: "Charge légère, bras presque tendus.",
        },
        {
          id: `${pull}-4`,
          exercice: EXERCICES.curl_incline,
          ordre: 4,
          series: 3,
          repetitions: "10 à 12",
          tempo: "3-0-1",
          repos_s: 75,
          consigne: "Épaules en arrière, sans balancer.",
        },
      ],
    },
    {
      id: legs,
      programme_id,
      nom: "Legs",
      muscles: "Quadriceps, ischios, fessiers",
      ordre: 3,
      exercices: [
        {
          id: `${legs}-1`,
          exercice: EXERCICES.squat,
          ordre: 1,
          series: seriesSquat,
          repetitions: "6 à 8",
          tempo: "3-1-1",
          repos_s: 180,
          consigne: "Gainer avant de descendre, pousser avec tout le pied.",
        },
        {
          id: `${legs}-2`,
          exercice: EXERCICES.presse,
          ordre: 2,
          series: 3,
          repetitions: "10 à 12",
          tempo: "3-0-1",
          repos_s: 120,
          consigne: "Descente lente, bas du dos collé au dossier.",
        },
        {
          id: `${legs}-3`,
          exercice: EXERCICES.leg_curl,
          ordre: 3,
          series: 3,
          repetitions: "10 à 12",
          tempo: "2-1-2",
          repos_s: 90,
          consigne: "Bassin plaqué sur le banc, retour contrôlé.",
        },
        {
          id: `${legs}-4`,
          exercice: EXERCICES.extension_jambes,
          ordre: 4,
          series: 3,
          repetitions: "12 à 15",
          tempo: "2-1-2",
          repos_s: 75,
          consigne: "Marquer une pause jambes tendues.",
        },
      ],
    },
  ];
}

// Du plus récent au plus ancien. Un seul programme est « actif ».
export const PROGRAMMES_EXEMPLE: Programme[] = [
  {
    id: "force",
    nom: "Bloc Force",
    debut: "2026-11-23",
    duree_semaines: 8,
    fin: null,
    statut: "actif",
    seances: seancesPrevues("force", 4),
  },
  {
    id: "relance",
    nom: "Bloc Relance",
    debut: "2026-11-09",
    duree_semaines: 2,
    fin: "2026-11-22",
    statut: "archive",
    seances: seancesPrevues("relance", 3),
  },
  {
    id: "decouverte",
    nom: "Bloc Découverte",
    debut: "2026-10-26",
    duree_semaines: 8,
    fin: "2026-11-08",
    statut: "archive",
    seances: seancesPrevues("decouverte", 3),
  },
];

// ---------- Ce que le client a fait ----------

// Séance prévue sans la liste de ses exercices, pour les données qui y renvoient.
export function resumeSeance(id: string): Omit<SeancePrevue, "exercices"> {
  const seance = PROGRAMMES_EXEMPLE.flatMap(({ seances }) => seances).find((s) => s.id === id);
  if (!seance) throw new Error(`Séance d'exemple inconnue : ${id}`);
  const { programme_id, nom, muscles, ordre } = seance;
  return { id, programme_id, nom, muscles, ordre };
}

// Écriture courte des séries : exercice: [[charge_kg, repetitions], ...]
function seance(
  seance_prevue_id: string,
  semaine: string,
  faite_le: string,
  charges: Partial<Record<CleExercice, [number, number][]>>,
): SeanceRealisee {
  const id = `${seance_prevue_id}-${faite_le}`;
  const series: SerieRealisee[] = (Object.keys(charges) as CleExercice[]).flatMap((cle) =>
    (charges[cle] ?? []).map(([charge_kg, repetitions], i) => ({
      id: `${id}-${cle}-${i + 1}`,
      exercice: EXERCICES[cle],
      numero: i + 1,
      charge_kg,
      repetitions,
    })),
  );
  return {
    id,
    seance_prevue: resumeSeance(seance_prevue_id),
    nom_libre: null,
    semaine,
    faite_le,
    series,
  };
}

// Séance Pull de la semaine 9, commencée mais pas encore validée.
// Elle n'est donc pas dans SEANCES_REALISEES_EXEMPLE.
export const SEANCE_EN_COURS_EXEMPLE: SeanceRealisee = seance(
  "force-pull",
  "2026-12-21",
  "2026-12-23",
  { tirage_vertical: [[60, 12], [65, 11]] },
);

// Séances validées, de la plus récente à la plus ancienne.
// La colonne « Précédent » vient de la dernière séance ayant le même exercice.
export const SEANCES_REALISEES_EXEMPLE: SeanceRealisee[] = [
  seance("force-legs", "2026-12-21", "2026-12-22", {
    squat: [[80, 8], [85, 6], [85, 6], [80, 8]],
    presse: [[160, 12], [170, 10], [170, 10]],
    leg_curl: [[45, 12], [47.5, 10], [47.5, 10]],
    extension_jambes: [[50, 15], [55, 12], [55, 12]],
  }),
  seance("force-push", "2026-12-21", "2026-12-21", {
    developpe_couche: [[40, 12], [45, 10], [45, 9], [42.5, 10]],
    developpe_incline: [[35, 10], [35, 9], [35, 8]],
    elevations_laterales: [[10, 14], [10, 13], [10, 12]],
    extension_triceps: [[27.5, 13], [27.5, 12], [27.5, 11]],
  }),
  seance("force-pull", "2026-12-14", "2026-12-18", {
    tirage_vertical: [[60, 12], [65, 10], [65, 9]],
    rowing_barre: [[60, 10], [60, 10], [62.5, 8]],
    elevations_arriere: [[7.5, 15], [7.5, 15], [7.5, 14]],
    curl_incline: [[12.5, 12], [12.5, 11], [12.5, 10]],
  }),
  seance("force-legs", "2026-12-14", "2026-12-15", {
    squat: [[80, 8], [85, 5], [85, 5]],
    presse: [[155, 12], [165, 10], [165, 9]],
    leg_curl: [[42.5, 12], [45, 10], [45, 9]],
    extension_jambes: [[47.5, 15], [52.5, 12], [52.5, 11]],
  }),
  seance("force-push", "2026-12-14", "2026-12-14", {
    developpe_couche: [[40, 11], [45, 10], [45, 8], [42.5, 10]],
    developpe_incline: [[32.5, 11], [32.5, 10], [32.5, 9]],
    elevations_laterales: [[9, 15], [9, 14], [9, 13]],
    extension_triceps: [[25, 14], [25, 13], [25, 12]],
  }),
  seance("force-pull", "2026-12-07", "2026-12-11", {
    tirage_vertical: [[57.5, 12], [62.5, 10], [62.5, 8]],
    rowing_barre: [[57.5, 10], [57.5, 9], [60, 7]],
    elevations_arriere: [[7.5, 15], [7.5, 14], [7.5, 13]],
    curl_incline: [[12.5, 12], [12.5, 11], [12.5, 10]],
  }),
  seance("force-legs", "2026-12-07", "2026-12-08", {
    squat: [[80, 8], [82.5, 6], [82.5, 6]],
    presse: [[150, 12], [160, 10], [160, 9]],
    leg_curl: [[42.5, 12], [45, 10], [45, 9]],
    extension_jambes: [[47.5, 15], [52.5, 12], [52.5, 11]],
  }),
  seance("force-push", "2026-12-07", "2026-12-07", {
    developpe_couche: [[37.5, 12], [42.5, 9], [42.5, 9], [40, 9]],
    developpe_incline: [[32.5, 10], [32.5, 9], [32.5, 8]],
    elevations_laterales: [[9, 14], [9, 13], [9, 12]],
    extension_triceps: [[25, 13], [25, 12], [25, 11]],
  }),
  seance("force-pull", "2026-11-30", "2026-12-04", {
    tirage_vertical: [[55, 12], [60, 10], [60, 9]],
    rowing_barre: [[55, 10], [55, 10], [57.5, 8]],
    elevations_arriere: [[7.5, 15], [7.5, 14], [7.5, 13]],
    curl_incline: [[12.5, 10], [12.5, 9], [12.5, 8]],
  }),
  seance("force-legs", "2026-11-30", "2026-12-01", {
    squat: [[77.5, 8], [80, 7], [80, 6]],
    presse: [[145, 12], [155, 10], [155, 9]],
    leg_curl: [[40, 12], [42.5, 10], [42.5, 9]],
    extension_jambes: [[45, 15], [50, 12], [50, 11]],
  }),
  seance("force-push", "2026-11-30", "2026-11-30", {
    developpe_couche: [[37.5, 11], [42.5, 10], [42.5, 8], [40, 10]],
    developpe_incline: [[30, 11], [30, 10], [30, 9]],
    elevations_laterales: [[8, 15], [8, 14], [8, 13]],
    extension_triceps: [[22.5, 14], [22.5, 13], [22.5, 12]],
  }),
  seance("force-pull", "2026-11-23", "2026-11-27", {
    tirage_vertical: [[55, 12], [60, 10], [60, 8]],
    rowing_barre: [[55, 10], [55, 9], [57.5, 7]],
    elevations_arriere: [[7.5, 14], [7.5, 13], [7.5, 12]],
    curl_incline: [[10, 12], [10, 11], [10, 10]],
  }),
  seance("force-legs", "2026-11-23", "2026-11-24", {
    squat: [[75, 8], [77.5, 6], [77.5, 6]],
    presse: [[140, 12], [150, 10], [150, 9]],
    leg_curl: [[40, 12], [42.5, 10], [42.5, 9]],
    extension_jambes: [[45, 15], [50, 12], [50, 11]],
  }),
  seance("force-push", "2026-11-23", "2026-11-23", {
    developpe_couche: [[37.5, 12], [42.5, 9], [42.5, 9], [40, 9]],
    developpe_incline: [[30, 10], [30, 9], [30, 8]],
    elevations_laterales: [[8, 14], [8, 13], [8, 12]],
    extension_triceps: [[22.5, 13], [22.5, 12], [22.5, 11]],
  }),
  seance("relance-pull", "2026-11-16", "2026-11-20", {
    tirage_vertical: [[52.5, 12], [57.5, 10], [57.5, 9]],
    rowing_barre: [[55, 10], [55, 10], [57.5, 8]],
    elevations_arriere: [[5, 15], [5, 14], [5, 13]],
    curl_incline: [[10, 12], [10, 11], [10, 10]],
  }),
  seance("relance-legs", "2026-11-16", "2026-11-17", {
    squat: [[72.5, 8], [75, 7], [75, 6]],
    presse: [[135, 12], [145, 10], [145, 9]],
    leg_curl: [[37.5, 12], [40, 10], [40, 9]],
    extension_jambes: [[42.5, 15], [47.5, 12], [47.5, 11]],
  }),
  seance("relance-push", "2026-11-16", "2026-11-16", {
    developpe_couche: [[37.5, 11], [42.5, 10], [42.5, 8], [40, 10]],
    developpe_incline: [[27.5, 11], [27.5, 10], [27.5, 9]],
    elevations_laterales: [[7, 15], [7, 14], [7, 13]],
    extension_triceps: [[20, 14], [20, 13], [20, 12]],
  }),
  seance("relance-pull", "2026-11-09", "2026-11-13", {
    tirage_vertical: [[52.5, 12], [57.5, 10], [57.5, 8]],
    rowing_barre: [[52.5, 10], [52.5, 9], [55, 7]],
    elevations_arriere: [[5, 15], [5, 14], [5, 13]],
    curl_incline: [[10, 12], [10, 11], [10, 10]],
  }),
  seance("relance-legs", "2026-11-09", "2026-11-10", {
    squat: [[70, 8], [72.5, 6], [72.5, 6]],
    presse: [[130, 12], [140, 10], [140, 9]],
    leg_curl: [[37.5, 12], [40, 10], [40, 9]],
    extension_jambes: [[42.5, 15], [47.5, 12], [47.5, 11]],
  }),
  seance("relance-push", "2026-11-09", "2026-11-09", {
    developpe_couche: [[35, 12], [40, 10], [40, 9], [37.5, 10]],
    developpe_incline: [[27.5, 10], [27.5, 9], [27.5, 8]],
    elevations_laterales: [[7, 14], [7, 13], [7, 12]],
    extension_triceps: [[20, 13], [20, 12], [20, 11]],
  }),
  seance("decouverte-pull", "2026-11-02", "2026-11-06", {
    tirage_vertical: [[50, 12], [55, 10], [55, 9]],
    rowing_barre: [[52.5, 10], [52.5, 10], [55, 8]],
    elevations_arriere: [[5, 15], [5, 14], [5, 13]],
    curl_incline: [[10, 12], [10, 11], [10, 10]],
  }),
  seance("decouverte-legs", "2026-11-02", "2026-11-03", {
    squat: [[67.5, 8], [70, 7], [70, 6]],
    presse: [[125, 12], [135, 10], [135, 9]],
    leg_curl: [[35, 12], [37.5, 10], [37.5, 9]],
    extension_jambes: [[40, 15], [45, 12], [45, 11]],
  }),
  seance("decouverte-push", "2026-11-02", "2026-11-02", {
    developpe_couche: [[35, 12], [40, 9], [40, 8], [37.5, 9]],
    developpe_incline: [[25, 11], [25, 10], [25, 9]],
    elevations_laterales: [[6, 15], [6, 14], [6, 13]],
    extension_triceps: [[17.5, 14], [17.5, 13], [17.5, 12]],
  }),
  seance("decouverte-pull", "2026-10-26", "2026-10-30", {
    tirage_vertical: [[50, 12], [55, 10], [55, 8]],
    rowing_barre: [[52.5, 10], [52.5, 9], [55, 7]],
    elevations_arriere: [[5, 15], [5, 14], [5, 13]],
    curl_incline: [[10, 12], [10, 11], [10, 10]],
  }),
  seance("decouverte-legs", "2026-10-26", "2026-10-27", {
    squat: [[65, 8], [67.5, 6], [67.5, 6]],
    presse: [[120, 12], [130, 10], [130, 9]],
    leg_curl: [[35, 12], [37.5, 10], [37.5, 9]],
    extension_jambes: [[40, 15], [45, 12], [45, 11]],
  }),
  seance("decouverte-push", "2026-10-26", "2026-10-26", {
    developpe_couche: [[35, 12], [37.5, 10], [37.5, 9], [35, 10]],
    developpe_incline: [[25, 10], [25, 9], [25, 8]],
    elevations_laterales: [[6, 14], [6, 13], [6, 12]],
    extension_triceps: [[17.5, 13], [17.5, 12], [17.5, 11]],
  }),
];
