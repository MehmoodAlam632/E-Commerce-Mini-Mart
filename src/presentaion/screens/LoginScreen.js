// src/screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import LinearGradientCombination from '../components/LinearGradientCombination';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HARDCODED = { username: 'user', password: 'password' };

export default function LoginScreen({ navigation }) {
    const safeAreaInsets = useSafeAreaInsets();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (username === HARDCODED.username && password === HARDCODED.password) {
        navigation.replace('Main');
      } else {
        Alert.alert('Login failed', 'Invalid credentials. Use user / password');
      }
    }, 600);
  };

  return (
    // <View style={{flex: 1, paddingTop: safeAreaInsets.top, paddingBottom: safeAreaInsets.bottom}}>
      <LinearGradientCombination>
        <View style={styles.mainContainer}>
          <Text style={styles.title}>Mini E-Commerce</Text>
          <TextInput
            placeholder="Username"
            placeholderTextColor={'grey'}
            value={username}
            onChangeText={setUsername}
            style={styles.input}
            autoCapitalize="none"
          />
          <TextInput
            placeholder="Password"
            placeholderTextColor={'grey'}
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
          />
          <Button
            title={loading ? 'Signing...' : 'Login'}
            onPress={login}
            disabled={loading}
          />
          <Text style={styles.hint}>Try: user / password</Text>
        </View>
      </LinearGradientCombination>
    // </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, },
  mainContainer: {
     justifyContent: 'center', padding: 20
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    color: '#000',
  },
  hint: { marginTop: 12, textAlign: 'center', color: '#666' },
});
