import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, Text, TextInput, View } from "react-native";
import { Marque } from "@/components/commun/Marque";
import { Bouton } from "@/components/commun/Bouton";

export default function MotDePasseOublie() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-fond">
      <View className="mx-6">
        <View className="mb-16 mt-6">
          <Marque />
        </View>
        <Text className="mb-2 text-[28px] font-bold text-texte">
          Mot de passe oublié
        </Text>
        <Text className="mb-8 text-[16px] text-gris">
          Entrez votre email pour recevoir un lien de réinitialisation.
        </Text>
        <Text className="mb-2 text-[16px] font-semibold text-texte">Email</Text>
        <TextInput
          className="mb-6 rounded-xl border-2 border-carte bg-carte p-3.5 text-[16px] text-texte placeholder:text-gris focus:border-vert"
          placeholder="Votre email"
          onChangeText={(valeur) => {}}
        />
        <Bouton
          texte="Recevoir le lien"
          color="bg-vert"
          onPress={() => router.push("/connexion")}
        />
        <View className="mt-10">
            <Text className="text-center text-[16px] font-semibold text-texte" accessibilityRole="link" onPress={() => router.push("/connexion")}>
                Revenir à la connexion
            </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
