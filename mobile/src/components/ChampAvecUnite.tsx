import { useState } from "react";
import { View, Text, TextInput } from "react-native";

type ChampAvecUniteProps = {
  placeholder: string;
  unite: string;
};

export function ChampAvecUnite({ placeholder, unite }: ChampAvecUniteProps) {
  const [focus, setFocus] = useState(false);

  return (
    <View
        className={`mb-6 flex-row items-center rounded-xl border-2 bg-carte px-3.5 ${focus ? "border-vert" : "border-carte"}`}
    >
        <TextInput
            className="flex-1 py-3.5 text-[16px] text-texte placeholder:text-gris"
            placeholder={placeholder}
            keyboardType="numeric"
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
        />
        <Text className="ml-2 text-[16px] text-gris">{unite}</Text>
    </View>
  );
}
