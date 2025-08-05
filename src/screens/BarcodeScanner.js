import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RNCamera } from 'react-native-camera';

const BarcodeScanner = ({ navigation }) => {
    const handleBarCodeRead = (barcodeData) => {
        // Navigate to the Add Product Screen with scanned data
        navigation.navigate('AddProduct', { barcode: barcodeData.data });
    };

    return (
    <RNCamera style={styles.camera}
    onBarCodeRead={handleBarCodeRead}
    captureAudio={false}
    >
    <View style={styles.overlay}>
        <Text style={styles.instructions}>Scan a product barcode</Text>
    </View>
    </RNCamera>
    );
};

const styles = StyleSheet.create({
    camera: { flex: 1 },
    overlay: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    instructions: { fontSize: 18, color: 'white' },
});

export default BarcodeScanner;
