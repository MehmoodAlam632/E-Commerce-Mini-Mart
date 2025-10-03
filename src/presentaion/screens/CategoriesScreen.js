// src/screens/CategoriesScreen.js
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSelector } from 'react-redux';

export default function CategoriesScreen({ navigation }) {
  const categories = useSelector(s => s.products.categories || []);

  if (!categories.length)
    return (
      <View style={styles.center}>
        <Text>No categories</Text>
      </View>
    );

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <FlatList
        data={categories}
        keyExtractor={i => i}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cat}
            onPress={() =>
              navigation.navigate('Main', {
                screen: 'Home',
                params: { category: item },
              })
            }
          >
            <Text style={{ textTransform: 'capitalize' }}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cat: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    marginBottom: 8,
  },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
