// src/screens/ProductListScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchCategories } from '../../utils/redux/slices/productsSlice';
import ProductCard from '../components/ProductCard';
import Icon from 'react-native-vector-icons/Ionicons';

export default function ProductListScreen({ navigation }) {
  const dispatch = useDispatch();
  const { items, categories, loading, error } = useSelector(s => s.products);
  const cartCount = useSelector(s => s.cart.items.length);

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [display, setDisplay] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    let filtered = items;
    if (category !== 'all')
      filtered = filtered.filter(p => p.category === category);
    if (query.trim())
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()),
      );
    setDisplay(filtered);
  }, [items, query, category]);

  useEffect(() => {
    // header right cart count
    navigation.setOptions({
      headerShown: true,
      title: 'Products',
      headerRight: () => (
        <TouchableOpacity
          style={{ marginRight: 12 }}
          onPress={() => navigation.navigate('Main', { screen: 'Cart' })}
        >
          <Icon name="cart-outline" size={22} color="#000" />
          <Text
            style={{
              color: '#000',
              position: 'absolute',
              right: -6,
              top: -6,
              backgroundColor: '#ff3b30',
              color: '#fff',
              paddingHorizontal: 6,
              borderRadius: 10,
              fontSize: 12,
            }}
          >
            {cartCount}
          </Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, cartCount]);

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  if (error)
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red' }}>Error: {error}</Text>
        <TouchableOpacity
          onPress={() => dispatch(fetchProducts())}
          style={{ marginTop: 12 }}
        >
          <Text>Retry</Text>
        </TouchableOpacity>
      </View>
    );

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <TextInput
        placeholder="Search products"
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />
      <View style={styles.catRow}>
        <TouchableOpacity
          style={[styles.catBtn, category === 'all' && styles.catActive]}
          onPress={() => setCategory('all')}
        >
          <Text>All</Text>
        </TouchableOpacity>
        {categories.map(c => (
          <TouchableOpacity
            key={c}
            style={[styles.catBtn, category === c && styles.catActive]}
            onPress={() => setCategory(c)}
          >
            <Text>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={display}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate('ProductDetail', { product: item })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  search: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  catRow: { flexDirection: 'row', marginBottom: 8, flexWrap: 'wrap' },
  catBtn: {
    padding: 8,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  catActive: { backgroundColor: '#f0f0f0' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
