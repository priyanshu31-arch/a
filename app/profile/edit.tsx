import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import GlassInput from '../../components/ui/GlassInput';
import GradientButton from '../../components/ui/GradientButton';
import { User, Phone, MapPin, Mail, ArrowLeft, Save } from 'lucide-react-native';
import { useAuthStore } from '../../store/authStore';

export default function EditProfileScreen() {
    const router = useRouter();
    const { user, updateProfile } = useAuthStore();

    const [firstName, setFirstName] = useState(user?.firstName || '');
    const [lastName, setLastName] = useState(user?.lastName || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [address, setAddress] = useState(user?.address?.address || '');
    const [city, setCity] = useState(user?.address?.city || '');
    const [zip, setZip] = useState(user?.address?.postalCode || '');
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        setLoading(true);
        try {
            await updateProfile({
                firstName,
                lastName,
                phone,
                address: {
                    address,
                    city,
                    postalCode: zip,
                    state: user?.address?.state || 'NY',
                    country: user?.address?.country || 'USA'
                }
            });
            Alert.alert('Success', 'Profile updated successfully');
            router.back();
        } catch (error: any) {
            Alert.alert('Error', 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Edit Profile</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>Personal Info</Text>
                <GlassInput icon={User} placeholder="First Name" value={firstName} onChangeText={setFirstName} />
                <GlassInput icon={User} placeholder="Last Name" value={lastName} onChangeText={setLastName} />
                <GlassInput icon={Phone} placeholder="Phone Number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

                <Text style={styles.sectionTitle}>Address</Text>
                <GlassInput icon={MapPin} placeholder="Street Address" value={address} onChangeText={setAddress} />
                <View style={styles.row}>
                    <View style={{ flex: 1, marginRight: 8 }}>
                        <GlassInput icon={MapPin} placeholder="City" value={city} onChangeText={setCity} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 8 }}>
                        <GlassInput icon={MapPin} placeholder="Zip Code" value={zip} onChangeText={setZip} />
                    </View>
                </View>

                <GradientButton
                    title="Save Changes"
                    onPress={handleSave}
                    loading={loading}
                    style={{ marginTop: 24 }}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    header: {
        padding: 24,
        paddingTop: 60,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.light.text,
    },
    content: {
        padding: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.light.text,
        marginBottom: 16,
        marginTop: 8,
    },
    row: {
        flexDirection: 'row',
    },
});
