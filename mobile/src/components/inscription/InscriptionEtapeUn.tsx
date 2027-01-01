import { View, Text } from "react-native";
import { ChampAvecUnite } from "@/components/commun/ChampAvecUnite";
import { ChampTexte } from "@/components/commun/ChampTexte";
import { chiffresSeulement, erreurAge, erreurNom, sansChiffres } from "@/utils/validation";

type Props = { nom: string; prenom: string; age: string; onChangeNom: (valeur: string) => void; onChangePrenom: (valeur: string) => void; onChangeAge: (valeur: string) => void };

export function InscriptionEtapeUn({ nom, prenom, age, onChangeNom, onChangePrenom, onChangeAge }: Props) {

  return (
    <View>
      <Text className="mb-2 text-4xl font-semibold text-white">
        Qui êtes-vous ?
      </Text>
      <Text className="mb-8 text-lg text-texte">
        Trois petites étapes, une minute en tout.
      </Text>
      <Text className="mb-2 text-[16px] font-semibold text-texte">Nom</Text>
      <ChampTexte
        placeholder="Votre nom"
        value={nom}
        erreur={erreurNom(nom)}
        onChangeText={(valeur) => onChangeNom(sansChiffres(valeur))}
      />
      <Text className="mb-2 text-[16px] font-semibold text-texte">Prénom</Text>
      <ChampTexte
        placeholder="Votre prénom"
        value={prenom}
        erreur={erreurNom(prenom)}
        onChangeText={(valeur) => onChangePrenom(sansChiffres(valeur))}
      />
      <Text className="mb-2 text-[16px] font-semibold text-texte">Âge</Text>
      <ChampAvecUnite placeholder="Votre âge" unite="ans" value={age} erreur={erreurAge(age)} maxLength={2} onChangeText={(valeur) => onChangeAge(chiffresSeulement(valeur))} />
    </View>
  );
}
