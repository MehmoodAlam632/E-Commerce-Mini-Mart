// src/screens/CartScreen.js
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { updateQuantity, removeFromCart, clearCart } from '../../utils/redux/slices/cartSlice';

export default function CartScreen() {
  const items = useSelector(s => s.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  if (items.length === 0)
    return (
      <View style={styles.center}>
        <Text>Your cart is empty</Text>
      </View>
    );

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <FlatList
        data={items}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={{ flex: 1 }}>{item.title}</Text>
            <View style={{ width: 90, alignItems: 'center' }}>
              <TextInput
                keyboardType="numeric"
                value={String(item.quantity)}
                onChangeText={t => {
                  const q = parseInt(t) || 0;
                  dispatch(updateQuantity({ id: item.id, quantity: q }));
                }}
                style={styles.qty}
              />
            </View>
            <Text style={{ width: 80, textAlign: 'right' }}>
              $ {(item.price * item.quantity).toFixed(2)}
            </Text>
            <TouchableOpacity
              onPress={() => dispatch(removeFromCart(item.id))}
              style={{ marginLeft: 8 }}
            >
              <Text>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.total}>Total: $ {total.toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.clearBtn}
          onPress={() => {
            Alert.alert('Clear cart', 'Are you sure?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Yes', onPress: () => dispatch(clearCart()) },
            ]);
          }}
        >
          <Text>Clear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  qty: {
    borderWidth: 1,
    borderColor: '#ddd',
    width: 60,
    padding: 6,
    textAlign: 'center',
    borderRadius: 6,
  },
  footer: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: '#eee',
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  total: { fontSize: 16, fontWeight: '700' },
  clearBtn: {
    padding: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
  },
});
