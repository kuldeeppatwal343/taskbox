import React from 'react';
import { View, StyleSheet } from 'react-native';
import { UIRenderer } from '../../MasterConfig/UIRenderer';
import ConfigData from './Confi.json';

const ScreenSuccess = () => {
    return (
        <View style={styles.container}>
            <UIRenderer config={ConfigData} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

export default ScreenSuccess;
