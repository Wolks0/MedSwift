// src/navigation/AppNavigator.js

import React from 'react';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createStackNavigator,
} from '@react-navigation/stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import Ionicons from 'react-native-vector-icons/Ionicons';

import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import AdminLoginScreen from '../screens/AdminLoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import OrderTrackingScreen from '../screens/OrderTrackingScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AdminDashboard from '../screens/AdminDashboard';
import NotificationScreen from '../screens/NotificationScreen';

const Stack =
  createStackNavigator();

const Tab =
  createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({
        route,
      }) => ({
        headerShown: false,

        tabBarStyle: {
          height: 70,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: '#F0FFF0',
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },

        tabBarActiveTintColor:
          '#CB4154',

        tabBarInactiveTintColor:
          '#9ca3af',

        tabBarIcon: ({
          focused,
        }) => {
          let iconName;

          if (
            route.name ===
            'Home'
          ) {
            iconName =
              'home-outline';
          } else if (
            route.name ===
            'Search'
          ) {
            iconName =
              'search-outline';
          } else if (
            route.name ===
            'Cart'
          ) {
            iconName =
              'cart-outline';
          } else if (
            route.name ===
            'Orders'
          ) {
            iconName =
              'cube-outline';
          } else if (
            route.name ===
            'Profile'
          ) {
            iconName =
              'person-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={22}
              color={
                focused
                  ? '#CB4154'
                  : '#9ca3af'
              }
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Search"
        component={SearchScreen}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
      />

      <Tab.Screen
        name="Orders"
        component={
          OrderTrackingScreen
        }
      />

      <Tab.Screen
        name="Profile"
        component={
          ProfileScreen
        }
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Splash"
          component={
            SplashScreen
          }
        />

        <Stack.Screen
          name="Login"
          component={
            LoginScreen
          }
        />

        <Stack.Screen
          name="AdminLogin"
          component={
            AdminLoginScreen
          }
        />

        <Stack.Screen
          name="Signup"
          component={
            SignupScreen
          }
        />

        <Stack.Screen
          name="Main"
          component={
            MainTabs
          }
        />

        <Stack.Screen
          name="ProductDetail"
          component={
            ProductDetailScreen
          }
        />

        <Stack.Screen
          name="Checkout"
          component={
            CheckoutScreen
          }
        />

        <Stack.Screen
          name="OrderTracking"
          component={
            OrderTrackingScreen
          }
        />

        <Stack.Screen
          name="Admin"
          component={
            AdminDashboard
          }
        />

        {/* NEW NOTIFICATION SCREEN */}

        <Stack.Screen
          name="Notifications"
          component={
            NotificationScreen
          }
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
