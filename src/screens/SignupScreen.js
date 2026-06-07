// src/screens/SignupScreen.js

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
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import {
  createUserWithEmailAndPassword,
} from 'firebase/auth';

import {
  doc,
  setDoc,
} from 'firebase/firestore';

import {
  auth,
  db,
} from '../firebase/config';

export default function SignupScreen({
  navigation,
}) {
  const [name, setName] =
    useState('');

  const [email, setEmail] =
    useState('');

  const [phone, setPhone] =
    useState('');

  const [password, setPassword] =
    useState('');

  const [loading, setLoading] =
    useState(false);

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);

  const handleSignup =
    async () => {
      if (
        !name.trim() ||
        !email.trim() ||
        !password.trim()
      ) {
        Alert.alert(
          'Missing Fields',
          'Please fill all required fields'
        );

        return;
      }

      if (password.length < 6) {
        Alert.alert(
          'Weak Password',
          'Password must be at least 6 characters'
        );

        return;
      }

      try {
        setLoading(true);

        const userCredential =
          await createUserWithEmailAndPassword(
            auth,
            email.trim(),
            password
          );

        const user =
          userCredential.user;

        // SAVE USER TO FIRESTORE

        await setDoc(
          doc(
            db,
            'users',
            user.uid
          ),
          {
            uid: user.uid,

            name,

            email,

            phone:
              phone ||
              '+91 98765 43210',

            createdAt:
              new Date().toISOString(),
          }
        );

        setLoading(false);

        Alert.alert(
          'Success',
          'Account created successfully'
        );

        navigation.replace(
          'Main'
        );
      } catch (error) {
        setLoading(false);

        let message =
          error.message;

        if (
          error.message.includes(
            'email-already-in-use'
          )
        ) {
          message =
            'This email is already registered';
        }

        Alert.alert(
          'Signup Failed',
          message
        );
      }
    };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : undefined
        }
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={
            false
          }
        >
          {/* TOP */}

          <View
            style={styles.topWrap}
          >
            <View
              style={styles.logoCircle}
            >
              <Image
                source={require('../../assets/logo2.png')}
                style={{ width: 90, height: 90, borderRadius: 45, resizeMode: 'cover' }}
              />
            </View>

            <Text style={styles.logo}>
              MedSwift
            </Text>

            <Text
              style={styles.topSub}
            >
              Fast medicine delivery at
              your fingertips
            </Text>
          </View>

          {/* CARD */}

          <View style={styles.card}>
            <Text style={styles.title}>
              Create Account
            </Text>

            <Text
              style={styles.subtitle}
            >
              Join MedSwift today
            </Text>

            {/* NAME */}

            <Text style={styles.label}>
              Full Name
            </Text>

            <View
              style={styles.inputWrap}
            >
              <Ionicons
                name="person-outline"
                size={20}
                color="#6b7280"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter full name"
                value={name}
                onChangeText={
                  setName
                }
                placeholderTextColor="#9ca3af"
              />
            </View>

            {/* EMAIL */}

            <Text style={styles.label}>
              Email Address
            </Text>

            <View
              style={styles.inputWrap}
            >
              <Ionicons
                name="mail-outline"
                size={20}
                color="#6b7280"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter email"
                value={email}
                onChangeText={
                  setEmail
                }
                autoCapitalize="none"
                keyboardType="email-address"
                placeholderTextColor="#9ca3af"
              />
            </View>

            {/* PHONE */}

            <Text style={styles.label}>
              Phone Number
            </Text>

            <View
              style={styles.inputWrap}
            >
              <Ionicons
                name="call-outline"
                size={20}
                color="#6b7280"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter phone number"
                value={phone}
                onChangeText={
                  setPhone
                }
                keyboardType="phone-pad"
                placeholderTextColor="#9ca3af"
              />
            </View>

            {/* PASSWORD */}

            <Text style={styles.label}>
              Password
            </Text>

            <View
              style={styles.inputWrap}
            >
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#6b7280"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter password"
                value={password}
                onChangeText={
                  setPassword
                }
                secureTextEntry={
                  !showPassword
                }
                placeholderTextColor="#9ca3af"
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
                  size={22}
                  color="#6b7280"
                />
              </TouchableOpacity>
            </View>

            {/* BUTTON */}

            <TouchableOpacity
              style={
                styles.signupBtn
              }
              onPress={
                handleSignup
              }
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator
                  color="#fff"
                />
              ) : (
                <Text
                  style={
                    styles.signupText
                  }
                >
                  Create Account
                </Text>
              )}
            </TouchableOpacity>

            {/* LOGIN */}

            <TouchableOpacity
              onPress={() =>
                navigation.navigate(
                  'Login'
                )
              }
            >
              <Text
                style={styles.login}
              >
                Already have an account?
                <Text
                  style={
                    styles.loginBold
                  }
                >
                  {' '}
                  Login
                </Text>
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={{ height: 30 }}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },

  topWrap: {
    backgroundColor: '#D0F0C0',
    paddingTop: 70,
    paddingBottom: 50,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    marginTop: 20,
    fontSize: 38,
    fontWeight: '900',
    color: '#111827',
  },

  topSub: {
    marginTop: 10,
    color: '#374151',
    fontSize: 15,
  },

  card: {
    marginHorizontal: 20,
    marginTop: -30,
    backgroundColor: '#F0FFF0',
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
  },

  subtitle: {
    fontSize: 15,
    color: '#6b7280',
    marginTop: 8,
    marginBottom: 34,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6b7280',
    marginBottom: 10,
    textTransform: 'uppercase',
  },

  inputWrap: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 18,
    height: 60,
    paddingHorizontal: 16,
    marginBottom: 22,

    flexDirection: 'row',
    alignItems: 'center',
  },

  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#111827',
  },

  signupBtn: {
    backgroundColor: '#CB4154',
    height: 60,
    borderRadius: 18,

    justifyContent: 'center',
    alignItems: 'center',

    marginTop: 10,
  },

  signupText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },

  login: {
    marginTop: 30,
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 15,
  },

  loginBold: {
    color: '#CB4154',
    fontWeight: '700',
  },
});
