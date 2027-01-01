import { Pressable, View, Text } from "react-native";
import { ChampAvecUnite } from "@/components/commun/ChampAvecUnite";
import { chiffresSeulement, decimalSeulement, erreurPoids, erreurTaille } from "@/utils/validation";

type Props = { taille: string; poids: string; onChangeTaille: (valeur: string) => void; onChangePoids: (valeur: string) => void; objectif: string; seances: string; onChangeObjectif: (valeur: string) => void; onChangeSeances: (valeur: string) => void };

export function InscriptionEtapeDeux({ taille, poids, onChangeTaille, onChangePoids, objectif, seances, onChangeObjectif, onChangeSeances }: Props) {


  const basculerObjectif = (nouvelObjectif: string) => {
    if (objectif === nouvelObjectif) {
      onChangeObjectif("");
    } else {
      onChangeObjectif(nouvelObjectif);
    }
  };

  const basculerSeances = (nouveauSeances: string) => {
    if (seances === nouveauSeances) {
      onChangeSeances("");
    } else {
      onChangeSeances(nouveauSeances);
    }
  };

  return (
    <View>
      <Text className="mb-2 text-4xl font-semibold text-white">
        Votre profil
      </Text>
      <Text className="mb-8 text-lg text-texte">
        Votre coach s'en servira pour préparer votre première échange.
      </Text>
      <Text className="mb-2 text-[16px] font-semibold text-texte">Taille</Text>
      <ChampAvecUnite placeholder="Votre taille" unite="cm" value={taille} erreur={erreurTaille(taille)} maxLength={3} onChangeText={(valeur) => onChangeTaille(chiffresSeulement(valeur))} />
      <Text className="mb-2 text-[16px] font-semibold text-texte">Poids</Text>
      <ChampAvecUnite placeholder="Votre poids" unite="kg" value={poids} erreur={erreurPoids(poids)} maxLength={5} onChangeText={(valeur) => onChangePoids(decimalSeulement(valeur))} />
      <Text className="mb-2 text-[16px] font-semibold text-texte">
        Votre objectif
      </Text>
      <View className="mb-6 gap-2">
        <View className="flex-row gap-2">
          <Pressable
            className={`${objectif === "Perdre du gras" ? "bg-vert" : "bg-champ"} h-16 flex-1 items-center justify-center active:scale-95 active:opacity-80 rounded-lg p-2`}
            onPress={() => basculerObjectif("Perdre du gras")}
          >
            <Text className="text-center text-texte font-semibold">
              Perdre du gras
            </Text>
          </Pressable>
          <Pressable
            className={`${objectif === "Prendre du muscle" ? "bg-vert" : "bg-champ"} h-16 flex-1 items-center justify-center active:scale-95 active:opacity-80 rounded-lg p-2`}
            onPress={() => basculerObjectif("Prendre du muscle")}
          >
            <Text className="text-center text-texte font-semibold">
              Prendre du muscle
            </Text>
          </Pressable>
        </View>
        <View className="flex-row gap-2">
          <Pressable
            className={`${objectif === "Gagner en Force" ? "bg-vert" : "bg-champ"} h-16 flex-1 items-center justify-center active:scale-95 active:opacity-80 rounded-lg p-2`}
            onPress={() => basculerObjectif("Gagner en Force")}
          >
            <Text className="text-center text-texte font-semibold">
              Gagner en Force
            </Text>
          </Pressable>
          <Pressable
            className={`${objectif === "Autre" ? "bg-vert" : "bg-champ"} h-16 flex-1 items-center justify-center active:scale-95 active:opacity-80 rounded-lg p-2`}
            onPress={() => basculerObjectif("Autre")}
          >
            <Text className="text-center text-texte font-semibold">Autre</Text>
          </Pressable>
        </View>
        <Text className="mt-2 text-lg text-gris">
          Séance à la salle par semaine, en ce moment
        </Text>
        <View className="flex-row gap-2">
          <Pressable
            className={`${seances === "1" ? "bg-vert" : "bg-champ"} h-16 flex-1 items-center justify-center active:scale-95 active:opacity-80 rounded-xl p-2`}
            onPress={() => basculerSeances("1")}
          >
            <Text className="text-center text-texte font-semibold">1</Text>
          </Pressable>
          <Pressable
            className={`${seances === "2" ? "bg-vert" : "bg-champ"} h-16 flex-1 items-center justify-center active:scale-95 active:opacity-80 rounded-xl p-2`}
            onPress={() => basculerSeances("2")}
          >
            <Text className="text-center text-texte font-semibold">2</Text>
          </Pressable>
          <Pressable
            className={`${seances === "3" ? "bg-vert" : "bg-champ"} h-16 flex-1 items-center justify-center active:scale-95 active:opacity-80 rounded-xl p-2`}
            onPress={() => basculerSeances("3")}
          >
            <Text className="text-center text-texte font-semibold">3</Text>
          </Pressable>
          <Pressable
            className={`${seances === "4" ? "bg-vert" : "bg-champ"} h-16 flex-1 items-center justify-center active:scale-95 active:opacity-80 rounded-xl p-2`}
            onPress={() => basculerSeances("4")}
          >
            <Text className="text-center text-texte font-semibold">4</Text>
          </Pressable>
          <Pressable
            className={`${seances === "5+" ? "bg-vert" : "bg-champ"} h-16 flex-1 items-center justify-center active:scale-95 active:opacity-80 rounded-xl p-2`}
            onPress={() => basculerSeances("5+")}
          >
            <Text className="text-center text-texte font-semibold">5+</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
