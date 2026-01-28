import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, TouchableOpacity, ScrollView, Modal, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/Colors';
import ProductCard from '../../components/ProductCard';
import GlassInput from '../../components/ui/GlassInput';
import api from '../../services/api.config';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../store/authStore';
import { Search, Filter, ArrowUpDown, X } from 'lucide-react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter/Sort State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('none'); // none, priceAsc, priceDesc, nameAsc
  const [showFilters, setShowFilters] = useState(false);

  // Categories (hardcoded based on seed or validated from API)
  const categories = ['All', 'smartphones', 'laptops', 'audio', 'footwear', 'gaming', 'televisions', 'home-appliances'];

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Fetch ALL products from seed (limit=100)
      const response = await api.get('/products?limit=100');
      setProducts(response.data.data.products);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    // Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Sort
    if (sortBy === 'priceAsc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'nameAsc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.firstName || 'Guest'}!</Text>
          <Text style={styles.subGreeting}>Welcome back to store</Text>
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setShowFilters(true)}>
          <Filter size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <GlassInput
        icon={Search}
        placeholder="Search products..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={{ marginBottom: 16 }}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.catPill, selectedCategory === cat && styles.catPillActive]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.catText, selectedCategory === cat && styles.catTextActive]}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.sortRow}>
        <Text style={styles.resultCount}>{filteredProducts.length} Products</Text>
        <TouchableOpacity style={styles.sortBtn} onPress={() => {
          if (sortBy === 'none') setSortBy('priceAsc');
          else if (sortBy === 'priceAsc') setSortBy('priceDesc');
          else setSortBy('none');
        }}>
          <Text style={styles.sortText}>
            {sortBy === 'none' ? 'Sort' : sortBy === 'priceAsc' ? 'Price: Low to High' : 'Price: High to Low'}
          </Text>
          <ArrowUpDown size={14} color={Colors.primary} style={{ marginLeft: 4 }} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item: any) => item._id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push(`/product/${item._id}`)}
          />
        )}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={renderHeader}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchProducts} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  header: {
    marginBottom: 16,
    paddingHorizontal: 16, // Move padding inside to handle full width scroll
    paddingTop: 16,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.light.text,
  },
  subGreeting: {
    fontSize: 14,
    color: Colors.gray,
  },
  filterBtn: {
    backgroundColor: Colors.primary,
    padding: 10,
    borderRadius: 12,
  },
  catScroll: {
    marginBottom: 16,
  },
  catPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  catPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  catText: {
    color: Colors.gray,
    fontWeight: '600',
  },
  catTextActive: {
    color: '#fff',
  },
  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  resultCount: {
    fontSize: 14,
    color: Colors.gray,
    fontWeight: '600',
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
});
