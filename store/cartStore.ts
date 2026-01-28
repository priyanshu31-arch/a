import { create } from 'zustand';

export interface CartItem {
    _id: string;
    title: string;
    price: number;
    thumbnail: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    addToCart: (product: any, quantity?: number) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getTotalPrice: () => number;
    getTotalItems: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
    items: [],

    addToCart: (product, quantity = 1) => {
        set((state) => {
            const existingItem = state.items.find((item) => item._id === product._id);
            if (existingItem) {
                return {
                    items: state.items.map((item) =>
                        item._id === product._id
                            ? { ...item, quantity: item.quantity + quantity }
                            : item
                    ),
                };
            } else {
                return {
                    items: [
                        ...state.items,
                        {
                            _id: product._id,
                            title: product.title,
                            price: product.price,
                            thumbnail: product.thumbnail,
                            quantity: quantity,
                        },
                    ],
                };
            }
        });
    },

    removeFromCart: (productId) => {
        set((state) => ({
            items: state.items.filter((item) => item._id !== productId),
        }));
    },

    updateQuantity: (productId, quantity) => {
        set((state) => ({
            items: state.items.map((item) =>
                item._id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
            ),
        }));
    },

    clearCart: () => {
        set({ items: [] });
    },

    getTotalPrice: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.price * item.quantity, 0);
    },

    getTotalItems: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.quantity, 0);
    },
}));
