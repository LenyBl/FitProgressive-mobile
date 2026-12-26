import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { useState } from "react";
import { Bouton } from "../components/Bouton";
import { InscriptionEtapeUn } from "../components/InscriptionEtapeUn";
import { InscriptionEtapeDeux } from "../components/InscriptionEtapeDeux";
import { InscriptionEtapeTrois } from "../components/InscriptionEtapeTrois";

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
        <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
          {step === 1 && <InscriptionEtapeUn />}
          {step === 2 && <InscriptionEtapeDeux />}
          {step === 3 && <InscriptionEtapeTrois />}
        </ScrollView>
        {step < 3 && (
          <Bouton
            texte="Continuer"
            color="bg-vert"
            onPress={() => setStep(step + 1)}
          />
        )}
        {step === 3 && (
          <Bouton
            texte="Envoyer la demande"
            color="bg-vert"
            onPress={() => router.push("/connexion")}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
