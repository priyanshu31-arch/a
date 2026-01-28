import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import GradientButton from '../components/ui/GradientButton';
import { CheckCircle } from 'lucide-react-native';

export default function OrderSuccess() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <CheckCircle size={80} color={Colors.success} />
            <Text style={styles.title}>Booking Successful!</Text>
            <Text style={styles.subtitle}>Thank you for your purchase.</Text>

            <GradientButton
                title="Continue Shopping"
                onPress={() => router.replace('/(tabs)')}
                style={styles.btn}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.light.text,
        marginTop: 24,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.gray,
        marginBottom: 48,
    },
    btn: {
        width: '100%',
    },
});
