import { View, Text, StyleSheet } from "react-native";
const app = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the Tabs App!</Text>
    </View>
  );
};
export default app;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4A90E2",
  },
  text: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
//35 Mins
