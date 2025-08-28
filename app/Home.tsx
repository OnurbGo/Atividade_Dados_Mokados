import { useState } from "react";
import {
  Keyboard,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { TelaDetalheProduto } from "../src/components/TelaDetalheProduto";
import { sapatos } from "../src/mock/sapatos";

export default function Home() {
  const [search, setSearch] = useState("");
  const [produtosFiltrados, setProdutosFiltrados] = useState(
    Object.values(sapatos)
  );

  function handleSearch() {
    const q = search.trim().toLowerCase();
    if (q === "") {
      setProdutosFiltrados(Object.values(sapatos));
      Keyboard.dismiss();
      return;
    }

    const filtrados = Object.values(sapatos).filter((produto) => {
      return (
        produto.nome.toLowerCase().includes(q) ||
        (produto.categoria && produto.categoria.toLowerCase().includes(q)) ||
        (produto.descricao && produto.descricao.toLowerCase().includes(q))
      );
    });

    setProdutosFiltrados(filtrados);
    Keyboard.dismiss();
  }

  function handleClear() {
    setSearch("");
    setProdutosFiltrados(Object.values(sapatos));
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Barra de busca */}
      <View style={{ flexDirection: "row", gap: 6, padding: 16 }}>
        <TextInput
          placeholder="Buscar produtos..."
          style={{
            flex: 1,
            borderWidth: 1,
            padding: 8,
            borderRadius: 6,
            borderColor: "#ccc",
          }}
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
          onSubmitEditing={handleSearch}
        />

        <TouchableOpacity
          onPress={handleSearch}
          style={{
            justifyContent: "center",
            paddingHorizontal: 12,
            borderRadius: 6,
            backgroundColor: "#000000ff",
          }}
        >
          <Text>Buscar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleClear}
          style={{
            justifyContent: "center",
            paddingHorizontal: 12,
            borderRadius: 6,
            marginLeft: 6,
            backgroundColor: "#f5f5f5",
          }}
        >
          <Text>Limpar</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de produtos */}
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {produtosFiltrados.length === 0 ? (
          <Text style={{ textAlign: "center", marginTop: 24 }}>
            Nenhum produto encontrado.
          </Text>
        ) : (
          produtosFiltrados.map((produto) => (
            <View key={produto.id} style={{ marginBottom: 16 }}>
              <TelaDetalheProduto
                nome={produto.nome}
                preco={produto.preco}
                imagem={produto.imagem}
                cor={produto.cor}
                tamanho={produto.tamanho}
                descricao={produto.descricao}
              />
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}
