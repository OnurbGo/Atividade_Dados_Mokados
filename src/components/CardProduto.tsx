import React from "react";
import {
  Image,
  ImageSourcePropType,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CardProdutoProps {
  nome: string;
  valor: string;
  imagem: ImageSourcePropType; // aceita require(...) ou { uri: '...' }
  onPress?: () => void;
}

export function CardProduto({
  nome,
  valor,
  imagem,
  onPress,
}: CardProdutoProps) {
  return (
    <TouchableOpacity
      style={{ padding: 8, flex: 1 }}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View
        style={{
          backgroundColor: "#fff",
          padding: 12,
          borderRadius: 8,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          // sombra simples (iOS / Android)
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 6,
          elevation: 2,
        }}
      >
        <View style={{ flex: 1, paddingRight: 8 }}>
          <Text
            numberOfLines={1}
            style={{ fontWeight: "600", marginBottom: 6 }}
          >
            {nome}
          </Text>
          <Text style={{ fontWeight: "700", color: "green" }}>R$: {valor}</Text>
        </View>

        <Image
          source={typeof imagem === "number" ? imagem : (imagem as any)}
          style={{
            width: 70,
            height: 70,
            borderRadius: 6,
            resizeMode: "cover",
          }}
        />
      </View>
    </TouchableOpacity>
  );
}
