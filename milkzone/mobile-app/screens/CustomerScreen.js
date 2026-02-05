import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

const API_URL = 'http://10.0.2.2:5000/api';

export default function CustomerScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { area, customer } = route.params;
    const [ledger, setLedger] = useState({ entries: [], totalAmount: 0, unpaidAmount: 0 });

    useEffect(() => {
        fetchLedger();
    }, []);

    const fetchLedger = async () => {
        try {
            const res = await fetch(`${API_URL}/customer/${area}/${customer}`);
            const data = await res.json();
            setLedger(data);
        } catch (err) {
            console.error(err);
        }
    };

    const renderEntry = ({ item }) => (
        <View style={styles.row}>
            <Text>{item.date}</Text>
            <Text>{item.timeSlot}</Text>
            <Text>{item.litre}L ({item.milkType})</Text>
            <Text>₹{item.amount}</Text>
            <Text style={{ color: item.paymentStatus === 'PAID' ? 'green' : 'red' }}>{item.paymentStatus}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{customer}</Text>
                <Text>Area: {area}</Text>
                <Text style={styles.total}>Total Due: ₹{ledger.unpaidAmount}</Text>
            </View>

            {ledger.unpaidAmount > 0 && (
                <Button
                    title="Receive Payment"
                    onPress={() => navigation.navigate('Payment', { area, customer, due: ledger.unpaidAmount })}
                    color="#22c55e"
                />
            )}

            <View style={styles.tableHeader}>
                <Text style={{ flex: 1 }}>Date</Text>
                <Text style={{ flex: 1 }}>Slot</Text>
                <Text style={{ flex: 1 }}>Milk</Text>
                <Text style={{ flex: 1 }}>Amt</Text>
                <Text style={{ flex: 1 }}>Status</Text>
            </View>

            <FlatList
                data={ledger.entries}
                keyExtractor={item => item._id}
                renderItem={renderEntry}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    header: { marginBottom: 16, backgroundColor: '#e2e8f0', padding: 16, borderRadius: 8 },
    title: { fontSize: 24, fontWeight: 'bold' },
    total: { fontSize: 20, color: 'red', marginTop: 8 },
    tableHeader: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#ccc' },
    row: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' }
});
