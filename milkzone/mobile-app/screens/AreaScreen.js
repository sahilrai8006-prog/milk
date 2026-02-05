import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const API_URL = 'http://10.0.2.2:5000/api';

export default function AreaScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { area } = route.params;
    const [customers, setCustomers] = useState([]);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const res = await fetch(`${API_URL}/customers/${area}`);
            const data = await res.json();
            setCustomers(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Area: {area}</Text>
            <FlatList
                data={customers}
                keyExtractor={item => item._id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate('Customer', { area, customer: item.name })}
                    >
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.sub}>{item.customerType}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
    card: { padding: 16, backgroundColor: 'white', marginBottom: 10, borderRadius: 8 },
    name: { fontSize: 18, fontWeight: '500' },
    sub: { color: '#666' }
});
