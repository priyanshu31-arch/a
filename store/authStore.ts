import { create } from 'zustand';
import { storage } from '../utils/storage';
import { router } from 'expo-router';
import api from '../services/api.config';

export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
    image?: string;
    address?: {
        address: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
    };
    phone?: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    setAuth: (user: User, token: string) => Promise<void>;
    logout: () => Promise<void>;
    loadUser: () => Promise<void>;
    updateProfile: (data: Partial<User>) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,

    setAuth: async (user, token) => {
        set({ user, token, isAuthenticated: true });
    },

    logout: async () => {
        set({ user: null, token: null, isAuthenticated: false });
        router.replace('/(auth)/login');
    },

    loadUser: async () => {
        set({ isLoading: false });
    },

    updateProfile: async (data) => {
        try {
            const { user } = get();
            if (!user) return;

            const updatedUser = { ...user, ...data };
            set({ user: updatedUser });
            await storage.setItem('user', JSON.stringify(updatedUser));

            await api.put('/users/profile', data);

        } catch (error) {
            console.error('Update profile failed', error);
            throw error;
        }
    },
}));
