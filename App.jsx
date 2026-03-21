import React from "react";
import { LogBox } from "react-native";
import Constants from "expo-constants";
import { Text } from 'react-native';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import ScreenGetStarted from "./src/Page/ScreenGetStarted/ScreenGetStarted";
import ScreenLogin from "./src/Page/ScreenLogin/ScreenLogin";
import ScreenOTP from "./src/Page/ScreenOTP/ScreenOTP";
import ScreenSuccess from "./src/Page/ScreenSuccess/ScreenSuccess";
import GenUIScreen from "./src/Page/GenUI/GenUIScreen";


LogBox.ignoreAllLogs();

const Stack = createNativeStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="ScreenGetStarted" screenOptions={{ headerShown: false }}>
            {/* <Stack.Screen name="GenUIScreen" component={GenUIScreen} /> */}
            <Stack.Screen name="ScreenGetStarted" component={ScreenGetStarted} />
            <Stack.Screen name="ScreenLogin" component={ScreenLogin} />
            <Stack.Screen name="ScreenOTP" component={ScreenOTP} />
            <Stack.Screen name="ScreenSuccess" component={ScreenSuccess} />
          </Stack.Navigator>

        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

let AppEntryPoint = App;

if (Constants.expoConfig.extra.storybookEnabled === "true") {
  AppEntryPoint = require("./.storybook").default;
}

export default AppEntryPoint;
