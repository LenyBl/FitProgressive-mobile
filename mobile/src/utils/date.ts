// « 2025-04-11 » devient « 11 avril 2025 ».
// Le fuseau UTC évite un décalage d'un jour selon le fuseau du téléphone.
export function formaterDate(dateIso: string): string {
  return new Date(dateIso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// « 2026-12-14 » devient « 14 déc. ».
export function formaterDateCourte(dateIso: string): string {
  return new Date(dateIso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

// ajouterJours("2026-12-28", 6) donne « 2027-01-03 ».
export function ajouterJours(dateIso: string, jours: number): string {
  const date = new Date(dateIso);
  date.setUTCDate(date.getUTCDate() + jours);
  return date.toISOString().slice(0, 10);
}
