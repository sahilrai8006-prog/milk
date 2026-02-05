import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// Screens (to be implemented)
import HomeScreen from './screens/HomeScreen';
import AreaScreen from './screens/AreaScreen';
import CustomerScreen from './screens/CustomerScreen';
import AddEntryScreen from './screens/AddEntryScreen';
import PaymentScreen from './screens/PaymentScreen';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <StatusBar style="auto" />
            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{
                    headerStyle: { backgroundColor: '#f4f4f5' },
                    headerTintColor: '#09090b',
                    headerTitleStyle: { fontWeight: 'bold' },
                }}
            >
                <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'MilkZone' }} />
                <Stack.Screen name="Area" component={AreaScreen} />
                <Stack.Screen name="Customer" component={CustomerScreen} />
                <Stack.Screen name="AddEntry" component={AddEntryScreen} options={{ title: 'Add Entry' }} />
                <Stack.Screen name="Payment" component={PaymentScreen} options={{ title: 'Receive Payment' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
