// src/components/CartItem.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CartItem = ({ item, onIncrease, onDecrease }) => {
  return (
    <View style={styles.container}>
      {/* Emoji icon */}
      <View style={styles.iconBox}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>

      {/* Name + price */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.price}>{'₹' + item.price + ' each'}</Text>
      </View>

      {/* Qty controls */}
      <View style={styles.qtyRow}>
        <TouchableOpacity style={styles.qBtn} onPress={() => onDecrease(item.id)}>
          <Text style={styles.qBtnText}>{'−'}</Text>
        </TouchableOpacity>
        <Text style={styles.qty}>{item.qty}</Text>
        <TouchableOpacity style={styles.qBtn} onPress={() => onIncrease(item.id)}>
          <Text style={styles.qBtnText}>{'+'}</Text>
        </TouchableOpacity>
      </View>

      {/* Line total */}
      <Text style={styles.lineTotal}>{'₹' + (item.price * item.qty)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F0FFF0',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 12,
    marginBottom: 10,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: '#f0f4ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 28,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 2,
  },
  price: {
    fontSize: 12,
    color: '#6b7280',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  qBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  qty: {
    fontSize: 14,
    fontWeight: '800',
    minWidth: 18,
    textAlign: 'center',
    color: '#1a1a2e',
  },
  lineTotal: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1A237E',
  },
});

export default CartItem;
