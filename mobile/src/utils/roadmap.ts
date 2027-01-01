import type { Objectif, ObjectifNutrition } from "@/types/dashboard";
import type { Indicateur, Periode } from "@/types/roadmap";
import type { Journee } from "@/types/tracking";
import type { Programme } from "@/types/training";

// Lundi de la semaine en cours, au format « 2026-12-28 ».
// On part du jour affiché par le téléphone, puis on calcule en UTC
// pour éviter les décalages liés au changement d'heure.
export function lundiDeLaSemaine(date: Date): string {
  const joursDepuisLundi = (date.getDay() + 6) % 7;
  return new Date(
    Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate() - joursDepuisLundi,
    ),
  )
    .toISOString()
    .slice(0, 10);
}

export function periodeDeSemaine(
  lundi: string,
  aujourdhui: Date = new Date(),
): Periode {
  const lundiSemaine = lundi.slice(0, 10);
  const lundiActuel = lundiDeLaSemaine(aujourdhui);
  if (lundiSemaine < lundiActuel) return "passee";
  if (lundiSemaine > lundiActuel) return "a_venir";
  return "actuelle";
}

type Suivi = {
  journees: Journee[];
  objectifs: Objectif[];
  nutrition: ObjectifNutrition[];
  programmes: Programme[];
};

// Les chiffres d'une semaine : poids mesuré, puis objectifs fixés par le coach.
// Un objectif non renseigné n'est pas affiché.
export function indicateursDeSemaine(
  lundi: string,
  dimanche: string,
  periode: Periode,
  { journees, objectifs, nutrition, programmes }: Suivi,
): Indicateur[] {
  // Objectif en vigueur : le dernier commencé avant la fin de la semaine.
  const enVigueur = <T extends { debut: string }>(elements: T[]) =>
    elements
      .filter(({ debut }) => debut <= dimanche)
      .sort((a, b) => b.debut.localeCompare(a.debut))
      .at(0);

  const objectif = enVigueur(objectifs);
  const entrainement = enVigueur(
    nutrition.filter(({ type_jour }) => type_jour === "entrainement"),
  );
  const repos = enVigueur(
    nutrition.filter(({ type_jour }) => type_jour === "repos"),
  );
  const programme = enVigueur(
    programmes.filter(({ statut }) => statut !== "brouillon"),
  );

  const indicateurs: Indicateur[] = [
    {
      valeur:
        periode === "a_venir"
          ? "À venir"
          : poidsMoyen(journees, lundi, dimanche),
      libelle: "Poids moyen",
    },
  ];

  if (objectif?.pas_jour != null) {
    indicateurs.push({
      valeur: objectif.pas_jour.toLocaleString("fr-FR"),
      libelle: "Pas par jour",
    });
  }
  if (entrainement) {
    indicateurs.push({
      valeur: entrainement.calories.toLocaleString("fr-FR"),
      libelle: "kcal, entraînement",
    });
  }
  if (repos) {
    indicateurs.push({
      valeur: repos.calories.toLocaleString("fr-FR"),
      libelle: "kcal, repos",
    });
  }
  if (objectif?.cardio_seances != null && objectif.cardio_minutes != null) {
    indicateurs.push({
      valeur: `${objectif.cardio_seances} × ${objectif.cardio_minutes} min`,
      libelle: "Cardio",
    });
  }
  if (objectif?.seances_semaine != null) {
    const noms = [...(programme?.seances ?? [])]
      .sort((a, b) => a.ordre - b.ordre)
      .map(({ nom }) => nom);
    indicateurs.push({
      valeur: `${objectif.seances_semaine} séance${objectif.seances_semaine > 1 ? "s" : ""}`,
      libelle: noms.join(", ") || "Par semaine",
    });
  }
  return indicateurs;
}

// Moyenne des jours pesés : un jour sans pesée ne compte pas comme zéro.
function poidsMoyen(
  journees: Journee[],
  lundi: string,
  dimanche: string,
): string {
  const poids = journees
    .filter(({ date }) => date >= lundi && date <= dimanche)
    .map(({ poids_kg }) => poids_kg)
    .filter((valeur) => valeur !== null);
  if (poids.length === 0) return "Aucune pesée";

  const moyenne = poids.reduce((acc, valeur) => acc + valeur, 0) / poids.length;
  return `${moyenne.toLocaleString("fr-FR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })} kg`;
}
