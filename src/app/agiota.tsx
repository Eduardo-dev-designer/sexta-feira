
import { useState } from "react";
import {
  View,
  Text,
  Button,
  TextInput,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

type Produto = {
  nome: string;
  preco: number;
};

export default function Orcamento() {
  const router = useRouter();

  const { produto, quantidade } = useLocalSearchParams<{
    produto?: string;
    quantidade?: string;
  }>();

  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto>({
    nome: "Camiseta",
    preco: 50,
  });

  const [qtd, setQtd] = useState("1");

  // Resumo do orçamento
  if (produto) {
    const produtoRecebido: Produto = JSON.parse(produto);
    const quantidadeNumero = Number(quantidade);
    const total = produtoRecebido.preco * quantidadeNumero;

    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Resumo do Orçamento</Text>

        <Text style={styles.texto}>
          Produto: {produtoRecebido.nome}
        </Text>

        <Text style={styles.texto}>
          Preço: R$ {produtoRecebido.preco.toFixed(2)}
        </Text>

        <Text style={styles.texto}>
          Quantidade: {quantidadeNumero}
        </Text>

        <Text style={styles.total}>
          Total: R$ {total.toFixed(2)}
        </Text>

        <Button
          title="Voltar"
          onPress={() => router.back()}
        />
      </View>
    );
  }

  // Seleção do produto
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Orçamento</Text>

      <Text style={styles.texto}>Selecione um produto:</Text>

      <Button
        title="Camiseta - R$ 50,00"
        onPress={() =>
          setProdutoSelecionado({
            nome: "Camiseta",
            preco: 50,
          })
        }
      />

      <Button
        title="Calça - R$ 100,00"
        onPress={() =>
          setProdutoSelecionado({
            nome: "Calça",
            preco: 100,
          })
        }
      />

      <Button
        title="Tênis - R$ 200,00"
        onPress={() =>
          setProdutoSelecionado({
            nome: "Tênis",
            preco: 200,
          })
        }
      />

      <Text style={styles.texto}>
        Produto escolhido: {produtoSelecionado.nome}
      </Text>

      <Text style={styles.texto}>Quantidade:</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={qtd}
        onChangeText={setQtd}
      />

      <Button
        title="Calcular orçamento"
        onPress={() => {
          if (
            Number(qtd) < 1 ||
            !Number.isInteger(Number(qtd))
          ) {
            Alert.alert("Atenção", "Digite uma quantidade válida.");
            return;
          }

          router.push({
            pathname: "/agiota",
            params: {
              produto: JSON.stringify(produtoSelecionado),
              quantidade: qtd,
            },
          });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    gap: 15,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },
  texto: {
    fontSize: 18,
  },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    borderRadius: 5,
  },
  total: {
    fontSize: 24,
    fontWeight: "bold",
    color: "green",
    marginVertical: 15,
  },
});
