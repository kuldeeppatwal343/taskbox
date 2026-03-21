import { LogBox, StyleSheet, Text, View } from "react-native";
LogBox.ignoreAllLogs();
import { UIRenderer } from '../../MasterConfig/UIRenderer';
import ConfigData from './Confi.json';

const ScreenLogin = () => {
    return (
        <View style={styles.container}>
            <UIRenderer config={ConfigData} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
});

export default ScreenLogin;
