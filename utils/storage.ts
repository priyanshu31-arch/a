import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

export const storage = {
    getItem: async (key: string) => {
        if (isWeb) {
            if (typeof localStorage !== 'undefined') {
                return localStorage.getItem(key);
            }
            return null;
        }
        return await SecureStore.getItemAsync(key);
    },

    setItem: async (key: string, value: string) => {
        if (isWeb) {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(key, value);
            }
            return;
        }
        await SecureStore.setItemAsync(key, value);
    },

    deleteItem: async (key: string) => {
        if (isWeb) {
            if (typeof localStorage !== 'undefined') {
                localStorage.removeItem(key);
            }
            return;
        }
        await SecureStore.deleteItemAsync(key);
    }
};
