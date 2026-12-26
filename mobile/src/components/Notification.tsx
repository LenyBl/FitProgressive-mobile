import { Pressable, Text, View } from "react-native";
import Animated, { FadeInUp, FadeOutUp } from "react-native-reanimated";
import { Check, X } from "lucide-react-native";

type Props = { texte: string; onFermer: () => void };

// S'affiche par-dessus le haut du conteneur parent, sans décaler le contenu
export function Notification({ texte, onFermer }: Props) {
  return (
    <Animated.View
      entering={FadeInUp.duration(300)}
      exiting={FadeOutUp.duration(200)}
      style={{ position: "absolute", top: 16, left: 0, right: 0, zIndex: 10 }}
    >
      <View
        className="flex-row items-center gap-3 rounded-xl border-2 border-vert bg-carte p-4"
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
      >
        <View className="h-8 w-8 items-center justify-center rounded-full bg-vert">
          <Check size={20} color="#F2F4F1" strokeWidth={3} />
        </View>
        <Text className="flex-1 text-[16px] font-semibold text-texte">{texte}</Text>
        <Pressable
          className="active:opacity-80"
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Fermer la notification"
          onPress={onFermer}
        >
          <X size={20} color="#A7B0AA" />
        </Pressable>
      </View>
    </Animated.View>
  );
}
