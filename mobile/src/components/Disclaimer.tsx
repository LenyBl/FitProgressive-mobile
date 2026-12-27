import { Lightbulb } from "lucide-react-native";
import { Text, View } from "react-native";

export function Disclaimer() {
  return (
    <View className="mt-8 flex-row gap-2 px-1">
      <View className="mt-0.5">
        <Lightbulb size={14} color="#E9B949" />
      </View>
      <Text className="flex-1 text-[12px] leading-[18px] text-gris">
        Ces recommandations ne se substituent pas à l’avis d’un professionnel de
        santé. Nous vous invitons à en consulter un avant de débuter un programme
        ou de prendre un complément.
      </Text>
    </View>
  );
}
