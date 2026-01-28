import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../store/authStore';
import { Colors } from '../../constants/Colors';
import { LogOut, Package, MapPin, ChevronRight, User as UserIcon, Lock } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
    const { user, logout } = useAuthStore();
    const router = useRouter();

    const menuItems = [
        { icon: UserIcon, label: 'Edit Profile', onPress: () => router.push('/profile/edit') },
        { icon: Lock, label: 'Change Password', onPress: () => router.push('/profile/change-password') },
        { icon: Package, label: 'My Orders', onPress: () => router.push('/orders') },
        { icon: MapPin, label: 'Shipping Address', onPress: () => router.push('/profile/edit') },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
                <Text style={styles.email}>{user?.email}</Text>
            </View>

            <View style={styles.section}>
                {menuItems.map((item, index) => (
                    <TouchableOpacity key={index} style={styles.menuItem} onPress={item.onPress}>
                        <View style={styles.menuIconBox}>
                            <item.icon size={20} color={Colors.primary} />
                        </View>
                        <Text style={styles.menuLabel}>{item.label}</Text>
                        <ChevronRight size={20} color={Colors.gray} />
                    </TouchableOpacity>
                ))}
            </View>

            <TouchableOpacity style={styles.logoutBtn} onPress={() => logout()}>
                <LogOut size={20} color={Colors.error} />
                <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    header: {
        alignItems: 'center',
        padding: 32,
        backgroundColor: '#fff',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 5,
    },
    avatarContainer: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        borderRadius: 50,
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#fff',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.light.text,
    },
    email: {
        fontSize: 16,
        color: Colors.gray,
        marginTop: 4,
    },
    section: {
        marginTop: 24,
        paddingHorizontal: 24,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
    },
    menuIconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#EEF2FF', // Light Indigo
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuLabel: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: Colors.light.text,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 'auto',
        marginBottom: 32,
        padding: 16,
    },
    logoutText: {
        color: Colors.error,
        fontWeight: 'bold',
        fontSize: 16,
        marginLeft: 8,
    },
});
