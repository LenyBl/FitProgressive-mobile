import { Keyboard, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { useState } from "react";
import { Bouton } from "@/components/commun/Bouton";
import { erreurAge, erreurEmail, erreurNom, erreurNomComplet, erreurPoids, erreurTaille, erreurTelephone, estMineur } from "../utils/validation";
import { InscriptionEtapeUn } from "@/components/inscription/InscriptionEtapeUn";
import { InscriptionEtapeDeux } from "@/components/inscription/InscriptionEtapeDeux";
import { InscriptionEtapeTrois } from "@/components/inscription/InscriptionEtapeTrois";

export default function Inscription() {
  const router = useRouter();

  const handleBackPress = () => {
    router.back();
  };

  const [step, setStep] = useState(1)
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [age, setAge] = useState("");
  const [taille, setTaille] = useState("");
  const [poids, setPoids] = useState("");
  const [objectif, setObjectif] = useState("");
  const [seances, setSeances] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [nomParent, setNomParent] = useState("");
  const [telephoneParent, setTelephoneParent] = useState("");
  const [accepte, setAccepte] = useState(false);

  const etapeUnValide = !erreurNom(nom) && !erreurNom(prenom) && !erreurAge(age);
  const etapeDeuxValide =
    !erreurTaille(taille) && !erreurPoids(poids) && objectif !== "" && seances !== "";
  const mineur = estMineur(age);
  const parentValide =
    !mineur || (!erreurNomComplet(nomParent) && !erreurTelephone(telephoneParent));
  const etapeTroisValide =
    !erreurTelephone(telephone) && !erreurEmail(email) && parentValide && accepte;
  const etapeValide = [etapeUnValide, etapeDeuxValide, etapeTroisValide][step - 1];

  return (
    <SafeAreaView className="flex-1 bg-fond">
      <View className="mx-6 mb-6 mt-6 flex-1">
        <View className="mb-6 flex-row items-center gap-4">
          <View
            className="bg-champ rounded-full p-4"
            onTouchStart={step === 1 ? handleBackPress : () => setStep(step - 1)}
          >
            <ChevronLeft color="white" size={24} />
          </View>
          <View>
            <Text className="text-[#B8C0BA] text-lg font-bold">
              Demande d'inscription, étape {step} sur 3
            </Text>
          </View>
        </View>
        <View className="flex-row gap-1 mb-6">
          <View className="bg-vert rounded-xl p-1 w-1/3"></View>
          <View
            className={`${step >= 2 ? "bg-vert" : "bg-champ"} rounded-xl p-1 w-1/3`}
          />
          <View
            className={`${step >= 3 ? "bg-vert" : "bg-champ"} rounded-xl p-1 w-1/3`}
          />
        </View>
        <ScrollView className="flex-1" keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {step === 1 && <InscriptionEtapeUn
            nom={nom}
            prenom={prenom}
            age={age}
            onChangeNom={setNom}
            onChangePrenom={setPrenom}
            onChangeAge={setAge}
          />}
          {step === 2 && <InscriptionEtapeDeux
            taille={taille}
            poids={poids}
            onChangeTaille={setTaille}
            onChangePoids={setPoids}
            objectif={objectif}
            seances={seances}
            onChangeObjectif={setObjectif}
            onChangeSeances={setSeances}
          />}
          {step === 3 && (
            <InscriptionEtapeTrois
              telephone={telephone}
              email={email}
              onChangeTelephone={setTelephone}
              onChangeEmail={setEmail}
              accepte={accepte}
              onChangeAccepte={setAccepte}
              mineur={mineur}
              nomParent={nomParent}
              telephoneParent={telephoneParent}
              onChangeNomParent={setNomParent}
              onChangeTelephoneParent={setTelephoneParent}
            />
          )}
        </ScrollView>
        {/* Toucher le bouton grisé ferme le clavier, ce qui affiche l'erreur du champ en cours */}
        <View onTouchStart={etapeValide ? undefined : () => Keyboard.dismiss()}>
          {step < 3 && (
            <Bouton
              texte="Continuer"
              disabled={!etapeValide}
              color="bg-vert"
              onPress={() => setStep(step + 1)}
            />
          )}
          {step === 3 && (
            <Bouton
              texte="Envoyer la demande"
              disabled={!etapeValide}
              color="bg-vert"
              onPress={() =>
                router.dismissTo({ pathname: "/connexion", params: { demande: "envoyee" } })
              }
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
