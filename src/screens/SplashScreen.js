// src/screens/SplashScreen.js

import React, {
  useEffect,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

export default function SplashScreen({
  navigation,
}) {
  useEffect(() => {
    const timer =
      setTimeout(() => {
        navigation.replace(
          'Login'
        );
      }, 2500);

    return () =>
      clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* LOGO */}

      <View style={styles.logoWrap}>
        <Image
          source={require('../../assets/logo2.png')}
          style={{ width: 120, height: 120, borderRadius: 60, resizeMode: 'cover' }}
        />
      </View>

      {/* BRAND */}

      <Text style={styles.logo}>
        <Text
          style={styles.logoRed}
        >
          Med
        </Text>
        Swift
      </Text>

      {/* TAGLINE */}

      <Text style={styles.tag}>
        Medicine Delivery,
        Swift & Safe
      </Text>

      {/* LOADER */}

      <View style={styles.dotWrap}>
        <View
          style={[
            styles.dot,
            {
              backgroundColor:
                '#111827',
            },
          ]}
        />

        <View style={styles.dot} />

        <View style={styles.dot} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D0F0C0',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  logoWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ffffff',

    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    marginTop: 28,
    fontSize: 44,
    fontWeight: '900',
    color: '#111827',
    letterSpacing: -1,
  },

  logoRed: {
    color: '#ff5252',
  },

  tag: {
    marginTop: 12,
    fontSize: 15,
    color: '#374151',
    textAlign: 'center',
    lineHeight: 22,
  },

  dotWrap: {
    flexDirection: 'row',
    marginTop: 34,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(17,24,39,0.3)',
    marginHorizontal: 4,
  },
});
