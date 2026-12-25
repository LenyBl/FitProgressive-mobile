import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { useRouter } from "expo-router";

export default function Confidentialite() {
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
              <View>
                <Text className="text-white text-2xl font-bold">
                  Politique de confidentialité
                </Text>
                <Text className="text-[#B8C0BA] text-lg font-bold">
                    Version du 1er Janvier 2027
                </Text>
              </View>
            </View>
          </View>
          <View className="gap-7">
            <Text className="text-[20px] font-semibold text-white">
              Vos données servent à votre suivi, et à rien d’autre.
            </Text>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Qui utilise vos données
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                <Text className="bg-[#263F25] text-white">
                  {" "}
                  Nom du coach ou de l’entreprise{" "}
                </Text>
                , <Text className="bg-[#263F25] text-white"> adresse </Text>,
                est responsable de vos données. Pour toute question, écrivez à{" "}
                <Text className="bg-[#263F25] text-white">
                  {" "}
                  email de contact{" "}
                </Text>
                .
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Les données enregistrées
              </Text>
              <View className="flex-row gap-2">
                <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                  •
                </Text>
                <Text className="flex-1 text-[16px] leading-[25px] text-[#B8C0BA]">
                  Votre demande : prénom, nom, âge, taille, poids, objectif,
                  fréquence à la salle, téléphone et email.
                </Text>
              </View>
              <View className="flex-row gap-2">
                <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                  •
                </Text>
                <Text className="flex-1 text-[16px] leading-[25px] text-[#B8C0BA]">
                  Votre suivi : poids, sommeil, nutrition, ressenti,
                  mensurations, séances, réponses aux check-ins, photos et
                  vidéos.
                </Text>
              </View>
              <View className="flex-row gap-2">
                <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                  •
                </Text>
                <Text className="flex-1 text-[16px] leading-[25px] text-[#B8C0BA]">
                  Votre compte : email et mot de passe, que votre coach ne peut
                  pas lire.
                </Text>
              </View>
              <View className="flex-row gap-2">
                <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                  •
                </Text>
                <Text className="flex-1 text-[16px] leading-[25px] text-[#B8C0BA]">
                  Votre santé connectée : seulement les catégories que vous
                  activez.
                </Text>
              </View>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Pourquoi elles servent
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                À vous rappeler, à préparer votre programme, à suivre vos
                progrès et à gérer vos paiements. Votre suivi repose sur le
                contrat avec votre coach. L’utilisation de vos données de santé
                repose sur votre accord, que vous pouvez retirer à tout moment.
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Qui peut les voir
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Vous et votre coach. Aucun autre client n’y a accès. Elles ne
                sont ni vendues, ni utilisées pour de la publicité.
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Des prestataires techniques les hébergent pour notre compte :{" "}
                <Text className="bg-[#263F25] text-white"> hébergeur </Text>,{" "}
                <Text className="bg-[#263F25] text-white">
                  {" "}
                  stockage des vidéos{" "}
                </Text>{" "}
                et{" "}
                <Text className="bg-[#263F25] text-white">
                  {" "}
                  envoi des emails{" "}
                </Text>
                . Pays d’hébergement :{" "}
                <Text className="bg-[#263F25] text-white"> à préciser </Text>.
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Combien de temps elles sont gardées
              </Text>
              <View className="flex-row gap-2">
                <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                  •
                </Text>
                <Text className="flex-1 text-[16px] leading-[25px] text-[#B8C0BA]">
                  Demande sans suite : 30 jours.
                </Text>
              </View>
              <View className="flex-row gap-2">
                <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                  •
                </Text>
                <Text className="flex-1 text-[16px] leading-[25px] text-[#B8C0BA]">
                  Compte ouvert : pendant tout votre suivi, vidéos comprises.
                  Les vidéos sont compressées.
                </Text>
              </View>
              <View className="flex-row gap-2">
                <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                  •
                </Text>
                <Text className="flex-1 text-[16px] leading-[25px] text-[#B8C0BA]">
                  Compte fermé : 2 ans, puis suppression. Un email vous prévient
                  avant.
                </Text>
              </View>
              <View className="flex-row gap-2">
                <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                  •
                </Text>
                <Text className="flex-1 text-[16px] leading-[25px] text-[#B8C0BA]">
                  Factures : la durée imposée par la loi.
                </Text>
              </View>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Vos droits
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Vous pouvez consulter, corriger, récupérer ou supprimer vos
                données, limiter leur utilisation ou vous y opposer. Écrivez à
                l’adresse ci-dessus, ou utilisez « Supprimer mon compte » dans
                votre profil. La réponse arrive sous un mois.
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                Si elle ne vous convient pas, vous pouvez saisir la CNIL sur
                cnil.fr.
              </Text>
            </View>

            <View className="gap-2">
              <Text className="text-[19px] font-semibold text-white">
                Personnes mineures
              </Text>
              <Text className="text-[16px] leading-[25px] text-[#B8C0BA]">
                L’application est ouverte à partir de 16 ans. Avant 18 ans, un
                parent doit donner son accord écrit avant la création du compte.
                Son nom et son téléphone servent uniquement à recueillir cet
                accord.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
