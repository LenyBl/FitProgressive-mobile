// Données d'exemple, à supprimer une fois l'API branchée.
//
// Les chemins sont fictifs : aucun fichier vidéo n'existe derrière.
// Pour savoir si une vidéo est corrigée, cherchez son id dans « video_ids ».

import { EXERCICES_EXEMPLE, resumeSeance } from "@/data/training";
import type { Exercice } from "@/types/training";
import type { Correction, Dossier } from "@/types/videos";

function exercice(id: string): Exercice {
  const trouve = EXERCICES_EXEMPLE.find((e) => e.id === id);
  if (!trouve) throw new Error(`Exercice d'exemple inconnu : ${id}`);
  return trouve;
}

// Un dossier par séance. « seance_prevue.programme_id » permet de séparer
// « Programme actuel » et « Anciens programmes ».
export const DOSSIERS_EXEMPLE: Dossier[] = [
  {
    id: "dossier-force-legs",
    seance_prevue: resumeSeance("force-legs"),
    nom: "Legs",
    semaine: "2026-11-23",
    videos: [
      {
        id: "video-force-squat-2026-12-22",
        exercice: exercice("squat"),
        chemin: "exemples/video-force-squat-2026-12-22.mp4",
        duree_s: 24,
        creee_le: "2026-12-22T19:30:00+01:00",
      },
      {
        id: "video-force-presse-2026-12-22",
        exercice: exercice("presse"),
        chemin: "exemples/video-force-presse-2026-12-22.mp4",
        duree_s: 18,
        creee_le: "2026-12-22T19:30:00+01:00",
      },
      {
        id: "video-force-leg-curl-2026-12-22",
        exercice: exercice("leg_curl"),
        chemin: "exemples/video-force-leg-curl-2026-12-22.mp4",
        duree_s: 16,
        creee_le: "2026-12-22T19:30:00+01:00",
      },
      {
        id: "video-force-squat-2026-12-15",
        exercice: exercice("squat"),
        chemin: "exemples/video-force-squat-2026-12-15.mp4",
        duree_s: 21,
        creee_le: "2026-12-15T19:30:00+01:00",
      },
    ],
  },
  {
    id: "dossier-force-push",
    seance_prevue: resumeSeance("force-push"),
    nom: "Push",
    semaine: "2026-11-23",
    videos: [
      {
        id: "video-force-developpe-couche-2026-12-21",
        exercice: exercice("developpe_couche"),
        chemin: "exemples/video-force-developpe-couche-2026-12-21.mp4",
        duree_s: 22,
        creee_le: "2026-12-21T19:30:00+01:00",
      },
      {
        id: "video-force-developpe-incline-2026-12-14",
        exercice: exercice("developpe_incline"),
        chemin: "exemples/video-force-developpe-incline-2026-12-14.mp4",
        duree_s: 19,
        creee_le: "2026-12-14T19:30:00+01:00",
      },
    ],
  },
  {
    id: "dossier-force-pull",
    seance_prevue: resumeSeance("force-pull"),
    nom: "Pull",
    semaine: "2026-11-23",
    videos: [
      {
        id: "video-force-rowing-barre-2026-12-18",
        exercice: exercice("rowing_barre"),
        chemin: "exemples/video-force-rowing-barre-2026-12-18.mp4",
        duree_s: 20,
        creee_le: "2026-12-18T19:30:00+01:00",
      },
    ],
  },
  {
    id: "dossier-relance-legs",
    seance_prevue: resumeSeance("relance-legs"),
    nom: "Legs",
    semaine: "2026-11-09",
    videos: [
      {
        id: "video-relance-squat-2026-11-17",
        exercice: exercice("squat"),
        chemin: "exemples/video-relance-squat-2026-11-17.mp4",
        duree_s: 23,
        creee_le: "2026-11-17T19:30:00+01:00",
      },
      {
        id: "video-relance-presse-2026-11-17",
        exercice: exercice("presse"),
        chemin: "exemples/video-relance-presse-2026-11-17.mp4",
        duree_s: 17,
        creee_le: "2026-11-17T19:30:00+01:00",
      },
      {
        id: "video-relance-squat-2026-11-10",
        exercice: exercice("squat"),
        chemin: "exemples/video-relance-squat-2026-11-10.mp4",
        duree_s: 22,
        creee_le: "2026-11-10T19:30:00+01:00",
      },
    ],
  },
  {
    id: "dossier-relance-push",
    seance_prevue: resumeSeance("relance-push"),
    nom: "Push",
    semaine: "2026-11-09",
    videos: [
      {
        id: "video-relance-developpe-couche-2026-11-16",
        exercice: exercice("developpe_couche"),
        chemin: "exemples/video-relance-developpe-couche-2026-11-16.mp4",
        duree_s: 21,
        creee_le: "2026-11-16T19:30:00+01:00",
      },
      {
        id: "video-relance-developpe-couche-2026-11-09",
        exercice: exercice("developpe_couche"),
        chemin: "exemples/video-relance-developpe-couche-2026-11-09.mp4",
        duree_s: 20,
        creee_le: "2026-11-09T19:30:00+01:00",
      },
      {
        id: "video-relance-elevations-laterales-2026-11-09",
        exercice: exercice("elevations_laterales"),
        chemin: "exemples/video-relance-elevations-laterales-2026-11-09.mp4",
        duree_s: 15,
        creee_le: "2026-11-09T19:30:00+01:00",
      },
    ],
  },
  {
    id: "dossier-relance-pull",
    seance_prevue: resumeSeance("relance-pull"),
    nom: "Pull",
    semaine: "2026-11-09",
    videos: [
      {
        id: "video-relance-tirage-vertical-2026-11-20",
        exercice: exercice("tirage_vertical"),
        chemin: "exemples/video-relance-tirage-vertical-2026-11-20.mp4",
        duree_s: 18,
        creee_le: "2026-11-20T19:30:00+01:00",
      },
      {
        id: "video-relance-rowing-barre-2026-11-13",
        exercice: exercice("rowing_barre"),
        chemin: "exemples/video-relance-rowing-barre-2026-11-13.mp4",
        duree_s: 19,
        creee_le: "2026-11-13T19:30:00+01:00",
      },
    ],
  },
  {
    id: "dossier-decouverte-legs",
    seance_prevue: resumeSeance("decouverte-legs"),
    nom: "Legs",
    semaine: "2026-10-26",
    videos: [
      {
        id: "video-decouverte-squat-2026-11-03",
        exercice: exercice("squat"),
        chemin: "exemples/video-decouverte-squat-2026-11-03.mp4",
        duree_s: 25,
        creee_le: "2026-11-03T19:30:00+01:00",
      },
      {
        id: "video-decouverte-squat-2026-10-27",
        exercice: exercice("squat"),
        chemin: "exemples/video-decouverte-squat-2026-10-27.mp4",
        duree_s: 24,
        creee_le: "2026-10-27T19:30:00+01:00",
      },
    ],
  },
  {
    id: "dossier-decouverte-push",
    seance_prevue: resumeSeance("decouverte-push"),
    nom: "Push",
    semaine: "2026-10-26",
    videos: [
      {
        id: "video-decouverte-developpe-couche-2026-11-02",
        exercice: exercice("developpe_couche"),
        chemin: "exemples/video-decouverte-developpe-couche-2026-11-02.mp4",
        duree_s: 20,
        creee_le: "2026-11-02T19:30:00+01:00",
      },
      {
        id: "video-decouverte-developpe-couche-2026-10-26",
        exercice: exercice("developpe_couche"),
        chemin: "exemples/video-decouverte-developpe-couche-2026-10-26.mp4",
        duree_s: 22,
        creee_le: "2026-10-26T19:30:00+01:00",
      },
    ],
  },
  {
    id: "dossier-decouverte-pull",
    seance_prevue: resumeSeance("decouverte-pull"),
    nom: "Pull",
    semaine: "2026-10-26",
    videos: [
      {
        id: "video-decouverte-tirage-vertical-2026-10-30",
        exercice: exercice("tirage_vertical"),
        chemin: "exemples/video-decouverte-tirage-vertical-2026-10-30.mp4",
        duree_s: 19,
        creee_le: "2026-10-30T19:30:00+01:00",
      },
    ],
  },
];

// Corrections publiées, de la plus récente à la plus ancienne.
// Dans « a_travailler », chaque ligne est un point séparé.
export const CORRECTIONS_EXEMPLE: Correction[] = [
  {
    id: "correction-2026-12-23",
    chemin: "exemples/correction-2026-12-23.mp4",
    duree_s: 278,
    a_travailler: "Garder la barre au-dessus du milieu du pied.\nGainer avant de descendre et garder la poitrine haute.",
    publiee_le: "2026-12-23T12:00:00+01:00",
    vue_le: null,
    video_ids: [
      "video-force-squat-2026-12-22",
      "video-force-presse-2026-12-22",
    ],
    remarques: [
      {
        id: "correction-2026-12-23-1",
        instant_s: 24,
        texte: "Squat : le buste plonge en bas du mouvement, la barre passe devant les orteils.",
      },
      {
        id: "correction-2026-12-23-2",
        instant_s: 70,
        texte: "Squat : bonne profondeur, le bassin reste stable.",
      },
      {
        id: "correction-2026-12-23-3",
        instant_s: 125,
        texte: "Squat : pousse avec tout le pied pour remonter.",
      },
      {
        id: "correction-2026-12-23-4",
        instant_s: 192,
        texte: "Presse : amplitude parfaite, ralentis un peu la descente.",
      },
    ],
  },
  {
    id: "correction-2026-12-16",
    chemin: "exemples/correction-2026-12-16.mp4",
    duree_s: 132,
    a_travailler: "Garder la même vitesse de descente sur toutes les séries.",
    publiee_le: "2026-12-16T12:00:00+01:00",
    vue_le: "2026-12-16T20:10:00+01:00",
    video_ids: [
      "video-force-squat-2026-12-15",
    ],
    remarques: [
      {
        id: "correction-2026-12-16-1",
        instant_s: 18,
        texte: "Squat : bon placement des pieds.",
      },
      {
        id: "correction-2026-12-16-2",
        instant_s: 64,
        texte: "Squat : la descente accélère sur les dernières répétitions.",
      },
    ],
  },
  {
    id: "correction-2026-11-18",
    chemin: "exemples/correction-2026-11-18.mp4",
    duree_s: 165,
    a_travailler: "Ouvrir les genoux dans l’axe des pieds.",
    publiee_le: "2026-11-18T12:00:00+01:00",
    vue_le: "2026-11-18T21:00:00+01:00",
    video_ids: [
      "video-relance-squat-2026-11-17",
      "video-relance-presse-2026-11-17",
    ],
    remarques: [
      {
        id: "correction-2026-11-18-1",
        instant_s: 32,
        texte: "Squat : les genoux rentrent à la remontée.",
      },
      {
        id: "correction-2026-11-18-2",
        instant_s: 105,
        texte: "Presse : bas du dos bien collé, continue.",
      },
    ],
  },
  {
    id: "correction-2026-11-10",
    chemin: "exemples/correction-2026-11-10.mp4",
    duree_s: 118,
    a_travailler: "Garder les omoplates serrées pendant toute la série.",
    publiee_le: "2026-11-10T12:00:00+01:00",
    vue_le: "2026-11-10T19:45:00+01:00",
    video_ids: [
      "video-relance-developpe-couche-2026-11-09",
    ],
    remarques: [
      {
        id: "correction-2026-11-10-1",
        instant_s: 27,
        texte: "Développé couché : les épaules avancent en haut du mouvement.",
      },
    ],
  },
  {
    id: "correction-2026-11-04",
    chemin: "exemples/correction-2026-11-04.mp4",
    duree_s: 150,
    a_travailler: "Descendre un peu plus bas, sans perdre le gainage.",
    publiee_le: "2026-11-04T12:00:00+01:00",
    vue_le: "2026-11-04T18:30:00+01:00",
    video_ids: [
      "video-decouverte-squat-2026-11-03",
    ],
    remarques: [
      {
        id: "correction-2026-11-04-1",
        instant_s: 41,
        texte: "Squat : arrête-toi quand les cuisses sont parallèles au sol.",
      },
    ],
  },
  {
    id: "correction-2026-10-27",
    chemin: "exemples/correction-2026-10-27.mp4",
    duree_s: 126,
    a_travailler: "Poser les pieds à plat et garder les poignets droits.",
    publiee_le: "2026-10-27T12:00:00+01:00",
    vue_le: "2026-10-27T20:20:00+01:00",
    video_ids: [
      "video-decouverte-developpe-couche-2026-10-26",
    ],
    remarques: [
      {
        id: "correction-2026-10-27-1",
        instant_s: 22,
        texte: "Développé couché : les poignets cassent vers l’arrière.",
      },
    ],
  },
];
