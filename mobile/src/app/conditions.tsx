import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft} from "lucide-react-native";
import { useRouter } from "expo-router";

export default function Conditions() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-fond">
      <ScrollView className="flex-1">
        <View className="mx-6 mt-6">
          <View className="mb-6 flex-row items-center gap-4">
            <View
              className="bg-champ rounded-full p-4"
              onTouchStart={() => router.back()}
            >
              <ChevronLeft color="white" size={24} />
            </View>
            <View>
              <Text className="text-white text-2xl font-bold">
                Conditions d'utilisation
              </Text>
              <Text className="text-[#B8C0BA] text-lg font-bold">
                Version du 1er Janvier 2027
              </Text>
            </View>
          </View>
          <View className="gap-7">
            <Text className="text-[20px] font-semibold text-white">
              Les règles simples pour utiliser l’application.
            </Text>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                L’application
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Elle permet de suivre le coaching convenu avec votre coach :
                programme, tracking, vidéos, check-ins et conseils. Elle est
                éditée par{" "}
                <Text className="bg-[#263F25] text-white">
                  {" "}
                  nom, statut et SIREN{" "}
                </Text>
                .
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Votre compte
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Il est ouvert à partir de 16 ans. Avant 18 ans, l’accord écrit
                d’un parent est nécessaire. Votre coach le crée après un premier
                échange. Il est personnel : gardez votre mot de passe pour vous.
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Votre santé
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Les conseils donnés ici ne remplacent pas un avis médical.
                Consultez un médecin avant de commencer, et en cas de blessure,
                de traitement ou de grossesse. Arrêtez l’exercice en cas de
                douleur ou de malaise, et prévenez votre coach.
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Les compléments sont des suggestions. Demandez conseil à un
                professionnel de santé en cas de doute.
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Vos vidéos et vos photos
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Elles restent à vous. Votre coach les utilise seulement pour
                vous corriger et vous suivre. Aucune publication n’est possible
                sans votre accord écrit et séparé. Évitez de filmer d’autres
                personnes à la salle.
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Les contenus de votre coach
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Les programmes et les vidéos de correction vous sont réservés.
                Merci de ne pas les diffuser ni les revendre.
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Paiement et rétractation
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Le prix, la durée, la résiliation et le droit de rétractation
                figurent dans votre contrat de coaching :{" "}
                <Text className="bg-[#263F25] text-white">
                  {" "}
                  lien vers les conditions de vente{" "}
                </Text>
                .
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Fin du coaching
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Votre compte est fermé et vous n’y avez plus accès. Vos données
                sont gardées 2 ans, sauf si vous demandez leur suppression.
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                En cas de problème
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                L’application peut être interrompue pour une mise à jour ou une
                panne. Contactez d’abord votre coach. Vous pouvez ensuite saisir
                gratuitement le médiateur :{" "}
                <Text className="bg-[#263F25] text-white">
                  {" "}
                  nom et site du médiateur{" "}
                </Text>
                . Le droit français s’applique.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
