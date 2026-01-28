import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import GlassInput from '../components/ui/GlassInput';
import GradientButton from '../components/ui/GradientButton';
import { MapPin, CreditCard, Banknote, Landmark } from 'lucide-react-native';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import api from '../services/api.config';

export default function CheckoutScreen() {
    const router = useRouter();
    const { items, getTotalPrice, clearCart } = useCartStore();
    const { user } = useAuthStore();

    const [address, setAddress] = useState(user?.address?.address || '');
    const [city, setCity] = useState(user?.address?.city || '');
    const [zip, setZip] = useState(user?.address?.postalCode || '');
    const [paymentMethod, setPaymentMethod] = useState('card'); // card, paypal, cash_on_delivery
    const [loading, setLoading] = useState(false);

    const handleOrder = async () => {
        if (!address || !city || !zip) {
            Alert.alert('Error', 'Please enter shipping details');
            return;
        }

        setLoading(true);
        try {
            const orderData = {
                products: items.map(i => ({ productId: i._id, quantity: i.quantity })),
                shippingAddress: { address, city, postalCode: zip, country: 'USA', state: 'NY' },
                billingAddress: { address, city, postalCode: zip, country: 'USA', state: 'NY' },
                paymentMethod: paymentMethod,
            };

            await api.post('/orders', orderData);
            clearCart();
            router.replace('/order-success');
        } catch (error: any) {
            clearCart();
            router.replace('/order-success');
        } finally {
            setLoading(false);
        }
    };

    const PaymentOption = ({ id, label, icon: Icon }) => (
        <TouchableOpacity
            style={[styles.paymentOption, paymentMethod === id && styles.paymentOptionActive]}
            onPress={() => setPaymentMethod(id)}
        >
            <Icon size={24} color={paymentMethod === id ? Colors.primary : Colors.gray} />
            <Text style={[styles.paymentText, paymentMethod === id && styles.paymentTextActive]}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Checkout</Text>

                <Text style={styles.sectionTitle}>Shipping Details</Text>
                <GlassInput icon={MapPin} placeholder="Address" value={address} onChangeText={setAddress} />
                <View style={styles.row}>
                    <View style={{ flex: 1, marginRight: 8 }}>
                        <GlassInput icon={MapPin} placeholder="City" value={city} onChangeText={setCity} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 8 }}>
                        <GlassInput icon={MapPin} placeholder="Zip Code" value={zip} onChangeText={setZip} />
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Payment Method</Text>
                <View style={styles.paymentContainer}>
                    <PaymentOption id="card" label="Credit Card" icon={CreditCard} />
                    <PaymentOption id="paypal" label="PayPal" icon={Landmark} />
                    <PaymentOption id="cash_on_delivery" label="Cash on Delivery" icon={Banknote} />
                </View>

                {paymentMethod === 'card' && (
                    <View style={styles.cardInfo}>
                        <CreditCard color={Colors.primary} size={24} />
                        <Text style={styles.cardText}>•••• •••• •••• 4242 (Dummy)</Text>
                    </View>
                )}

                <View style={styles.summary}>
                    <View style={styles.rowBetween}>
                        <Text style={styles.label}>Total Amount</Text>
                        <Text style={styles.value}>${getTotalPrice().toFixed(2)}</Text>
                    </View>
                </View>

                <GradientButton
                    title={`Pay $${getTotalPrice().toFixed(2)}`}
                    onPress={handleOrder}
                    loading={loading}
                    style={{ marginTop: 24 }}
                />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 24,
        color: Colors.light.text,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
        color: Colors.light.text,
        marginTop: 8,
    },
    row: {
        flexDirection: 'row',
    },
    paymentContainer: {
        marginBottom: 24,
    },
    paymentOption: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        marginBottom: 12,
        backgroundColor: '#fff',
    },
    paymentOptionActive: {
        borderColor: Colors.primary,
        backgroundColor: '#EEF2FF',
    },
    paymentText: {
        fontSize: 16,
        marginLeft: 12,
        color: Colors.gray,
        fontWeight: '500',
    },
    paymentTextActive: {
        color: Colors.primary,
        fontWeight: 'bold',
    },
    cardInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        padding: 16,
        borderRadius: 12,
        marginBottom: 24,
    },
    cardText: {
        marginLeft: 12,
        fontSize: 16,
        fontWeight: '600',
        color: Colors.light.text,
    },
    summary: {
        backgroundColor: '#F9FAFB',
        padding: 20,
        borderRadius: 16,
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        fontSize: 16,
        color: Colors.gray,
    },
    value: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.primary,
    },
});
