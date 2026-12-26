import { useState } from "react";
import { View, Text, TextInput } from "react-native";

type ChampAvecUniteProps = {
  placeholder: string;
  unite: string;
  value: string;
  erreur: string;
  maxLength?: number;
  onChangeText: (valeur: string) => void;
};

export function ChampAvecUnite({ placeholder, unite, value, erreur, maxLength, onChangeText }: ChampAvecUniteProps) {
  const [focus, setFocus] = useState(false);
  const afficherErreur = !focus && value !== "" && erreur !== "";

  return (
    <View className="mb-6">
      <View
        className={`flex-row items-center rounded-xl border-2 bg-carte px-3.5 ${focus ? "border-vert" : afficherErreur ? "border-red-400" : "border-carte"}`}
      >
        <TextInput
          className="flex-1 py-3.5 text-[16px] text-texte placeholder:text-gris"
          placeholder={placeholder}
          keyboardType="numeric"
          maxLength={maxLength}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
        />
        <Text className="ml-2 text-[16px] text-gris">{unite}</Text>
      </View>
      {afficherErreur && (
        <Text className="mt-2 text-sm text-red-400">{erreur}</Text>
      )}
    </View>
  );
}
