import { View, Text } from "react-native";
import type { Phase } from "@/types/roadmap";

const DUREE_SEMAINE_MS = 7 * 24 * 60 * 60 * 1000;

type Props = {
  roadmap: Phase[];
};

export function ProgressionRoadMap({ roadmap }: Props) {
  // Part des semaines terminées : 100 % quand toute la phase est passée.
  const calculerPourcentagePhase = (phase: Phase): number => {
    if (phase.semaines.length === 0) return 0;
    const maintenant = Date.now();
    const nbTerminees = phase.semaines.filter(
      (semaine) =>
        new Date(semaine.lundi).getTime() + DUREE_SEMAINE_MS <= maintenant,
    ).length;
    return (nbTerminees / phase.semaines.length) * 100;
  };

  // Phase en cours : commencée, et dont la dernière semaine n'est pas terminée.
  const estPhaseEnCours = (phase: Phase): boolean => {
    if (phase.semaines.length === 0) return false;
    const maintenant = Date.now();
    const lundis = phase.semaines.map((semaine) =>
      new Date(semaine.lundi).getTime(),
    );
    return (
      Math.min(...lundis) <= maintenant &&
      maintenant < Math.max(...lundis) + DUREE_SEMAINE_MS
    );
  };

  return (
    <View className="mt-6">
      <View className="flex-row gap-2">
        {roadmap.map((phase) => (
          <View key={phase.id} style={{ flex: phase.semaines.length }}>
            <Text
              numberOfLines={1}
              className={`text-[12px] font-bold ${estPhaseEnCours(phase) ? "text-texte" : "text-gris"}`}
            >
              {phase.nom}
            </Text>
            <View className="mt-2 h-2 overflow-hidden rounded-full bg-champ">
              <View
                className="h-full rounded-full bg-vert"
                style={{ width: `${calculerPourcentagePhase(phase)}%` }}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
