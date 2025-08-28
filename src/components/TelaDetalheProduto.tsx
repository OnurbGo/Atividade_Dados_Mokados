import React from "react";
import {
  Dimensions,
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface TelaDetalheProdutoProps {
  nome: string;
  preco?: string;
  valor?: string;
  imagem: ImageSourcePropType | { uri: string };
  cor?: string;
  tamanho?: string;
  tituloDescricao?: string;
  descricao?: string;
  onAddToCart?: () => void;
}

const { width } = Dimensions.get("window");
const IMAGE_MAX_HEIGHT = 420; // limite pra telas grandes
const IMAGE_RATIO = 0.6; // 60% da largura (aprox.)

export function TelaDetalheProduto({
  nome,
  preco,
  valor,
  imagem,
  cor,
  tamanho,
  tituloDescricao,
  descricao,
  onAddToCart,
}: TelaDetalheProdutoProps) {
  const displayPrice = preco ?? valor ?? "0.00";

  // formata preço com fallback seguro
  let formattedPrice = `R$ ${displayPrice}`;
  try {
    const n = Number(displayPrice.toString().replace(",", "."));
    if (!Number.isNaN(n)) {
      formattedPrice = n.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });
    }
  } catch {}

  const IMAGE_HEIGHT = Math.min(
    IMAGE_MAX_HEIGHT,
    Math.round((width - 32) * IMAGE_RATIO)
  );

  const imageSource = imagem as any;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={[styles.imageWrap, { height: IMAGE_HEIGHT }]}>
          {imageSource ? (
            <Image
              source={imageSource}
              style={styles.image}
              resizeMode="contain" // evita imagens estourarem a tela
            />
          ) : (
            <View style={styles.placeholder}>
              <Text style={{ color: "#666" }}>Sem imagem</Text>
            </View>
          )}

          <View style={styles.priceBadge}>
            <Text style={styles.priceText}>{formattedPrice}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={2}>
            {nome}
          </Text>

          <View style={styles.attrsRow}>
            {cor ? (
              <View style={styles.attr}>
                <Text style={styles.attrLabel}>Cor</Text>
                <Text style={styles.attrValue}>{cor}</Text>
              </View>
            ) : null}

            {tamanho ? (
              <View style={styles.attr}>
                <Text style={styles.attrLabel}>Tamanho</Text>
                <Text style={styles.attrValue}>{tamanho}</Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.descTitle}>{tituloDescricao ?? "Descrição"}</Text>
          <Text style={styles.description}>
            {descricao ?? "Sem descrição."}
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onAddToCart}
            style={styles.cta}
          >
            <Text style={styles.ctaText}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 32 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  imageWrap: {
    width: "100%",
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  priceBadge: {
    position: "absolute",
    right: 12,
    bottom: 12,
    backgroundColor: "rgba(0,123,255,0.95)",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  priceText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  content: { padding: 14 },
  title: { fontSize: 20, fontWeight: "800", marginBottom: 8 },
  attrsRow: { flexDirection: "row", marginBottom: 12 },
  attr: { marginRight: 12 },
  attrLabel: { fontSize: 12, color: "#777" },
  attrValue: { fontWeight: "600" },
  descTitle: { fontWeight: "700", paddingTop: 6, paddingBottom: 6 },
  description: { color: "#333", lineHeight: 20 },
  cta: {
    marginTop: 18,
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  ctaText: { color: "#fff", fontWeight: "800" },
});
