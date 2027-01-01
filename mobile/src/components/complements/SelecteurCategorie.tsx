import { SelecteurGlissant } from "@/components/commun/SelecteurGlissant";
import type { CategorieComplement } from "@/types/complement";

const CATEGORIES: { cle: CategorieComplement; titre: string }[] = [
  { cle: "performance", titre: "Performance" },
  { cle: "sante", titre: "Santé" },
  { cle: "alimentation", titre: "Alimentation" },
];

type Props = {
  selection: CategorieComplement;
  onChange: (categorie: CategorieComplement) => void;
};

export function SelecteurCategorie(props: Props) {
  return <SelecteurGlissant options={CATEGORIES} {...props} />;
}
