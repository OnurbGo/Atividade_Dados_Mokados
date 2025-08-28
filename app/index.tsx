import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  ListRenderItemInfo,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { CardProduto } from "../src/components/CardProduto";
import { sapatos } from "../src/mock/sapatos";

const TODOS = Object.values(sapatos);

export default function Home() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [produtosFiltrados, setProdutosFiltrados] = useState(TODOS);

  function handleSearch() {
    const q = search.trim().toLowerCase();
    if (q === "") {
      setProdutosFiltrados(TODOS);
      return;
    }

    const filtrados = TODOS.filter((produto) => {
      return (
        produto.nome.toLowerCase().includes(q) ||
        (produto.categoria && produto.categoria.toLowerCase().includes(q)) ||
        (produto.descricao && produto.descricao.toLowerCase().includes(q))
      );
    });

    setProdutosFiltrados(filtrados);
  }

  function handleClear() {
    setSearch("");
    setProdutosFiltrados(TODOS);
  }

  function renderItem({ item }: ListRenderItemInfo<any>) {
    return (
      <CardProduto
        nome={item.nome}
        valor={item.preco}
        imagem={item.imagem}
        onPress={() =>
          router.push({ pathname: "/Itemdetails", params: { id: item.id } })
        }
      />
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f6f6f6" }}>
      <View style={styles.searchRow}>
        <TextInput
          placeholder="Buscar produtos..."
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
          onSubmitEditing={handleSearch}
          style={styles.searchInput}
        />

        <TouchableOpacity onPress={handleSearch} style={styles.searchBtn}>
          <Text style={styles.searchBtnText}>Buscar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
          <Text>Limpar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          paddingHorizontal: 12,
          marginBottom: 8,
        }}
        contentContainerStyle={{ paddingVertical: 8 }}
        ListEmptyComponent={
          <View style={{ padding: 24 }}>
            <Text style={{ textAlign: "center" }}>
              Nenhum produto encontrado.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    backgroundColor: "#fff",
  },
  searchBtn: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#007BFF",
    height: 44,
    marginLeft: 8,
  },
  searchBtnText: { color: "#fff", fontWeight: "600" },
  clearBtn: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#e6e6e6",
    height: 44,
    marginLeft: 8,
  },
});
