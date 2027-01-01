import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  type SharedValue,
} from "react-native-reanimated";

const COULEUR_ACTIVE = "#F2F4F1";
const COULEUR_INACTIVE = "#A7B0AA";
// Même ressort que la bulle de BarreOnglets.
const RESSORT = { damping: 22, stiffness: 220, mass: 0.9 };

type Props<Cle extends string> = {
  options: { cle: Cle; titre: string }[];
  selection: Cle;
  onChange: (cle: Cle) => void;
};

export function SelecteurGlissant<Cle extends string>({
  options,
  selection,
  onChange,
}: Props<Cle>) {
  const [largeur, setLargeur] = useState(0);
  const pas = largeur / options.length;
  const index = options.findIndex(({ cle }) => cle === selection);
  const position = useSharedValue(index);

  useEffect(() => {
    position.set(withSpring(index, RESSORT));
  }, [position, index]);

  const styleBulle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.get() * pas }],
  }));

  return (
    <View className="rounded-2xl border border-barre-bord bg-barre p-1.5">
      <View
        className="flex-row"
        onLayout={(e) => setLargeur(e.nativeEvent.layout.width)}
      >
        {largeur > 0 && (
          <Animated.View
            pointerEvents="none"
            style={[
              { position: "absolute", left: 0, top: 0, bottom: 0, width: pas },
              styleBulle,
            ]}
          >
            <View className="flex-1 rounded-[10px] bg-vert" />
          </Animated.View>
        )}

        {options.map(({ cle, titre }, i) => (
          <Pressable
            key={cle}
            onPress={() => onChange(cle)}
            accessibilityRole="tab"
            accessibilityState={{ selected: selection === cle }}
            className="h-11 flex-1 items-center justify-center rounded-[10px]"
          >
            <Titre texte={titre} index={i} position={position} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

type TitreProps = {
  texte: string;
  index: number;
  position: SharedValue<number>;
};

// Le titre s'éclaire à mesure que la bulle s'approche de lui.
function Titre({ texte, index, position }: TitreProps) {
  const styleCouleur = useAnimatedStyle(() => ({
    color: interpolateColor(
      Math.abs(position.get() - index),
      [0, 1],
      [COULEUR_ACTIVE, COULEUR_INACTIVE],
    ),
  }));

  return (
    <Animated.Text
      numberOfLines={1}
      style={[{ fontSize: 14, fontWeight: "700" }, styleCouleur]}
    >
      {texte}
    </Animated.Text>
  );
}
