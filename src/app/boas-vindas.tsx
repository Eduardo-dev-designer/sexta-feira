
import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function BoasVindas() {
  const { nome } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Seja bem-vindo(a), {nome}!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titulo: {
    fontSize: 25,
    fontWeight: "bold",
  },
});
