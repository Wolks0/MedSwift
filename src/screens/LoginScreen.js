// src/screens/LoginScreen.js

import React, {
  useState,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
  Image,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import {
  signInWithEmailAndPassword,
} from 'firebase/auth';

import {
  auth,
  db,
} from '../firebase/config';

import {
  collection,
  query,
  where,
  getDocs,
} from 'firebase/firestore';

export default function LoginScreen({
  navigation,
}) {
  const [emailOrPhone, setEmailOrPhone] =
    useState('');

  const [password, setPassword] =
    useState('');

  const [loading, setLoading] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  // USER LOGIN

  const handleLogin =
    async () => {
      try {
        if (!emailOrPhone || !password) {
          Alert.alert(
            'Missing Fields',
            'Please fill all fields'
          );
          return;
        }

        setLoading(true);

        let finalEmail = emailOrPhone.trim();

        // If input doesn't contain '@', treat as phone number and query Firestore
        if (!finalEmail.includes('@')) {
          const q = query(
            collection(db, 'users'),
            where('phone', '==', finalEmail)
          );
          const querySnapshot = await getDocs(q);

          if (!querySnapshot.empty) {
            finalEmail = querySnapshot.docs[0].data().email;
          } else {
            setLoading(false);
            Alert.alert(
              'Login Failed',
              'No account found with this phone number.'
            );
            return;
          }
        }

        await signInWithEmailAndPassword(
          auth,
          finalEmail,
          password
        );

        setLoading(false);

        navigation.replace('Main');
      } catch (error) {
        setLoading(false);
        Alert.alert(
          'Login Failed',
          error.message
        );
      }
    };


  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        {/* TOP */}

        <View style={styles.top}>
          <View style={styles.logo}>
            <Image
              source={require('../../assets/logo2.png')}
              style={{ width: 110, height: 110, borderRadius: 55, resizeMode: 'cover' }}
            />
          </View>

          <Text style={styles.brand}>
            MedSwift
          </Text>

          <Text style={styles.tag}>
            Medicine delivery made fast and reliable
          </Text>
        </View>

        {/* CARD */}

        <View style={styles.card}>
          <Text style={styles.title}>
            Welcome Back
          </Text>

          <Text
            style={
              styles.subtitle
            }
          >
            Sign in to continue
          </Text>

          {/* EMAIL OR PHONE */}

          <Text style={styles.label}>
            EMAIL OR PHONE NUMBER
          </Text>

          <View
            style={
              styles.inputWrap
            }
          >
            <Ionicons
              name="person-outline"
              size={22}
              color="#9ca3af"
            />

            <TextInput
              style={
                styles.input
              }
              placeholder="Enter email or phone"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              value={emailOrPhone}
              onChangeText={
                setEmailOrPhone
              }
            />
          </View>

          {/* PASSWORD */}

          <Text style={styles.label}>
            PASSWORD
          </Text>

          <View
            style={
              styles.inputWrap
            }
          >
            <Ionicons
              name="lock-closed-outline"
              size={22}
              color="#9ca3af"
            />

            <TextInput
              style={
                styles.input
              }
              placeholder="Enter password"
              placeholderTextColor="#9ca3af"
              secureTextEntry={
                !showPassword
              }
              value={password}
              onChangeText={
                setPassword
              }
            />

            <TouchableOpacity
              onPress={() =>
                setShowPassword(
                  !showPassword
                )
              }
            >
              <Ionicons
                name={
                  showPassword
                    ? 'eye-off-outline'
                    : 'eye-outline'
                }
                size={24}
                color="#9ca3af"
              />
            </TouchableOpacity>
          </View>

          {/* USER LOGIN */}

          <TouchableOpacity
            style={styles.loginBtn}
            onPress={
              handleLogin
            }
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text
                style={
                  styles.loginText
                }
              >
                Sign In
              </Text>
            )}
          </TouchableOpacity>

          {/* ADMIN LOGIN */}

          <TouchableOpacity
            style={
              styles.adminBtn
            }
            onPress={() => navigation.navigate('AdminLogin')}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={20}
              color="#1E2394"
            />

            <Text
              style={
                styles.adminText
              }
            >
              Admin Login
            </Text>
          </TouchableOpacity>

          {/* SIGNUP */}

          <TouchableOpacity
            style={
              styles.signupWrap
            }
            onPress={() =>
              navigation.navigate(
                'Signup'
              )
            }
          >
            <Text
              style={
                styles.signupNormal
              }
            >
              New to MedSwift?
            </Text>

            <Text
              style={
                styles.signupBold
              }
            >
              {' '}
              Create account
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },

  top: {
    backgroundColor: '#D0F0C0',
    height: 320,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  logo: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },

  brand: {
    fontSize: 54,
    fontWeight: '900',
    color: '#111827',
  },

  tag: {
    marginTop: 10,
    color: '#374151',
    fontSize: 18,
    textAlign: 'center',
    paddingHorizontal: 30,
  },

  card: {
    backgroundColor: '#F0FFF0',
    marginHorizontal: 22,
    marginTop: -40,
    borderRadius: 34,
    padding: 30,
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  title: {
    fontSize: 50,
    fontWeight: '900',
    color: '#111827',
  },

  subtitle: {
    fontSize: 22,
    color: '#6b7280',
    marginTop: 10,
    marginBottom: 40,
  },

  label: {
    color: '#6b7280',
    fontWeight: '800',
    fontSize: 16,
    marginBottom: 12,
    marginTop: 8,
  },

  inputWrap: {
    height: 78,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },

  input: {
    flex: 1,
    marginLeft: 14,
    fontSize: 18,
    color: '#111827',
  },

  loginBtn: {
    height: 76,
    backgroundColor: '#CB4154',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  loginText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
  },

  adminBtn: {
    height: 70,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#374151',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
    flexDirection: 'row',
  },

  adminText: {
    color: '#374151',
    fontSize: 22,
    fontWeight: '800',
    marginLeft: 10,
  },

  signupWrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 34,
  },

  signupNormal: {
    color: '#6b7280',
    fontSize: 18,
  },

  signupBold: {
    color: '#CB4154',
    fontSize: 18,
    fontWeight: '800',
  },
});
