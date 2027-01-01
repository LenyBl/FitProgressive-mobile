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
