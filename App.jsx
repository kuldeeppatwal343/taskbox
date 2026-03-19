import { LogBox, StyleSheet, Text, View } from "react-native";
import Constants from "expo-constants";
import LoginJson from './src/Page/ScreenLogin/Confi.json'
import { UIRenderer } from "./src/MasterConfig/UIRenderer";
LogBox.ignoreAllLogs();

function App() {
  return (
    <View style={styles.container}>
              <UIRenderer config={LoginJson} />
    </View>
  );
}

let AppEntryPoint = App;

if (Constants.expoConfig.extra.storybookEnabled === "true") {
  AppEntryPoint = require("./.storybook").default;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20
  },
});

export default AppEntryPoint;
