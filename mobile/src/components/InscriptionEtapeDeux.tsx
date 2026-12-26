import { View, Text } from "react-native";
import { ChampAvecUnite } from "./ChampAvecUnite";

export function InscriptionEtapeDeux() {
  return (
    <View>
      <Text className="mb-2 text-4xl font-semibold text-white">
        Votre profil
      </Text>
      <Text className="mb-8 text-lg text-texte">
        Votre coach s'en servira pour préparer votre première échange.
      </Text>
      <Text className="mb-2 text-[16px] font-semibold text-texte">Taille</Text>
      <ChampAvecUnite placeholder="Votre taille" unite="cm" />
      <Text className="mb-2 text-[16px] font-semibold text-texte">Poids</Text>
      <ChampAvecUnite placeholder="Votre poids" unite="kg" />
      <Text className="mb-2 text-[16px] font-semibold text-texte">
        Votre objectif
      </Text>
      <View className="mb-6 gap-2">
        <View className="flex-row gap-2">
          <View className="h-16 flex-1 items-center justify-center rounded-lg bg-champ p-2">
            <Text className="text-center text-texte font-semibold">
              Perdre du gras
            </Text>
          </View>
          <View className="h-16 flex-1 items-center justify-center rounded-lg bg-champ p-2">
            <Text className="text-center text-texte font-semibold">
              Prendre du muscle
            </Text>
          </View>
        </View>
        <View className="flex-row gap-2">
          <View className="h-16 flex-1 items-center justify-center rounded-lg bg-champ p-2">
            <Text className="text-center text-texte font-semibold">
              Gagner en Force
            </Text>
          </View>
          <View className="h-16 flex-1 items-center justify-center rounded-lg bg-champ p-2">
            <Text className="text-center text-texte font-semibold">Autre</Text>
          </View>
        </View>
        <Text className="mt-2 text-lg text-gris">
          Séance à la salle par semaine, en ce moment
        </Text>
        <View className="flex-row gap-2">
          <View className="h-16 flex-1 items-center justify-center rounded-xl bg-champ p-2">
            <Text className="text-center text-texte font-semibold">1</Text>
          </View>
          <View className="h-16 flex-1 items-center justify-center rounded-xl bg-champ p-2">
            <Text className="text-center text-texte font-semibold">2</Text>
          </View>
          <View className="h-16 flex-1 items-center justify-center rounded-xl bg-champ p-2">
            <Text className="text-center text-texte font-semibold">3</Text>
          </View>
          <View className="h-16 flex-1 items-center justify-center rounded-xl bg-champ p-2">
            <Text className="text-center text-texte font-semibold">4</Text>
          </View>
            <View className="h-16 flex-1 items-center justify-center rounded-xl bg-champ p-2">
            <Text className="text-center text-texte font-semibold">5+</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
