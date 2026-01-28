import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCartStore } from '../../store/cartStore';
import { Colors } from '../../constants/Colors';
import { Minus, Plus, Trash2 } from 'lucide-react-native';
import GradientButton from '../../components/ui/GradientButton';
import { useRouter } from 'expo-router';

export default function CartScreen() {
    const router = useRouter();
    const { items, removeFromCart, updateQuantity, getTotalPrice } = useCartStore();

    if (items.length === 0) {
        return (
            <SafeAreaView style={[styles.container, styles.center]}>
                <Text style={styles.emptyText}>Your cart is empty</Text>
                <GradientButton
                    title="Start Shopping"
                    onPress={() => router.push('/(tabs)/shop')}
                    style={{ width: 200, marginTop: 20 }}
                />
            </SafeAreaView>
        );
    }

    const renderItem = ({ item }) => (
        <View style={styles.itemContainer}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <View style={styles.itemInfo}>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>

                <View style={styles.controls}>
                    <TouchableOpacity onPress={() => updateQuantity(item._id, item.quantity - 1)} style={styles.ctrlBtn}>
                        <Minus size={16} color={Colors.gray} />
                    </TouchableOpacity>
                    <Text style={styles.qty}>{item.quantity}</Text>
                    <TouchableOpacity onPress={() => updateQuantity(item._id, item.quantity + 1)} style={styles.ctrlBtn}>
                        <Plus size={16} color={Colors.gray} />
                    </TouchableOpacity>
                </View>
            </View>
            <TouchableOpacity onPress={() => removeFromCart(item._id)} style={styles.deleteBtn}>
                <Trash2 size={20} color={Colors.error} />
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Text style={styles.headerTitle}>My Cart</Text>

            <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={(item) => item._id}
                contentContainerStyle={styles.list}
            />

            <View style={styles.footer}>
                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>${getTotalPrice().toFixed(2)}</Text>
                </View>
                <GradientButton
                    title="Checkout"
                    onPress={() => router.push('/checkout')}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        margin: 16,
        color: Colors.light.text,
    },
    emptyText: {
        fontSize: 18,
        color: Colors.gray,
    },
    list: {
        padding: 16,
    },
    itemContainer: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 16,
        marginBottom: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
    },
    itemInfo: {
        flex: 1,
        marginLeft: 16,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.light.text,
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.primary,
        marginVertical: 4,
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    ctrlBtn: {
        padding: 4,
        backgroundColor: '#F3F4F6',
        borderRadius: 8,
    },
    qty: {
        marginHorizontal: 12,
        fontWeight: '600',
    },
    deleteBtn: {
        padding: 8,
    },
    footer: {
        padding: 24,
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 10,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
        alignItems: 'flex-end',
    },
    totalLabel: {
        fontSize: 16,
        color: Colors.gray,
    },
    totalValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.light.text,
    },
});
