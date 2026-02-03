import { StyleSheet, Text, View } from "react-native";

const about = () => {
  return (
    <View>
      <Text>I am the about screen</Text>
    </View>
  );
};

export default about;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#25292e",
  },
  text: {
    color: "#fff",
  },
});
