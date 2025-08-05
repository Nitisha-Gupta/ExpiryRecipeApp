import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Dashboard from 'C:\Users\gupta\ExpiryRecipeApp\src\screens\DashboardScreen.js';
import BarcodeScanner from 'C:\Users\gupta\ExpiryRecipeApp\src\screens\BarcodeScanner.js';
import AddProduct from 'C:\Users\gupta\ExpiryRecipeApp\src\screens\AddProduct.js';

const Stack = createStackNavigator();

const App = () => {
    return (
    <NavigationContainer>
        <Stack.Navigator initialRouteName="Dashboard">
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="BarcodeScanner" component={BarcodeScanner} />
        <Stack.Screen name="AddProduct" component={AddProduct} />
        </Stack.Navigator>
    </NavigationContainer>
    );
};

export default App;
