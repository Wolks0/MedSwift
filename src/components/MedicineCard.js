// src/components/MedicineCard.js

import React from 'react';

import {
  View,
 Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

export default function MedicineCard({
  medicine,
  onPress,
}) {
  if (!medicine) {
    return null;
  }

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* IMAGE */}

      <View style={styles.imageBox}>
        <Ionicons
          name="medical-outline"
          size={42}
          color="#9ca3af"
        />
      </View>

      {/* CATEGORY */}

      <View style={styles.categoryWrap}>
        <Text style={styles.category}>
          {medicine.category ||
            'Medicine'}
        </Text>
      </View>

      {/* NAME */}

      <Text
        style={styles.name}
        numberOfLines={2}
      >
        {medicine.name}
      </Text>

      {/* BRAND */}

      <Text
        style={styles.brand}
        numberOfLines={1}
      >
        {medicine.brand}
      </Text>

      {/* PRICE */}

      <View style={styles.priceRow}>
        <Text
          style={
            styles.discountedPrice
          }
        >
          ₹
          {medicine.price || 0}
        </Text>

        {medicine.originalPrice ? (
          <Text
            style={
              styles.originalPrice
            }
          >
            ₹
            {
              medicine.originalPrice
            }
          </Text>
        ) : null}
      </View>

      {/* DISCOUNT */}

      {medicine.discount ? (
        <Text
          style={styles.discount}
        >
          {medicine.discount}
        </Text>
      ) : null}

      {/* STOCK */}

      <View style={styles.stockRow}>
        <Ionicons
          name={
            medicine.available ===
            false
              ? 'close-circle-outline'
              : 'checkmark-circle-outline'
          }
          size={14}
          color={
            medicine.available ===
            false
              ? '#ef4444'
              : '#16a34a'
          }
        />

        <Text
          style={[
            styles.stockText,
            {
              color:
                medicine.available ===
                false
                  ? '#ef4444'
                  : '#16a34a',
            },
          ]}
        >
          {medicine.available ===
          false
            ? 'Out of Stock'
            : 'Available'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#D0F0C0',
    borderRadius: 20,
    padding: 14,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  imageBox: {
    height: 110,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  categoryWrap: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 14,
  },

  category: {
    color: '#111827',
    fontSize: 11,
    fontWeight: '700',
  },

  name: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginTop: 12,
    minHeight: 40,
  },

  brand: {
    marginTop: 6,
    color: '#6b7280',
    fontSize: 13,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },

  discountedPrice: {
    fontSize: 22,
    fontWeight: '900',
    color: '#111827',
  },

  originalPrice: {
    marginLeft: 8,
    fontSize: 13,
    color: '#9ca3af',
    textDecorationLine:
      'line-through',
  },

  discount: {
    marginTop: 5,
    color: '#16a34a',
    fontWeight: '700',
    fontSize: 12,
  },

  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },

  stockText: {
    marginLeft: 5,
    fontSize: 12,
    fontWeight: '700',
  },
});
