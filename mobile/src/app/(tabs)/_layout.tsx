import { Tabs } from "expo-router/js-tabs";
import {
  ChartNoAxesCombined,
  ClipboardCheck,
  Dumbbell,
  LayoutDashboard,
  Map,
  Pill,
  Video,
} from "lucide-react-native";

import { BarreOnglets } from "@/components/commun/BarreOnglets";

const ONGLETS = [
  { name: "dashboard", title: "Dashboard", Icone: LayoutDashboard },
  { name: "tracking", title: "Tracking", Icone: ChartNoAxesCombined },
  { name: "training", title: "Training", Icone: Dumbbell },
  { name: "videos", title: "Vidéos", Icone: Video },
  { name: "check-in", title: "Check-in", Icone: ClipboardCheck },
  { name: "complements", title: "Compléments", Icone: Pill },
  { name: "roadmap", title: "Roadmap", Icone: Map },
];

export default function Onglets() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BarreOnglets {...props} />}
    >
      {ONGLETS.map(({ name, title, Icone }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, size }) => (
              <Icone color={color} size={size} strokeWidth={1.75} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
