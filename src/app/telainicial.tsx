
import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function TelaInicial() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MENU PRINCIPAL</Text>

      <Button
        title="Boas-vindas"
        onPress={() => router.push("/nome")}
      />

      <Button
        title="Orçamento"
        onPress={() => router.push("/agiota")}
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
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
});
