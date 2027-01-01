import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PHASES_EXEMPLE } from "@/data/roadmap";
import { formaterDate } from "@/utils/date";
import { useEffect } from "react";
import { ProgressionRoadMap } from "@/components/ProgressionRoadMap";
import { Map } from "lucide-react-native";

export default function Roadmap() {
  async function chargerRoadmap(): Promise<typeof PHASES_EXEMPLE> {
    return PHASES_EXEMPLE;
  }

  useEffect(() => {
    chargerRoadmap()
      .then((resultat) => {
        // setRoadmap(resultat);
        // setStatut("pret");
      })
      .catch(() => {
        // setStatut("erreur");
      });
  }, []);

  const roadmapAffichee = PHASES_EXEMPLE.sort((a, b) => a.ordre - b.ordre);

  const roadmapVide = roadmapAffichee.length === 0;

  const nbPhases = roadmapAffichee.length;

  const nbSemaines = roadmapAffichee.reduce(
    (acc, phase) => acc + phase.semaines.length,
    0,
  );

  const dateDerniereSemaine = roadmapVide
    ? null
    : formaterDate(
        roadmapAffichee[nbPhases - 1].semaines[
          roadmapAffichee[nbPhases - 1].semaines.length - 1
        ].lundi,
      );

  return (
    <SafeAreaView className="flex-1 bg-fond">
      <ScrollView
        contentContainerClassName="pb-32"
        showsVerticalScrollIndicator={false}
      >
        <View className="mx-6 mt-6">
          <Text className="text-[28px] font-bold text-texte">Roadmap</Text>
          <Text className="mt-4 text-[16px] text-gris">
            {roadmapVide
              ? "Votre roadmap se prépare."
              : `${nbSemaines} semaines, ${nbPhases} phases, jusqu’au ${dateDerniereSemaine}.`}
          </Text>
          <View className="mt-6">
            {roadmapVide ? (
              <View className="rounded-xl bg-carte p-4 px-6 py-8">
                <View className="bg-champ p-4 rounded-2xl self-start mb-4">
                  <Map size={24} color="#3F6B35" />
                </View>
                <Text className="text-2xl text-texte font-bold">
                  Votre roadmap se prépare.
                </Text>
                <Text className="mt-2 text-[16px] text-gris font-semibold">
                  Votre coach y découpera votre suivi en phases, semaine par
                  semaine, jusqu’à votre date cible.
                </Text>
              </View>
            ) : (
              <ProgressionRoadMap roadmap={roadmapAffichee} />
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
