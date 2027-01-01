import { useState } from "react";
import { View, Text, TextInput, TextInputProps } from "react-native";

type Props = Omit<TextInputProps, "className" | "onFocus" | "onBlur"> & {
  value: string;
  erreur: string;
};

export function ChampTexte({ value, erreur, ...props }: Props) {
  const [focus, setFocus] = useState(false);
  const afficherErreur = !focus && value !== "" && erreur !== "";

  return (
    <View className="mb-6">
      <TextInput
        {...props}
        value={value}
        className={`rounded-xl border-2 bg-carte p-3.5 text-[16px] text-texte placeholder:text-gris ${focus ? "border-vert" : afficherErreur ? "border-red-400" : "border-carte"}`}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
      />
      {afficherErreur && (
        <Text className="mt-2 text-sm text-red-400">{erreur}</Text>
      )}
    </View>
  );
}
