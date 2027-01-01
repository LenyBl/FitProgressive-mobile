import { ChevronDown } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import type { Indicateur, Periode, Semaine } from "@/types/roadmap";
import { ajouterJours, formaterDateCourte } from "@/utils/date";

type Props = {
  semaine: Semaine;
  numero: number;
  nomPhase: string;
  periode: Periode;
  indicateurs: Indicateur[];
  ouverteAuDepart: boolean;
};

export function CardRoadMap({
  semaine,
  numero,
  nomPhase,
  periode,
  indicateurs,
  ouverteAuDepart,
}: Props) {
  const [ouverte, setOuverte] = useState(ouverteAuDepart);
  const [hauteur, setHauteur] = useState(0);
  // 0 = repliée, 1 = dépliée.
  const ouverture = useSharedValue(ouverteAuDepart ? 1 : 0);

  useEffect(() => {
    ouverture.set(withTiming(ouverte ? 1 : 0, { duration: 250 }));
  }, [ouverture, ouverte]);

  const styleContenu = useAnimatedStyle(() => ({
    height: hauteur * ouverture.get(),
    opacity: ouverture.get(),
  }));
  const styleChevron = useAnimatedStyle(() => ({
    transform: [{ rotate: `${ouverture.get() * 180}deg` }],
  }));

  const debut = formaterDateCourte(semaine.lundi);
  const fin = formaterDateCourte(ajouterJours(semaine.lundi, 6));

  // Le coach remplit ces champs au fil du suivi : on masque ceux qui sont vides.
  const details = [
    { titre: "Stratégie nutritionnelle", texte: semaine.strategie },
    { titre: "Organisation des entraînements", texte: semaine.organisation },
    {
      titre: "Événement important",
      texte: semaine.evenement ?? "Aucun événement prévu.",
    },
    { titre: "Note du coach", texte: semaine.note },
    { titre: "Ajustements", texte: semaine.ajustements },
    { titre: "Objectif de la semaine suivante", texte: semaine.objectif_suivant },
  ].filter(({ texte }) => texte);

  return (
    <View
      className={`mt-4 overflow-hidden rounded-2xl border bg-carte ${periode === "actuelle" ? "border-vert" : "border-carte"}`}
    >
      <Pressable
        onPress={() => setOuverte(!ouverte)}
        accessibilityRole="button"
        accessibilityLabel={`Semaine ${numero}, ${nomPhase}, ${debut} au ${fin}`}
        accessibilityState={{ expanded: ouverte }}
        className="flex-row items-center p-5 active:opacity-80"
      >
        <Text
          className={`w-14 text-[28px] font-bold ${periode === "a_venir" ? "text-gris" : "text-texte"}`}
        >
          {numero}
        </Text>
        <View className="flex-1">
          <Text className="text-[16px] font-bold text-texte">{nomPhase}</Text>
          <Text className="mt-1 text-[14px] text-gris">
            {debut} au {fin}
          </Text>
        </View>
        <Animated.View style={styleChevron}>
          <ChevronDown size={20} color="#A7B0AA" />
        </Animated.View>
      </Pressable>

      <Animated.View
        style={[{ overflow: "hidden" }, styleContenu]}
        accessibilityElementsHidden={!ouverte}
        importantForAccessibility={ouverte ? "auto" : "no-hide-descendants"}
      >
        {/* En position absolue, le contenu garde sa vraie hauteur même replié. */}
        <View
          className="absolute inset-x-0 top-0 px-5 pb-5"
          onLayout={(e) => setHauteur(e.nativeEvent.layout.height)}
        >
          <View className="flex-row flex-wrap gap-y-4 border-t border-barre-bord py-4">
            {indicateurs.map(({ valeur, libelle }) => (
              <View key={libelle} className="w-1/2 pr-2">
                <Text className="text-[18px] font-bold text-texte">
                  {valeur}
                </Text>
                <Text className="mt-1 text-[13px] text-gris">{libelle}</Text>
              </View>
            ))}
          </View>

          {details.map(({ titre, texte }, i) => (
            <View
              key={titre}
              className={`border-t border-barre-bord pt-4 ${i < details.length - 1 ? "pb-4" : ""}`}
            >
              <Text className="text-[13px] text-gris">{titre}</Text>
              <Text className="mt-1 text-[15px] font-medium leading-5 text-texte">
                {texte}
              </Text>
            </View>
          ))}
        </View>
      </Animated.View>
    </View>
  );
}
