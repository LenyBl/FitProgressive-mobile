import { useRouter } from "expo-router";
import { Pressable, Text, TextInput, View } from "react-native";
import { Bouton } from "../components/Bouton";
import { SafeAreaView } from "react-native-safe-area-context";
import { Marque } from "../components/Marque";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react-native";

export default function Connexion() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-fond">
      <View className="mx-6">
        <View className="mb-16 mt-6">
          <Marque />
        </View>
        <Text className="mb-2 text-[28px] font-bold text-texte">Se connecter</Text>
        <Text className="mb-8 text-[16px] text-gris">
          Avec l'email donné à votre coach.
        </Text>
        <Text className="mb-2 text-[16px] font-semibold text-texte">Email</Text>
        <TextInput
          className="mb-6 rounded-xl border-2 border-carte bg-carte p-3.5 text-[16px] text-texte placeholder:text-gris focus:border-vert"
          placeholder="Votre email"
          value={email}
          onChangeText={setEmail}
        />
        <Text className="mb-2 text-[16px] font-semibold text-texte">Mot de passe</Text>
        <View className="mb-6 justify-center">
          <TextInput
            className="rounded-xl border-2 border-carte bg-carte p-3.5 pr-14 text-[16px] text-texte placeholder:text-gris focus:border-vert"
            placeholder="Votre mot de passe"
            secureTextEntry={!passwordVisible}
            autoCapitalize="none"
            autoCorrect={false}
            value={password}
            onChangeText={setPassword}
          />
          <Pressable
            className="absolute right-4"
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={
              passwordVisible
                ? "Masquer le mot de passe"
                : "Afficher le mot de passe"
            }
            onPress={() => setPasswordVisible((visible) => !visible)}
          >
            {/* Même couleur que le placeholder du champ (« gris » du thème) */}
            {passwordVisible ? (
              <EyeOff color="#A7B0AA" size={24} />
            ) : (
              <Eye color="#A7B0AA" size={24} />
            )}
          </Pressable>
        </View>
        <Bouton
          texte="Se connecter"
          onPress={() => {
            router.replace("/accueil");
          }}
        />
        <View className="mt-6">
          <Text className="text-center text-[16px] font-semibold text-texte">
            Mot de passe oublié
          </Text>
        </View>
        <View className="my-6 flex-row items-center">
          <View className="h-px flex-1 bg-gris" />
          <Text className="mx-4 text-[14px] text-gris">ou</Text>
          <View className="h-px flex-1 bg-gris" />
        </View>
        <View className="mb-6">
          <Text className="text-center text-[16px] leading-[24px] text-gris">
            Pas encore de compte ? Laissez vos coordonnées, votre coach vous
            rappelle.
          </Text>
        </View>
        <Bouton
          texte="Faire une demande d'inscription"
          color="bg-carte mb-6"
          onPress={() => {
            router.push("/inscription");
          }}
        />
        <View className="mb-6 flex-row items-center justify-center gap-4">
          <Text className="text-[14px] text-gris" onPress={() => router.push("/confidentialite")}>
            Confidentialité
          </Text>
          <Text className="text-[14px] text-gris" onPress={() => router.push("/conditions")}>
            Conditions d'utilisation
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
