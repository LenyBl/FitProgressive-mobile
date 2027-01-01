import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import type { CategorieComplement } from "@/types/complement";

const CATEGORIES: { cle: CategorieComplement; titre: string }[] = [
  { cle: "performance", titre: "Performance" },
  { cle: "sante", titre: "Santé" },
  { cle: "alimentation", titre: "Alimentation" },
];

// Même ressort que la bulle de BarreOnglets.
const RESSORT = { damping: 22, stiffness: 220, mass: 0.9 };

type Props = {
  selection: CategorieComplement;
  onChange: (categorie: CategorieComplement) => void;
};

export function SelecteurCategorie({ selection, onChange }: Props) {
  const [largeur, setLargeur] = useState(0);
  const pas = largeur / CATEGORIES.length;
  const index = CATEGORIES.findIndex(({ cle }) => cle === selection);
  const position = useSharedValue(index);

  useEffect(() => {
    position.set(withSpring(index, RESSORT));
  }, [position, index]);

  const styleFond = useAnimatedStyle(() => ({
    transform: [{ translateX: position.get() * pas }],
  }));

  return (
    <View className="rounded-lg bg-champ p-1">
      <View
        className="flex-row"
        onLayout={(e) => setLargeur(e.nativeEvent.layout.width)}
      >
        {largeur > 0 && (
          <Animated.View
            pointerEvents="none"
            style={[
              { position: "absolute", left: 0, top: 0, bottom: 0, width: pas },
              styleFond,
            ]}
          >
            <View className="flex-1 rounded-md bg-vert" />
          </Animated.View>
        )}

        {CATEGORIES.map(({ cle, titre }) => (
          <Pressable
            key={cle}
            onPress={() => onChange(cle)}
            accessibilityRole="tab"
            accessibilityState={{ selected: selection === cle }}
            className="flex-1 items-center py-3"
          >
            <Text className="text-texte font-bold text-texte">{titre}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
