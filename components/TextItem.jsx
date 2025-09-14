import { StyleSheet, View, Text } from "react-native";

export default function TextItem({ children, fontFam }) {
  return (
    <View style={styles.viewStyle}>
      <View style={styles.indentation}></View>
      <Text style={{ ...styles.textStyle, fontFamily: fontFam }}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  viewStyle: {
    width: "100%",
    textAlign: "left",
    backgroundColor: "#e6e6e6",
    flexDirection: "row",
    borderRadius: 16,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 15,
  },
  indentation: {
    alignSelf: "stretch",
    width: "5%",
    borderBottomLeftRadius: 16,
    borderTopLeftRadius: 16,
    backgroundColor: "#491111",
  },
  textStyle: {
    fontSize: 24,
    padding: 24,
  },
});
