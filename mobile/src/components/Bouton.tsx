import { Pressable, Text } from "react-native";
type Props = { texte: string; onPress: () => void; color?: string };
export function Bouton({ texte, color, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={`items-center rounded-xl p-4 ${color || "bg-vert"}`}
    >
      <Text className="text-[16px] font-semibold text-texte">
        {texte}
      </Text>
    </Pressable>
  );
}
