import { Pressable, Text } from "react-native";
type Props = { texte: string; onPress: () => void };
export function Bouton({ texte, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className="items-center rounded-xl bg-vert p-4"
    >
      <Text className="font-semibold text-xl text-texte">
        {texte}
      </Text>
    </Pressable>
  );
}
