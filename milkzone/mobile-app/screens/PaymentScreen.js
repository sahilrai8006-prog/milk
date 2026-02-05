import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

const API_URL = 'http://10.0.2.2:5000/api';

export default function PaymentScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { area, customer, due } = route.params;
    const [loading, setLoading] = useState(false);

    const handlePaymentInfo = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_URL}/payment`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ area, customer })
            });
            const data = await res.json();
            alert(`Payment Cleared! ${data.updatedCount} entries updated.`);
            navigation.goBack(); // Go back to customer screen which should reload (need to add focus listener there ideally)
            navigation.navigate('Home'); // Simplified: Go home
        } catch (err) {
            alert('Error: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Customer: {customer}</Text>
            <Text style={styles.label}>Area: {area}</Text>
            <Text style={styles.amount}>Pending Amount: ₹{due}</Text>

            <Text style={styles.text}>Clicking below will mark all unpaid entries as PAID.</Text>

            <View style={{ marginTop: 20 }}>
                {loading ? <ActivityIndicator size="large" /> : (
                    <Button title="Confirm Payment Received" onPress={handlePaymentInfo} />
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24, justifyContent: 'center' },
    label: { fontSize: 18, marginBottom: 8 },
    amount: { fontSize: 32, fontWeight: 'bold', color: 'red', marginVertical: 16 },
    text: { color: '#666', marginBottom: 24 }
});
