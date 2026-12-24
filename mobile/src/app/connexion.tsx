import { useRouter } from "expo-router";
import { Text, TextInput, View } from "react-native";
import { Bouton } from "../components/Bouton";
import { SafeAreaView } from "react-native-safe-area-context";
import { Marque } from "../components/Marque";
import { useState } from "react";

export default function Connexion() {
  const router = useRouter();

  const [email, setEmail] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-fond">
      <View className="mx-6">
        <View className="mb-16 mt-6">
          <Marque />
        </View>
        <Text className="mb-2 text-4xl font-bold text-texte">Se connecter</Text>
        <Text className="mb-6 font-semibold text-texte">
          Avec l'email donné à votre coach.
        </Text>
        <Text className="mb-2 font-semibold text-texte">Email</Text>
        <TextInput
          className="mb-6 rounded-xl bg-carte p-4 text-texte placeholder:text-gris focus:border-2 focus:border-vert"
          placeholder="Votre email"
          value={email}
          onChangeText={setEmail}
        />
        <Text className="mb-2 font-semibold text-texte">Mot de passe</Text>
        <TextInput
          className="mb-6 rounded-xl bg-carte p-4 text-texte placeholder:text-gris focus:border-2 focus:border-vert"
          placeholder="Votre mot de passe"
          secureTextEntry
        />
        <Bouton
          texte="Se connecter"
          onPress={() => {
            router.replace("/accueil");
          }}
        />
        <View className="mt-10">
          <Text className="text-center text-xl text-texte font-semibold">
            Mot de passe oublié
          </Text>
        </View>
        <View className="my-6 flex-row items-center">
          <View className="h-px flex-1 bg-gris" />
          <Text className="mx-4 text-gris">ou</Text>
          <View className="h-px flex-1 bg-gris" />
        </View>
        <View className="mb-6">
          <Text className="text-center text-xl text-texte font-semibold">
            Pas encore de compte ? Laissez vos coordonnées, votre coach vous
            rappelle.
          </Text>
        </View>
        <Bouton
          texte="Faire une demande d'inscription"
          color="bg-carte mb-6"
          onPress={() => {
            router.push("/contact");
          }}
        />
        <View className="mb-6 flex-row items-center justify-center">
          <Text className=" text-sm text-texte font-semibold" onPress={() => router.push("/confidentialite")}>
            Confidentialité
          </Text>
          <Text className=" text-sm text-texte font-semibold">
            Conditions d'utilisation
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
