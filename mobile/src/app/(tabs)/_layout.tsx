import { Tabs } from "expo-router/js-tabs";
import { Pressable, Text, View } from "react-native";

export default function Onglets() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, descriptors, navigateToTab, insets }) => (
        <View
          className="flex-row justify-around bg-carte pt-3"
          style={{ paddingBottom: insets.bottom + 12 }}
        >
          {state.routes.map((r, i) => (
            <Pressable key={r.key} onPress={() => navigateToTab(r.key)}>
              <Text className={i === state.index ? "text-texte" : "text-gris"}>
                {descriptors[r.key].options.title}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    >
      <Tabs.Screen name="accueil" options={{ title: "Accueil" }} />
      <Tabs.Screen name="tracking" options={{ title: "Suivi" }} />
      {/* une ligne pour chacun des cinq autres onglets */}
    </Tabs>
  );
}
