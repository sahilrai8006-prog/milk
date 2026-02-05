import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Switch, ScrollView } from 'react-native';

const API_URL = 'http://10.0.2.2:5000/api';

export default function AddEntryScreen({ navigation }) {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        area: '',
        customer: '',
        timeSlot: 'MORNING',
        milkType: 'COW',
        rate: '60',
        litre: '1',
        milkStatus: 'GIVEN'
    });

    const handleSubmit = async () => {
        try {
            const payload = {
                ...formData,
                rate: Number(formData.rate),
                litre: Number(formData.litre),
                amount: Number(formData.rate) * Number(formData.litre) // Pre-calc for UI but backend handles it too
            };

            const res = await fetch(`${API_URL}/entry`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                alert('Entry Added!');
                navigation.goBack();
            } else {
                const err = await res.json();
                alert('Error: ' + err.message);
            }
        } catch (e) {
            alert('Network Error: ' + e.message);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.label}>Date</Text>
            <TextInput
                style={styles.input}
                value={formData.date}
                onChangeText={t => setFormData({ ...formData, date: t })}
            />

            <Text style={styles.label}>Area</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Subhash Nagar"
                value={formData.area}
                onChangeText={t => setFormData({ ...formData, area: t })}
            />

            <Text style={styles.label}>Customer</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Nayan"
                value={formData.customer}
                onChangeText={t => setFormData({ ...formData, customer: t })}
            />

            <Text style={styles.label}>Time Slot (MORNING / EVENING)</Text>
            <TextInput
                style={styles.input}
                value={formData.timeSlot}
                onChangeText={t => setFormData({ ...formData, timeSlot: t })}
            />

            <Text style={styles.label}>Milk Status (GIVEN / NO_MILK)</Text>
            <TextInput
                style={styles.input}
                value={formData.milkStatus}
                onChangeText={t => setFormData({ ...formData, milkStatus: t })}
            />

            {formData.milkStatus === 'GIVEN' && (
                <>
                    <Text style={styles.label}>Milk Type (COW / BHAINS)</Text>
                    <TextInput
                        style={styles.input}
                        value={formData.milkType}
                        onChangeText={t => setFormData({ ...formData, milkType: t })}
                    />

                    <Text style={styles.label}>Rate</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={formData.rate}
                        onChangeText={t => setFormData({ ...formData, rate: t })}
                    />

                    <Text style={styles.label}>Litre</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        value={formData.litre}
                        onChangeText={t => setFormData({ ...formData, litre: t })}
                    />
                </>
            )}

            <Button title="Save Entry" onPress={handleSubmit} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    label: { fontWeight: 'bold', marginTop: 10 },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 4, marginTop: 4, marginBottom: 10, backgroundColor: 'white' }
});
