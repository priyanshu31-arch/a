import React from 'react';
import { TextInput, View, StyleSheet, TextInputProps } from 'react-native';
import { Colors } from '../../constants/Colors';
import { LucideIcon } from 'lucide-react-native';

interface GlassInputProps extends TextInputProps {
    icon?: LucideIcon;
}

export default function GlassInput({ icon: Icon, style, ...props }: GlassInputProps) {
    return (
        <View style={styles.container}>
            {Icon && <Icon size={20} color={Colors.gray} style={styles.icon} />}
            <TextInput
                placeholderTextColor="#9CA3AF"
                style={[styles.input, style]}
                {...props}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6', // Fallback/Simple background
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: 16,
        paddingHorizontal: 16,
        height: 56,
    },
    icon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: Colors.light.text,
        height: '100%',
    },
});
