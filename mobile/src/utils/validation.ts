// Chaque fonction renvoie un message d'erreur, ou "" si la valeur est valide.

const NOM = /^[A-Za-zÀ-ÖØ-öø-ɏ][A-Za-zÀ-ÖØ-öø-ɏ\u0300-\u036F '’-]*$/;
const EMAIL =
  /^[A-Za-z0-9_%+-]+(\.[A-Za-z0-9_%+-]+)*@([A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
// Numéro français (06..., +336...) ou international (+ suivi de 8 à 15 chiffres)
const TELEPHONE = /^(0[1-9]\d{8}|\+33[1-9]\d{8}|\+(?!33)[1-9]\d{7,14})$/;

export function erreurNom(valeur: string) {
  return NOM.test(valeur.trim())
    ? ""
    : "Lettres, espaces, tirets et apostrophes uniquement.";
}

export function erreurNomComplet(valeur: string) {
  return erreurNom(valeur) || (/\s/.test(valeur.trim()) ? "" : "Indiquez le prénom et le nom.");
}

function erreurEntier(valeur: string, min: number, max: number, message: string) {
  const nombre = Number(valeur);
  return /^\d+$/.test(valeur) && nombre >= min && nombre <= max ? "" : message;
}

export function erreurAge(valeur: string) {
  return erreurEntier(valeur, 16, 99, "L’âge doit être compris entre 16 et 99 ans.");
}

export function estMineur(age: string) {
  return !erreurAge(age) && Number(age) < 18;
}

export function erreurTaille(valeur: string) {
  return erreurEntier(valeur, 50, 250, "La taille doit être comprise entre 50 et 250 cm.");
}

export function erreurPoids(valeur: string) {
  const nombre = Number(valeur.replace(",", "."));
  return /^\d+([.,]\d)?$/.test(valeur) && nombre >= 20 && nombre <= 300
    ? ""
    : "Le poids doit être compris entre 20 et 300 kg (ex. : 72,5).";
}

export function erreurTelephone(valeur: string) {
  return TELEPHONE.test(valeur.replace(/[\s.-]/g, ""))
    ? ""
    : "Numéro invalide (ex. : 06 12 34 56 78).";
}

export function erreurEmail(valeur: string) {
  return EMAIL.test(valeur.trim())
    ? ""
    : "Adresse email invalide (ex. : nom@exemple.fr).";
}

// Filtres appliqués pendant la saisie
export const sansChiffres = (valeur: string) => valeur.replace(/\d/g, "");
export const chiffresSeulement = (valeur: string) => valeur.replace(/\D/g, "");
export const decimalSeulement = (valeur: string) => valeur.replace(/[^\d.,]/g, "");
export const telephoneSeulement = (valeur: string) => valeur.replace(/[^\d+\s.-]/g, "");
