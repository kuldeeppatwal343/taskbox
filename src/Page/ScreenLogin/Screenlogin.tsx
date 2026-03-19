import { LogBox, StyleSheet, Text, View } from "react-native";
LogBox.ignoreAllLogs();

export function ScreenLogin() {
    return (
        <View style={styles.container}>
            <Text>asdsdasdsa</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
});
