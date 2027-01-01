import { Check } from "lucide-react-native";
import { Pressable, View, Text } from "react-native";
import { useRouter } from "expo-router";
import { ChampTexte } from "@/components/commun/ChampTexte";
import { erreurEmail, erreurNomComplet, erreurTelephone, sansChiffres, telephoneSeulement } from "@/utils/validation";

type Props = { telephone: string; email: string; onChangeTelephone: (valeur: string) => void; onChangeEmail: (valeur: string) => void; accepte: boolean; onChangeAccepte: (valeur: boolean) => void; mineur: boolean; nomParent: string; telephoneParent: string; onChangeNomParent: (valeur: string) => void; onChangeTelephoneParent: (valeur: string) => void };

export function InscriptionEtapeTrois({ telephone, email, onChangeTelephone, onChangeEmail, accepte, onChangeAccepte, mineur, nomParent, telephoneParent, onChangeNomParent, onChangeTelephoneParent }: Props) {
  const router = useRouter();

  return (
    <View>
      <Text className="mb-2 text-4xl font-semibold text-texte">
        Où vous joindre ?
      </Text>
      <Text className="mb-8 text-lg text-texte">
        Votre coach vous rappelle personellement avant d'ouvrir votre compte.
      </Text>
      <Text className="mb-2 text-[16px] font-semibold text-texte">
        Téléphone
      </Text>
      <ChampTexte
        placeholder="Votre numéro de téléphone"
        keyboardType="phone-pad"
        value={telephone}
        erreur={erreurTelephone(telephone)}
        onChangeText={(valeur) => onChangeTelephone(telephoneSeulement(valeur))}
      />
      <Text className="mb-2 text-[16px] font-semibold text-texte">
        Email, il servira à créer votre compte
      </Text>
      <ChampTexte
        placeholder="Votre adresse email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        value={email}
        erreur={erreurEmail(email)}
        onChangeText={onChangeEmail}
      />
      {mineur && (
        <>
          <Text className="mb-2 text-[16px] font-semibold text-texte">
            Prénom et nom d’un parent
          </Text>
          <ChampTexte
            placeholder="Prénom et nom du parent"
            autoCapitalize="words"
            autoCorrect={false}
            value={nomParent}
            erreur={erreurNomComplet(nomParent)}
            onChangeText={(valeur) => onChangeNomParent(sansChiffres(valeur))}
          />
          <Text className="mb-2 text-[16px] font-semibold text-texte">
            Téléphone de ce parent
          </Text>
          <ChampTexte
            placeholder="Numéro de téléphone du parent"
            keyboardType="phone-pad"
            value={telephoneParent}
            erreur={erreurTelephone(telephoneParent)}
            onChangeText={(valeur) => onChangeTelephoneParent(telephoneSeulement(valeur))}
          />
        </>
      )}
      <Pressable
        className="mb-6 flex-row items-start gap-3 active:opacity-80"
        onPress={() => onChangeAccepte(!accepte)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: accepte }}
      >
        <View
          className={`h-6 w-6 items-center justify-center rounded-md border-2 ${accepte ? "border-vert bg-vert" : "border-gris bg-carte"}`}
        >
          {accepte && <Check size={20} color="#F2F4F1" strokeWidth={3} />}
        </View>
        <Text className="flex-1 text-[16px] font-semibold text-texte">
          J'accepte que mon coach utilise ces informations, dont mon poids, pour
          me recontacter et préparer mon suivi.
        </Text>
      </Pressable>
      <Text
        className="mb-6 ml-9 self-start text-[14px] text-texte underline"
        accessibilityRole="link"
        onPress={() => router.push("/confidentialite")}
      >
        Lire la politique de confidentialité
      </Text>
    </View>
  );
}
