// src/components/PharmacyCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const PharmacyCard = ({ pharmacy, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      {/* Icon */}
      <View style={styles.iconBox}>
        <Text style={styles.icon}>{'🏥'}</Text>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{pharmacy.name}</Text>
        <Text style={styles.address} numberOfLines={1}>{pharmacy.address}</Text>
        <Text style={styles.delivery}>{'⏱ ' + pharmacy.deliveryTime}</Text>
      </View>

      {/* Right side */}
      <View style={styles.right}>
        <Text style={styles.rating}>{pharmacy.rating + ' ⭐'}</Text>
        <View style={[
          styles.statusBadge,
          { backgroundColor: pharmacy.isOpen ? '#e8f5e9' : '#fce4ec' },
        ]}>
          <Text style={[
            styles.statusText,
            { color: pharmacy.isOpen ? '#2e7d32' : '#c62828' },
          ]}>
            {pharmacy.isOpen ? 'Open' : 'Closed'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F0FFF0',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 14,
    marginHorizontal: 14,
    marginBottom: 10,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#e8f5e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  address: {
    fontSize: 12,
    color: '#6b7280',
  },
  delivery: {
    fontSize: 11,
    color: '#00897B',
    fontWeight: '600',
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
  },
  rating: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
});

export default PharmacyCard;
