import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { TelaDetalheProduto } from "../src/components/TelaDetalheProduto";
import { sapatos } from "../src/mock/sapatos";

export default function ItemDetails() {
  const params = useLocalSearchParams() as Record<string, string | undefined>;
  const router = useRouter();
  const id = params.id;
  const produto = Object.values(sapatos).find((p) => p.id === id);

  if (!produto) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Produto não encontrado. Volte à lista e tente novamente.</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={{ color: "#007BFF" }}>Voltar</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* header com botão voltar (unicode) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconWrap}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {produto.nome}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <TelaDetalheProduto
          nome={produto.nome}
          preco={produto.preco}
          imagem={produto.imagem}
          cor={produto.cor}
          tamanho={produto.tamanho}
          descricao={produto.descricao}
          onAddToCart={() => console.log("Adicionar:", produto.id)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    backgroundColor: "#fff",
  },
  iconWrap: { padding: 6, marginRight: 8 },
  backIcon: { fontSize: 28, color: "#333", lineHeight: 28 },
  headerTitle: { fontWeight: "700", fontSize: 16, flex: 1 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  backButton: { marginTop: 12 },
});
