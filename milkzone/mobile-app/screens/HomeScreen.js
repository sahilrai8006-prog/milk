import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Users, Droplets } from 'lucide-react-native';

const API_URL = 'http://10.0.2.2:5000/api'; // Android Emulator localhost

export default function HomeScreen() {
    const navigation = useNavigation();
    const [areas, setAreas] = useState([]);

    useEffect(() => {
        fetchAreas();
    }, []);

    const fetchAreas = async () => {
        try {
            const res = await fetch(`${API_URL}/areas`);
            const data = await res.json();
            setAreas(data);
        } catch (err) {
            console.error(err);
        }
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Area', { area: item.name })}
        >
            <Text style={styles.areaName}>{item.name}</Text>
            <View style={styles.statsRow}>
                <View style={styles.stat}>
                    <Users size={16} color="#666" />
                    <Text style={styles.statText}>{item.customerCount} Cust</Text>
                </View>
                <View style={styles.stat}>
                    <Droplets size={16} color="#666" />
                    <Text style={styles.statText}>{item.totalMilk} L</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Button title="Add Entry" onPress={() => navigation.navigate('AddEntry')} />
            <FlatList
                data={areas}
                renderItem={renderItem}
                keyExtractor={item => item._id}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    list: { paddingVertical: 10 },
    card: {
        backgroundColor: 'white',
        padding: 16,
        marginBottom: 12,
        borderRadius: 8,
        elevation: 2, // Shadow for Android
        shadowColor: '#000', // Shadow for iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    areaName: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
    statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
    stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    statText: { color: '#666' }
});
