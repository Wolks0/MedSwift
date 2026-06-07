// src/screens/AdminLoginScreen.js

import React, { useState } from 'react';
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
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';

export default function AdminLoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const handleAdminLogin = async () => {
    if (!email || !password) {
      Alert.alert('Missing Fields', 'Please fill all fields');
      return;
    }
    
    if (email.trim() === 'medswift' && password === 'medswift26') {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigation.replace('Admin');
      }, 500);
    } else {
      Alert.alert('Admin Login Failed', 'Invalid User ID or Password');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* TOP */}
        <View style={styles.top}>
          <TouchableOpacity 
            style={{ position: 'absolute', top: 40, left: 20 }}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={28} color="#111827" />
          </TouchableOpacity>
          <View style={styles.logo}>
            <Image
              source={require('../../assets/logo2.png')}
              style={{ width: 110, height: 110, borderRadius: 55, resizeMode: 'cover' }}
            />
          </View>
          <Text style={styles.brand}>Admin Portal</Text>
          <Text style={styles.tag}>Secure access for MedSwift staff</Text>
        </View>

        {/* CARD */}
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Admin</Text>
          <Text style={styles.subtitle}>Sign in to manage operations</Text>

          {/* USER ID */}
          <Text style={styles.label}>ADMIN USER ID</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="person-outline" size={22} color="#9ca3af" />
            <TextInput
              style={styles.input}
              placeholder="Enter admin user ID"
              placeholderTextColor="#9ca3af"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* PASSWORD */}
          <Text style={styles.label}>PASSWORD</Text>
          <View style={styles.inputWrap}>
            <Ionicons name="lock-closed-outline" size={22} color="#9ca3af" />
            <TextInput
              style={styles.input}
              placeholder="Enter password"
              placeholderTextColor="#9ca3af"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={24}
                color="#9ca3af"
              />
            </TouchableOpacity>
          </View>

          {/* ADMIN LOGIN */}
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={handleAdminLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.loginText}>Authenticate</Text>
            )}
          </TouchableOpacity>

          {/* BACK TO USER LOGIN */}
          <TouchableOpacity
            style={styles.signupWrap}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.signupNormal}>Not an admin?</Text>
            <Text style={styles.signupBold}> Sign in as User</Text>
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
    backgroundColor: '#F0FFF0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  brand: {
    fontSize: 42,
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
    fontSize: 40,
    fontWeight: '900',
    color: '#111827',
  },
  subtitle: {
    fontSize: 20,
    color: '#6b7280',
    marginTop: 10,
    marginBottom: 40,
  },
  label: {
    color: '#6b7280',
    fontWeight: '800',
    fontSize: 14,
    marginBottom: 12,
    marginTop: 8,
    letterSpacing: 0.5,
  },
  inputWrap: {
    height: 70,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  input: {
    flex: 1,
    marginLeft: 14,
    fontSize: 16,
    color: '#111827',
  },
  loginBtn: {
    height: 70,
    backgroundColor: '#1E2394',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#1E2394',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  loginText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },
  signupWrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 34,
  },
  signupNormal: {
    color: '#6b7280',
    fontSize: 16,
  },
  signupBold: {
    color: '#1E2394',
    fontSize: 16,
    fontWeight: '800',
  },
});
