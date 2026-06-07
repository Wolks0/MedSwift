// src/screens/ProductDetailScreen.js

import React, {
  useState,
  useEffect,
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useCart } from '../context/CartContext';
import { medicines } from '../data/sampleData';

export default function ProductDetailScreen({
  route,
  navigation,
}) {
  const routeMedicine =
    route?.params?.medicine || {};

  const [refresh, setRefresh] =
    useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRefresh(
        (prev) => !prev
      );
    }, 1000);

    return () =>
      clearInterval(interval);
  }, []);

  const medicine =
    medicines.find(
      (m) =>
        m.id ===
        routeMedicine.id
    ) || routeMedicine;

  const { addToCart } =
    useCart();

  const [qty, setQty] =
    useState(1);

  const increaseQty = () => {
    setQty((prev) => prev + 1);
  };

  const decreaseQty = () => {
    if (qty > 1) {
      setQty((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      ...medicine,
      qty,
      price:
        medicine.price || 0,
    });

    Alert.alert(
      'Added to Cart',
      `${qty} item(s) added`
    );
  };

  const totalPrice =
    (medicine.price || 0) * qty;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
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
        </View>

        {/* CONTENT */}

        <View style={styles.container}>
          {/* IMAGE */}

          <View style={styles.imageBox}>
            <Ionicons
              name="medical-outline"
              size={74}
              color="#9ca3af"
            />
          </View>

          {/* CATEGORY */}

          <View
            style={
              styles.categoryBadge
            }
          >
            <Text
              style={
                styles.categoryText
              }
            >
              {medicine.category ||
                'Medicine'}
            </Text>
          </View>

          {/* NAME */}

          <Text style={styles.title}>
            {medicine.name ||
              'Medicine'}
          </Text>

          <Text style={styles.brand}>
            {medicine.brand ||
              'Unknown Brand'}
          </Text>

          {/* PRICE */}

          <View
            style={styles.priceRow}
          >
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

          {medicine.discount ? (
            <Text
              style={
                styles.discount
              }
            >
              {medicine.discount}
            </Text>
          ) : null}

          {/* DESCRIPTION */}

          <Text style={styles.desc}>
            {medicine.description ||
              'Fast delivery from nearby verified pharmacies.'}
          </Text>

          {/* STOCK */}

          <View
            style={styles.stockRow}
          >
            <Ionicons
              name={
                medicine.available ===
                false
                  ? 'close-circle-outline'
                  : 'checkmark-circle-outline'
              }
              size={18}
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
                : 'In Stock'}
            </Text>
          </View>

          {/* QUANTITY */}

          <Text
            style={styles.qtyLabel}
          >
            Quantity
          </Text>

          <View style={styles.qtyWrap}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={
                decreaseQty
              }
            >
              <Ionicons
                name="remove"
                size={18}
                color="#111827"
              />
            </TouchableOpacity>

            <Text
              style={styles.qtyText}
            >
              {qty}
            </Text>

            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={
                increaseQty
              }
            >
              <Ionicons
                name="add"
                size={18}
                color="#111827"
              />
            </TouchableOpacity>
          </View>

          {/* TOTAL */}

          <View
            style={styles.totalBox}
          >
            <Text
              style={
                styles.totalLabel
              }
            >
              Total Price
            </Text>

            <Text
              style={
                styles.totalPrice
              }
            >
              ₹{totalPrice}
            </Text>
          </View>

          {/* BUTTON */}

          <TouchableOpacity
            style={[
              styles.cartBtn,

              medicine.available ===
                false &&
                styles.disabledBtn,
            ]}
            onPress={
              handleAddToCart
            }
            disabled={
              medicine.available ===
              false
            }
          >
            <Ionicons
              name="cart-outline"
              size={20}
              color="#fff"
            />

            <Text
              style={
                styles.cartBtnText
              }
            >
              {medicine.available ===
              false
                ? 'Unavailable'
                : 'Add to Cart'}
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

  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },

  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F0FFF0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  container: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  imageBox: {
    height: 220,
    borderRadius: 28,
    backgroundColor: '#D0F0C0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },

  categoryText: {
    color: '#111827',
    fontWeight: '700',
    fontSize: 13,
  },

  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#111827',
    marginTop: 18,
  },

  brand: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 6,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },

  discountedPrice: {
    fontSize: 34,
    fontWeight: '900',
    color: '#111827',
  },

  originalPrice: {
    marginLeft: 12,
    fontSize: 18,
    color: '#9ca3af',
    textDecorationLine:
      'line-through',
  },

  discount: {
    marginTop: 8,
    color: '#16a34a',
    fontWeight: '700',
    fontSize: 15,
  },

  desc: {
    fontSize: 15,
    lineHeight: 25,
    color: '#4b5563',
    marginTop: 22,
  },

  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },

  stockText: {
    marginLeft: 8,
    fontWeight: '700',
  },

  qtyLabel: {
    fontSize: 17,
    fontWeight: '800',
    marginTop: 30,
    marginBottom: 14,
    color: '#111827',
  },

  qtyWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  qtyBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  qtyText: {
    fontSize: 22,
    fontWeight: '800',
    marginHorizontal: 22,
    color: '#111827',
  },

  totalBox: {
    marginTop: 30,
    backgroundColor: '#D0F0C0',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  totalLabel: {
    fontSize: 14,
    color: '#6b7280',
  },

  totalPrice: {
    fontSize: 34,
    fontWeight: '900',
    color: '#111827',
    marginTop: 6,
  },

  cartBtn: {
    marginTop: 28,
    backgroundColor: '#CB4154',
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  disabledBtn: {
    backgroundColor: '#9ca3af',
  },

  cartBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    marginLeft: 10,
  },
});
