import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, ActivityIndicator, Dimensions, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Star, ShoppingCart, ShieldCheck, Truck, RefreshCw, Box } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import GradientButton from '../../components/ui/GradientButton';
import { useCartStore } from '../../store/cartStore';
import api from '../../services/api.config';

const { width } = Dimensions.get('window');

export default function ProductDetails() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const addToCart = useCartStore((s) => s.addToCart);

    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const response = await api.get(`/products/${id}`);
            setProduct(response.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = () => {
        if (product) {
            addToCart(product);
            router.back();
        }
    };

    const renderImageItem = ({ item }: { item: string }) => (
        <View style={styles.imageWrapper}>
            <Image source={{ uri: item }} style={styles.image} resizeMode="contain" />
        </View>
    );

    const InfoBadge = ({ icon: Icon, text, label }: { icon: any, text: string, label: string }) => (
        <View style={styles.infoBadge}>
            <View style={styles.iconCircle}>
                <Icon size={20} color={Colors.primary} />
            </View>
            <View>
                <Text style={styles.infoLabel}>{label}</Text>
                <Text style={styles.infoText}>{text}</Text>
            </View>
        </View>
    );

    if (loading) return <View style={styles.center}><ActivityIndicator color={Colors.primary} /></View>;
    if (!product) return null;

    // Use images array or fallback to thumbnail
    const images = product.images && product.images.length > 0 ? product.images : [product.thumbnail];

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.carouselContainer}>
                    <FlatList
                        data={images}
                        renderItem={renderImageItem}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={(e) => {
                            const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
                            setActiveImageIndex(newIndex);
                        }}
                    />
                    <View style={styles.pagination}>
                        {images.map((_: any, index: number) => (
                            <View
                                key={index}
                                style={[styles.dot, index === activeImageIndex && styles.activeDot]}
                            />
                        ))}
                    </View>

                    <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                        <ArrowLeft color="#000" size={24} />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <View style={styles.header}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.brand}>{product.brand}</Text>
                            <Text style={styles.title}>{product.title}</Text>
                            <View style={styles.ratingRow}>
                                <Star size={16} color="#FFD700" fill="#FFD700" />
                                <Text style={styles.ratingText}>{product.rating}  •  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}</Text>
                            </View>
                        </View>
                        <Text style={styles.price}>${product.price}</Text>
                    </View>

                    <View style={{ marginBottom: 24 }}>
                        <Text style={{ color: Colors.gray, fontSize: 14 }}>
                            {product.warrantyInformation} • {product.shippingInformation} • {product.returnPolicy}
                        </Text>
                    </View>

                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{product.description}</Text>

                    <View style={styles.specsContainer}>
                        <Text style={styles.sectionTitle}>Specifications</Text>
                        <View style={styles.specRow}>
                            <Text style={styles.specLabel}>SKU</Text>
                            <Text style={styles.specValue}>{product.sku}</Text>
                        </View>
                        <View style={styles.specRow}>
                            <Text style={styles.specLabel}>Weight</Text>
                            <Text style={styles.specValue}>{product.weight}g</Text>
                        </View>
                        {product.dimensions && (
                            <View style={styles.specRow}>
                                <Text style={styles.specLabel}>Dimensions</Text>
                                <Text style={styles.specValue}>{product.dimensions.width} x {product.dimensions.height} x {product.dimensions.depth} mm</Text>
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <GradientButton
                    title="Add to Cart"
                    onPress={handleAddToCart}
                    style={styles.cartBtn}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    carouselContainer: {
        height: 350,
        backgroundColor: '#F9FAFB',
        position: 'relative',
    },
    imageWrapper: {
        width: width,
        height: 350,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '80%',
        height: '80%',
    },
    pagination: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 20,
        alignSelf: 'center',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#D1D5DB',
        marginHorizontal: 4,
    },
    activeDot: {
        backgroundColor: Colors.primary,
        width: 20,
    },
    backBtn: {
        position: 'absolute',
        top: 50,
        left: 20,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    content: {
        padding: 24,
        backgroundColor: '#fff',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        marginTop: -20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    brand: {
        fontSize: 14,
        color: Colors.primary,
        fontWeight: '700',
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: Colors.light.text,
        marginBottom: 8,
        lineHeight: 32,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        marginLeft: 6,
        color: Colors.gray,
        fontWeight: '500',
    },
    price: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    quickInfoGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 40,
        backgroundColor: '#F9FAFB',
        padding: 16,
        borderRadius: 16,
    },
    infoBadge: {
        width: '50%',
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    iconCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#EEF2FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    infoLabel: {
        fontSize: 12,
        color: Colors.gray,
        fontWeight: '600',
    },
    infoText: {
        fontSize: 12,
        color: Colors.light.text,
        fontWeight: '500',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
        color: Colors.light.text,
    },
    description: {
        fontSize: 16,
        color: '#4B5563',
        lineHeight: 24,
        marginBottom: 24,
    },
    specsContainer: {
        backgroundColor: '#F9FAFB',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
    },
    specRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    specLabel: {
        color: Colors.gray,
        fontWeight: '500',
    },
    specValue: {
        color: Colors.light.text,
        fontWeight: '600',
    },
    footer: {
        padding: 24,
        paddingBottom: 40,
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        backgroundColor: '#fff',
    },
    cartBtn: {
        width: '100%',
    },
});
