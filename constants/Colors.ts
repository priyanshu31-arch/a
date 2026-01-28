export const Colors = {
    light: {
        text: '#11181C',
        background: '#fff',
        tint: '#fff',
        icon: '#687076',
        tabIconDefault: '#687076',
        tabIconSelected: '#fff',
    },
    dark: {
        text: '#ECEDEE',
        background: '#151718',
        tint: '#fff',
        icon: '#9BA1A6',
        tabIconDefault: '#9BA1A6',
        tabIconSelected: '#fff',
    },
    primary: '#DC2626',
    secondary: '#EF4444',
    success: '#10B981',
    error: '#EF4444',
    gray: '#6B7280',
    lightGray: '#F3F4F6',
    surface: 'rgba(255, 255, 255, 0.9)',
    gradients: {
        primary: ['#DC2626', '#EA580C'] as const,
        secondary: ['#EF4444', '#F97316'] as const,
        dark: ['#1F2937', '#111827'] as const,
    }
};
