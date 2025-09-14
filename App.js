import { StyleSheet, View } from "react-native";
import { useFonts } from "expo-font";
import AppLoading from "expo-app-loading";
import TextItem from "./components/TextItem";

export default function App() {
  const [fontsLoaded] = useFonts({
    asimovian: require("./assets/fonts/Asimovian-Regular.ttf"),
    ubuntu: require("./assets/fonts/Ubuntu-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return <AppLoading />;
  }

  return (
    <View style={styles.container}>
      <TextItem fontFam="asimovian">Asimovian</TextItem>
      <TextItem fontFam="ubuntu">Ubuntu</TextItem>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 72,
    paddingHorizontal: 24,
    gap: 24,
  },
});
