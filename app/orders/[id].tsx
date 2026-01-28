import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Colors } from '../../constants/Colors';
import api from '../../services/api.config';

export default function OrderDetails() {
    const { id } = useLocalSearchParams();
    const [order, setOrder] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const response = await api.get(`/orders/${id}`);
                setOrder(response.data.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id]);

    if (loading) return <View style={styles.center}><ActivityIndicator color={Colors.primary} /></View>;
    if (!order) return null;

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.title}>Order Details</Text>
            <Text style={styles.subtitle}>ID: {order._id}</Text>

            <View style={styles.card}>
                <Text style={styles.status}>Status: {order.status}</Text>
                <Text style={styles.total}>Total: ${order.grandTotal.toFixed(2)}</Text>
            </View>

            <Text style={styles.sectionTitle}>Items</Text>
            {order.products.map((item: any, idx: number) => (
                <View key={idx} style={styles.item}>
                    <Text style={styles.itemText}>{item.quantity}x {item.title}</Text>
                    <Text style={styles.itemPrice}>${item.price}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.light.text,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.gray,
        marginBottom: 24,
    },
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    status: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.primary,
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    total: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    itemText: {
        fontSize: 16,
    },
    itemPrice: {
        fontWeight: 'bold',
    },
});
