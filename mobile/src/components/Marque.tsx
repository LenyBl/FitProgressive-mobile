import { Sora_600SemiBold, useFonts } from "@expo-google-fonts/sora";
import { Text, View } from "react-native";

// 24 barres, de plus en plus hautes : 10 à 52 points
const barres = Array.from({ length: 24 }, (_, i) => ({
  hauteur: Math.round(10 + 42 * Math.pow((i + 1) / 24, 1.5)),
  couleur: i > 17 ? "#5F8D50" : i > 8 ? "#35572D" : "#2C3430",
}));

export function Marque() {
  const [policePrete] = useFonts({ Sora_600SemiBold });

  return (
    <View>
      <View
        aria-hidden
        style={{
          height: 52,
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        {barres.map((b, i) => (
          <View
            key={i}
            style={{
              width: 4,
              height: b.hauteur,
              borderRadius: 2,
              backgroundColor: b.couleur,
            }}
          />
        ))}
      </View>
      <Text
        style={{
          marginTop: 18,
          fontFamily: policePrete ? "Sora_600SemiBold" : undefined,
          fontSize: 17,
          letterSpacing: -0.17,
          color: "#D3D8D4",
        }}
      >
        FitProgressive
      </Text>
    </View>
  );
}
