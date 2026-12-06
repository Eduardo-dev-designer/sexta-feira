
import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Nome() {
  const router = useRouter();
  const [nome, setNome] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Digite seu nome</Text>

      <TextInput
        style={styles.input}
        placeholder="Seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Button
        title="Enviar"
        onPress={() =>
          router.push({
            pathname: "/boas-vindas",
            params: { nome: nome },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});
