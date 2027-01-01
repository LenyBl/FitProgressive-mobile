import { View, Text } from "react-native";
import type { Phase } from "@/types/roadmap";
import type { Semaine } from "@/types/roadmap";

type Props = {
  roadmap: Phase[];
  semaines: Semaine[];
  nbPhases: number;
};

export function CardRoadMap() {
  return (
    <View className="mt-6 rounded-xl bg-carte p-4 px-6 py-8">
      <Text className="text-2xl text-texte font-bold">
        Votre roadmap se prépare.
      </Text>
    </View>
  );
}
