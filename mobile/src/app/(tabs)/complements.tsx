import { ActivityIndicator, Linking, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react-native";
import { SelecteurCategorie } from "@/components/complements/SelecteurCategorie";
import { COMPLEMENTS_EXEMPLE } from "@/data/complements";
import type { CategorieComplement, Complement } from "@/types/complement";
import { Disclaimer } from "@/components/complements/Disclaimer";

// TODO API : remplacer le return par l'appel, par exemple :
//   const reponse = await fetch("https://mon-api/complements");
//   if (!reponse.ok) throw new Error("Chargement impossible");
//   return reponse.json();
async function chargerComplements(): Promise<Complement[]> {
  return COMPLEMENTS_EXEMPLE;
}

export default function Complements() {
  const [selectedTab, setSelectedTab] = useState<CategorieComplement>("performance");
  const [complements, setComplements] = useState<Complement[]>([]);
  const [statut, setStatut] = useState<"chargement" | "erreur" | "pret">("chargement");

  useEffect(() => {
    chargerComplements()
      .then((resultat) => {
        setComplements(resultat);
        setStatut("pret");
      })
      .catch(() => setStatut("erreur"));
  }, []);

  const complementsAffiches = complements
    .filter(({ categorie }) => categorie === selectedTab)
    .sort((a, b) => a.ordre - b.ordre);

  return (
    <SafeAreaView className="flex-1 bg-fond">
      <ScrollView contentContainerClassName="pb-32" showsVerticalScrollIndicator={false}>
        <View className="mx-6 mt-6">
          <Text className="text-[28px] font-bold text-texte">Compléments</Text>
          <View className="mt-6">
            <SelecteurCategorie selection={selectedTab} onChange={setSelectedTab} />
          </View>

          {statut === "chargement" && <ActivityIndicator className="mt-8" color="#3F6B35" />}
          {statut === "erreur" && (
            <Text className="mt-8 text-center text-[16px] text-gris">
              Impossible de charger les compléments.
            </Text>
          )}
          {statut === "pret" && complementsAffiches.length === 0 && (
            <Text className="mt-8 text-center text-[16px] text-gris">
              Aucun complément dans cette catégorie.
            </Text>
          )}

          {complementsAffiches.map(({ id, nom, dose, moment, conseil, lien }) => (
            <View key={id} className="mt-4 rounded-xl bg-carte p-4">
              <View className="flex-row justify-between gap-4">
                <Text className="flex-1 text-[16px] font-bold text-texte">{nom}</Text>
                <Text className="text-[16px] font-bold text-texte">{dose}</Text>
              </View>
              {moment && (
                <View className="mt-2 flex-row items-center gap-2">
                  <Clock size={18} color="#3F6B35" />
                  <Text className="mt-1 text-[16px] text-texte">{moment}</Text>
                </View>
              )}
              {conseil && <Text className="mt-2 text-[16px] text-gris">{conseil}</Text>}
              <Pressable
                onPress={() => lien && Linking.openURL(lien)}
                disabled={!lien}
                accessibilityRole="link"
                className="mt-4 flex-row items-center justify-center gap-2 rounded-xl bg-fond p-4 active:opacity-80"
              >
                <Text className="text-[16px] font-semibold text-texte">Voir le produit</Text>
                <ArrowUpRight size={18} color="#F2F4F1" />
              </Pressable>
            </View>
          ))}

          <Disclaimer />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
