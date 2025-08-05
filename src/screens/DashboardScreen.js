import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import axios from 'axios';

const Dashboard = ({ navigation }) => {
    const [products, setProducts] = useState([]);
    const [recipes, setRecipes] = useState([]);
    useEffect(() => {
        // Fetch products from local storage or Firebase
        const mockProducts = [
            { id: '1', name: 'Milk', expiryDate: '2024-11-25' },
            { id: '2', name: 'Eggs', expiryDate: '2024-11-27' },
        ];
        setProducts(mockProducts);

        // Fetch recipes based on products
        fetchRecipes(mockProducts.map((p) => p.name));
    }, []);
    const fetchRecipes = async (ingredients) => {
        const apiKey = 'YOUR_RECIPE_API_KEY';
        const response = await axios.get(
            `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients.join(
                ','
            )}&number=5&apiKey=${apiKey}`
        );
        setRecipes(response.data);
    };
    return (
    <View style={styles.container}>
    <Text style={styles.title}>Products</Text>
    <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
            <Text>{item.name} - Expires on: {item.expiryDate}</Text>
        )}
    />
    <Text style={styles.title}>Recipe Suggestions</Text>
    <FlatList
        data={recipes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Text>{item.title}</Text>}
    />
    <Button title="Add Product" onPress={() => navigation.navigate('BarcodeScanner')} />
    </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    title: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 },
});

export default Dashboard;
