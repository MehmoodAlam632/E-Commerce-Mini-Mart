// src/screens/ProductDetailScreen.js
import React from 'react';
import {
  View,
  Text,
  Image,
  Button,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../utils/redux/slices/cartSlice';

export default function ProductDetailScreen({ route, navigation }) {
  const product = route.params?.product;
  const dispatch = useDispatch();

  if (!product)
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No product</Text>
      </View>
    );

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>$ {Number(product.price).toFixed(2)}</Text>
      <Text style={styles.desc}>{product.description}</Text>
      <Button
        title="Add to Cart"
        onPress={() => {
          dispatch(addToCart(product));
          navigation.navigate('Main', { screen: 'Cart' });
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: 300, marginBottom: 12 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  price: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  desc: { marginBottom: 16 },
});
