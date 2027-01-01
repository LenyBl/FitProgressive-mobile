import { Pressable, Text } from "react-native";
type Props = { texte: string; onPress: () => void; color?: string; disabled?: boolean };
export function Bouton({ texte, color, onPress, disabled = false }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      className={`items-center rounded-xl p-4 active:scale-95 active:opacity-80 ${color || "bg-vert"} ${disabled ? "opacity-50" : ""}`}
    >
      <Text className="text-[16px] font-semibold text-texte">
        {texte}
      </Text>
    </Pressable>
  );
}
