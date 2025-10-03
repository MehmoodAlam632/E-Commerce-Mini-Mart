// src/navigation/index.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from '../screens/LoginScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import ProductListScreen from '../screens/ProductListScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
// import Icon from 'react-native-vector-icons/Ionicons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export default function Navigation() {
  function BottomTabs() {
    return (
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#000', // black tab bar
            height: 64,
            paddingBottom: 6,
            paddingTop: 6,
          },
          tabBarActiveTintColor: '#fff',
          tabBarInactiveTintColor: '#8a8a8a',
          tabBarShowLabel: true,
          tabBarIcon: ({ color, size }) => {
            let name = 'home-outline';
            if (route.name === 'Home') name = 'home-outline';
            else if (route.name === 'Categories') name = 'grid-outline';
            else if (route.name === 'Cart') name = 'cart-outline';
            else if (route.name === 'Profile') name = 'person-outline';
            return <Icon name={name} size={22} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={ProductListScreen}
          options={{ title: 'Products' }}
        />
        <Tab.Screen name="Categories" component={CategoriesScreen} />
        <Tab.Screen name="Cart" component={CartScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={BottomTabs} />
        <Stack.Screen
          name="ProductDetail"
          component={ProductDetailScreen}
          options={{ headerShown: true }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
