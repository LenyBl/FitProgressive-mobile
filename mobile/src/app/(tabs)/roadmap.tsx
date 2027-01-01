import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OBJECTIF_EXEMPLE, OBJECTIFS_NUTRITION_EXEMPLE } from "@/data/dashboard";
import { PHASES_EXEMPLE } from "@/data/roadmap";
import { AUJOURDHUI_EXEMPLE, JOURNEES_EXEMPLE } from "@/data/tracking";
import { PROGRAMMES_EXEMPLE } from "@/data/training";
import { ajouterJours, formaterDate } from "@/utils/date";
import { indicateursDeSemaine, periodeDeSemaine } from "@/utils/roadmap";
import { useEffect, useState } from "react";
import { CardRoadMap } from "@/components/roadmap/CardRoadMap";
import { ProgressionRoadMap } from "@/components/roadmap/ProgressionRoadMap";
import { Map } from "lucide-react-native";
import { SelecteurPeriode } from "@/components/roadmap/SelecteurPeriode";
import type { Periode } from "@/types/roadmap";

// TODO API : remplacer par new Date(). Midi évite un décalage de fuseau.
const AUJOURDHUI = new Date(`${AUJOURDHUI_EXEMPLE}T12:00:00`);

// TODO API : remplacer par les données du client.
const SUIVI = {
  journees: JOURNEES_EXEMPLE,
  objectifs: [OBJECTIF_EXEMPLE],
  nutrition: OBJECTIFS_NUTRITION_EXEMPLE,
  programmes: PROGRAMMES_EXEMPLE,
};

const MESSAGES_VIDES: Record<Periode, string> = {
  passee: "Aucune semaine passée pour le moment.",
  actuelle: "Aucune semaine prévue en ce moment.",
  a_venir: "Aucune semaine à venir.",
};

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

  const [periode, setPeriode] = useState<Periode>("actuelle");

  // Numérotées avant le filtre, pour garder leur rang dans toute la roadmap.
  const semainesAffichees = roadmapAffichee
    .flatMap((phase) =>
      phase.semaines.map((semaine) => ({ semaine, nomPhase: phase.nom })),
    )
    .sort((a, b) => a.semaine.lundi.localeCompare(b.semaine.lundi))
    .map((element, i) => ({ ...element, numero: i + 1 }))
    .filter(
      ({ semaine }) => periodeDeSemaine(semaine.lundi, AUJOURDHUI) === periode,
    );

  // Semaines passées : la plus récente en premier.
  if (periode === "passee") semainesAffichees.reverse();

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
              <>
                <ProgressionRoadMap roadmap={roadmapAffichee} />
                <View className="mt-6">
                  <SelecteurPeriode selection={periode} onChange={setPeriode} />
                </View>

                {semainesAffichees.length === 0 && (
                  <Text className="mt-8 text-center text-[16px] text-gris">
                    {MESSAGES_VIDES[periode]}
                  </Text>
                )}
                {semainesAffichees.map(({ semaine, numero, nomPhase }, i) => (
                  <CardRoadMap
                    key={semaine.id}
                    semaine={semaine}
                    numero={numero}
                    nomPhase={nomPhase}
                    periode={periode}
                    indicateurs={indicateursDeSemaine(
                      semaine.lundi,
                      ajouterJours(semaine.lundi, 6),
                      periode,
                      SUIVI,
                    )}
                    ouverteAuDepart={i === 0}
                  />
                ))}
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
