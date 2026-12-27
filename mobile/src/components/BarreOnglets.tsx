import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const COULEUR_ACTIVE = "#6A985B";
const COULEUR_INACTIVE = "#7F8982";
const TAILLE_MAX = 48;
const RESSORT = { damping: 22, stiffness: 220, mass: 0.9 };

export function BarreOnglets({
  state,
  descriptors,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const [largeur, setLargeur] = useState(0);
  const nombre = state.routes.length;
  const taille = Math.min(TAILLE_MAX, largeur / nombre);
  // Distance entre deux onglets voisins, répartis sur toute la largeur.
  const pas = nombre > 1 ? (largeur - taille) / (nombre - 1) : 0;

  // On anime l'index plutôt que les pixels : la bulle reste alignée
  // sur son icône si la largeur change (rotation de l'écran).
  const position = useSharedValue(state.index);

  useEffect(() => {
    position.set(withSpring(state.index, RESSORT));
  }, [position, state.index]);

  const styleBulle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.get() * pas }],
  }));

  return (
    <View
      pointerEvents="box-none"
      className="absolute inset-x-0 bottom-0 px-5"
      style={{ paddingBottom: Math.max(insets.bottom, 20) }}
    >
      <View className="rounded-full border border-barre-bord bg-barre p-1.5">
        <View
          className="flex-row items-center justify-between"
          onLayout={(e) => setLargeur(e.nativeEvent.layout.width)}
        >
          {largeur > 0 && (
            <Animated.View
              pointerEvents="none"
              style={[
                {
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: taille,
                  height: taille,
                },
                styleBulle,
              ]}
            >
              <View className="flex-1 rounded-full bg-barre-actif" />
            </Animated.View>
          )}

          {state.routes.map((route, i) => {
            const actif = i === state.index;
            const { title, tabBarIcon } = descriptors[route.key].options;

            return (
              <Pressable
                key={route.key}
                onPress={() => navigateToTab(route.key)}
                accessibilityRole="tab"
                accessibilityLabel={title}
                accessibilityState={{ selected: actif }}
                className="items-center justify-center rounded-full"
                style={{ width: taille, height: taille }}
              >
                {tabBarIcon?.({
                  focused: actif,
                  color: actif ? COULEUR_ACTIVE : COULEUR_INACTIVE,
                  size: 22,
                })}
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}
