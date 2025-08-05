import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const AddProduct = ({ route }) => {
    const { barcode } = route.params;
    const [productName, setProductName] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const navigation = useNavigation();
    const saveProduct = () => {
    // Save to Firebase (or local storage for testing)
    const newProduct = { barcode, productName, expiryDate };
    console.log('Product Saved:', newProduct);

    // Navigate back to the dashboard
    navigation.navigate('Dashboard');
};
return (
    <View style={styles.container}>
        <Text>Product Barcode: {barcode}</Text>
        <TextInput
        style={styles.input}
        placeholder="Enter Product Name"
        value={productName}
        onChangeText={setProductName}
        />
        <TextInput
        style={styles.input}
        placeholder="Enter Expiry Date (YYYY-MM-DD)"
        value={expiryDate}
        onChangeText={setExpiryDate}
        />
        <Button title="Save Product" onPress={saveProduct} />
        </View>
        );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    input: { borderWidth: 1, padding: 10, marginVertical: 10 },
});

export default AddProduct;
