// src/screens/CartScreen.js

import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useCart } from '../context/CartContext';

export default function CartScreen({
  navigation,
}) {
  const {
    cart = [],
    increaseQty,
    decreaseQty,
    removeFromCart,
    subtotal,
    deliveryFee,
    platformFee,
    total,
  } = useCart();

  if (!cart.length) {
    return (
      <SafeAreaView
        style={styles.emptySafe}
      >
        <Ionicons
          name="cart-outline"
          size={90}
          color="#d1d5db"
        />

        <Text style={styles.emptyTitle}>
          Your cart is empty
        </Text>

        <Text style={styles.emptySub}>
          Add medicines to continue
        </Text>

        <TouchableOpacity
          style={styles.shopBtn}
          onPress={() =>
            navigation.navigate('Home')
          }
        >
          <Text style={styles.shopText}>
            Browse Medicines
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() =>
              navigation.goBack()
            }
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#111827"
            />
          </TouchableOpacity>

          <Text style={styles.title}>
            My Cart
          </Text>

          <View />
        </View>

        {Array.isArray(cart) &&
          cart.map((item) => (
            <View
              key={item.id}
              style={styles.card}
            >
              <View style={styles.top}>
                <View>
                  <Text
                    style={
                      styles.name
                    }
                  >
                    {item.name}
                  </Text>

                  <Text
                    style={
                      styles.brand
                    }
                  >
                    {item.brand}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() =>
                    removeFromCart(
                      item.id
                    )
                  }
                >
                  <Ionicons
                    name="trash-outline"
                    size={22}
                    color="#ef4444"
                  />
                </TouchableOpacity>
              </View>

              <View
                style={styles.bottom}
              >
                <Text
                  style={
                    styles.price
                  }
                >
                  ₹{item.price}
                </Text>

                <View
                  style={
                    styles.qtyWrap
                  }
                >
                  <TouchableOpacity
                    style={
                      styles.qtyBtn
                    }
                    onPress={() =>
                      decreaseQty(
                        item.id
                      )
                    }
                  >
                    <Ionicons
                      name="remove"
                      size={18}
                      color="#111827"
                    />
                  </TouchableOpacity>

                  <Text
                    style={
                      styles.qtyText
                    }
                  >
                    {item.qty}
                  </Text>

                  <TouchableOpacity
                    style={
                      styles.qtyBtn
                    }
                    onPress={() =>
                      increaseQty(
                        item.id
                      )
                    }
                  >
                    <Ionicons
                      name="add"
                      size={18}
                      color="#111827"
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}

        {/* BILL */}

        <View style={styles.bill}>
          <Text style={styles.billTitle}>
            Bill Summary
          </Text>

          <View style={styles.row}>
            <Text>Subtotal</Text>

            <Text>
              ₹{subtotal}
            </Text>
          </View>

          <View style={styles.row}>
            <Text>
              Delivery Fee
            </Text>

            <Text>
              ₹{deliveryFee}
            </Text>
          </View>

          <View style={styles.row}>
            <Text>
              Platform Fee
            </Text>

            <Text>
              ₹{platformFee}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text
              style={
                styles.totalLabel
              }
            >
              Total
            </Text>

            <Text
              style={
                styles.total
              }
            >
              ₹{total}
            </Text>
          </View>
        </View>

        {/* CHECKOUT */}

        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() =>
            navigation.navigate(
              'Checkout'
            )
          }
        >
          <Text
            style={
              styles.checkoutText
            }
          >
            Proceed to Checkout
          </Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },

  emptySafe: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0FFF0',
    padding: 30,
  },

  emptyTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginTop: 20,
  },

  emptySub: {
    color: '#6b7280',
    marginTop: 10,
    fontSize: 15,
  },

  shopBtn: {
    marginTop: 28,
    backgroundColor: '#CB4154',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
  },

  shopText: {
    color: '#fff',
    fontWeight: '700',
  },

  header: {
    padding: 16,
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
  },

  card: {
    backgroundColor: '#D0F0C0',
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 18,
    padding: 18,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  top: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },

  brand: {
    marginTop: 6,
    color: '#6b7280',
  },

  bottom: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
  },

  price: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },

  qtyWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  qtyText: {
    marginHorizontal: 18,
    fontSize: 18,
    fontWeight: '700',
  },

  bill: {
    backgroundColor: '#D0F0C0',
    margin: 16,
    borderRadius: 18,
    padding: 20,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  billTitle: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 18,
  },

  row: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    marginBottom: 14,
  },

  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 12,
  },

  totalLabel: {
    fontSize: 20,
    fontWeight: '800',
  },

  total: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },

  checkoutBtn: {
    marginHorizontal: 16,
    backgroundColor: '#CB4154',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
  },

  checkoutText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
