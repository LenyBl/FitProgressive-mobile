import { View, Text, TextInput } from "react-native";
import { ChampAvecUnite } from "./ChampAvecUnite";

export function InscriptionEtapeUn() {

  return (
    <View>
      <Text className="mb-2 text-4xl font-semibold text-white">
        Qui êtes-vous ?
      </Text>
      <Text className="mb-8 text-lg text-texte">
        Trois petites étapes, une minute en tout.
      </Text>
      <Text className="mb-2 text-[16px] font-semibold text-texte">Nom</Text>
      <TextInput
        className="mb-6 rounded-xl border-2 border-carte bg-carte p-3.5 text-[16px] text-texte placeholder:text-gris focus:border-vert"
        placeholder="Votre nom"
      />
      <Text className="mb-2 text-[16px] font-semibold text-texte">Prénom</Text>
      <TextInput
        className="mb-6 rounded-xl border-2 border-carte bg-carte p-3.5 text-[16px] text-texte placeholder:text-gris focus:border-vert"
        placeholder="Votre prénom"
      />
      <Text className="mb-2 text-[16px] font-semibold text-texte">Âge</Text>
      <ChampAvecUnite placeholder="Votre âge" unite="ans" />
    </View>
  );
}
