import { SelecteurGlissant } from "@/components/commun/SelecteurGlissant";
import type { Periode } from "@/types/roadmap";

const PERIODES: { cle: Periode; titre: string }[] = [
  { cle: "passee", titre: "Passée" },
  { cle: "actuelle", titre: "Actuelle" },
  { cle: "a_venir", titre: "À venir" },
];

type Props = {
  selection: Periode;
  onChange: (periode: Periode) => void;
};

export function SelecteurPeriode(props: Props) {
  return <SelecteurGlissant options={PERIODES} {...props} />;
}
