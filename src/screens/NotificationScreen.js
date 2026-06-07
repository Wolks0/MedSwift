// src/screens/NotificationScreen.js

import React from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useOrders } from '../context/OrderContext';

export default function NotificationScreen() {
  const {
    notifications = [],
  } = useOrders();

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.title}>
          Notifications
        </Text>
      </View>

      {/* LIST */}

      <FlatList
        data={notifications}
        keyExtractor={(item) =>
          item.id
        }
        contentContainerStyle={{
          padding: 20,
        }}
        ListEmptyComponent={
          <View
            style={
              styles.emptyWrap
            }
          >
            <Ionicons
              name="notifications-outline"
              size={70}
              color="#d1d5db"
            />

            <Text
              style={
                styles.emptyText
              }
            >
              No Notifications Yet
            </Text>
          </View>
        }
        renderItem={({
          item,
        }) => (
          <View
            style={
              styles.card
            }
          >
            <View
              style={
                styles.iconWrap
              }
            >
              <Ionicons
                name="notifications"
                size={22}
                color="#fff"
              />
            </View>

            <View
              style={{
                flex: 1,
              }}
            >
              <Text
                style={
                  styles.cardTitle
                }
              >
                {item.title}
              </Text>

              <Text
                style={
                  styles.message
                }
              >
                {item.message}
              </Text>

              <Text
                style={styles.time}
              >
                {item.time}
              </Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },

  header: {
    padding: 20,
    backgroundColor: '#F0FFF0',
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#111827',
  },

  emptyWrap: {
    marginTop: 120,
    alignItems: 'center',
  },

  emptyText: {
    marginTop: 20,
    color: '#6b7280',
    fontSize: 16,
  },

  card: {
    backgroundColor: '#D0F0C0',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#111827',
  },

  message: {
    marginTop: 6,
    color: '#4b5563',
    lineHeight: 22,
  },

  time: {
    marginTop: 10,
    color: '#9ca3af',
    fontSize: 12,
  },
});
