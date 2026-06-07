// src/screens/OrderTrackingScreen.js

import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ createdAt }) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!createdAt) return;
    const targetTime = new Date(createdAt).getTime() + 10 * 60 * 1000;
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetTime - now;
      
      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft(0);
      } else {
        setTimeLeft(difference);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [createdAt]);

  if (timeLeft <= 0) {
    return <Text style={{ color: '#ef4444', fontWeight: 'bold', fontSize: 13, marginTop: 6 }}>Validation Overdue</Text>;
  }

  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return (
    <Text style={{ color: '#eab308', fontWeight: 'bold', fontSize: 13, marginTop: 6 }}>
      Time left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
    </Text>
  );
};

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useOrders } from '../context/OrderContext';

export default function OrderTrackingScreen({
  navigation,
}) {
  const {
    orders = [],
    loading,
  } = useOrders();

  if (loading) {
    return (
      <SafeAreaView style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#1E2394"
        />

        <Text style={styles.loadingText}>
          Loading orders...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}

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

        <Text style={styles.headerTitle}>
          My Orders
        </Text>

        <View />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        {!orders.length ? (
          <View style={styles.empty}>
            <View
              style={
                styles.emptyIconWrap
              }
            >
              <Ionicons
                name="cube-outline"
                size={70}
                color="#9ca3af"
              />
            </View>

            <Text
              style={styles.emptyTitle}
            >
              No Orders Yet
            </Text>

            <Text
              style={styles.emptyText}
            >
              Your placed orders will
              appear here
            </Text>

            <TouchableOpacity
              style={
                styles.shopBtn
              }
              onPress={() =>
                navigation.navigate(
                  'Home'
                )
              }
            >
              <Text
                style={
                  styles.shopBtnText
                }
              >
                Browse Medicines
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          Array.isArray(orders) &&
          orders.map((order) => (
            <View
              key={order.id}
              style={styles.card}
            >
              {/* TOP */}

              <View style={styles.top}>
                <View>
                  <Text
                    style={
                      styles.orderId
                    }
                  >
                    #{order.id?.slice(
                      0,
                      8
                    )}
                  </Text>

                  <Text
                    style={
                      styles.date
                    }
                  >
                    {order.date ||
                      'Recent Order'}
                  </Text>

                  {order.status === 'Pending Validation' && (
                    <CountdownTimer createdAt={order.createdAt} />
                  )}
                </View>

                <View
                  style={[
                    styles.statusBox,

                    order.status ===
                    'Delivered'
                      ? styles.delivered
                      : order.status === 'Pending Validation'
                      ? { backgroundColor: '#fef3c7' }
                      : styles.active,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      order.status === 'Pending Validation' && { color: '#d97706' }
                    ]}
                  >
                    {order.status ||
                      'Processing'}
                  </Text>
                </View>
              </View>

              {/* ADDRESS */}

              <View
                style={
                  styles.infoRow
                }
              >
                <Ionicons
                  name="location-outline"
                  size={18}
                  color="#6b7280"
                />

                <Text
                  style={
                    styles.infoText
                  }
                >
                  {order.address ||
                    'No address'}
                </Text>
              </View>

              {/* PAYMENT */}

              <View
                style={
                  styles.infoRow
                }
              >
                <Ionicons
                  name="card-outline"
                  size={18}
                  color="#6b7280"
                />

                <Text
                  style={
                    styles.infoText
                  }
                >
                  {order.paymentMethod ||
                    'COD'}
                </Text>
              </View>

              <View
                style={styles.divider}
              />

              {/* ITEMS */}

              <Text
                style={
                  styles.itemsTitle
                }
              >
                Medicines
              </Text>

              {Array.isArray(
                order.items
              ) ? (
                order.items.map(
                  (
                    item,
                    index
                  ) => (
                    <View
                      key={index}
                      style={
                        styles.itemRow
                      }
                    >
                      <View>
                        <Text
                          style={
                            styles.itemName
                          }
                        >
                          {item?.name ||
                            'Medicine'}
                        </Text>

                        <Text
                          style={
                            styles.itemQty
                          }
                        >
                          Quantity:
                          {' '}
                          {item?.qty ||
                            1}
                        </Text>
                      </View>

                      <Text
                        style={
                          styles.itemPrice
                        }
                      >
                        ₹
                        {(item?.price ||
                          0) *
                          (item?.qty ||
                            1)}
                      </Text>
                    </View>
                  )
                )
              ) : (
                <Text
                  style={
                    styles.emptyItems
                  }
                >
                  No item details
                </Text>
              )}

              {/* TOTAL */}

              <View
                style={
                  styles.totalRow
                }
              >
                <Text
                  style={
                    styles.totalLabel
                  }
                >
                  Total Amount
                </Text>

                <Text
                  style={
                    styles.total
                  }
                >
                  ₹
                  {order.total || 0}
                </Text>
              </View>
            </View>
          ))
        )}

        <View
          style={{ height: 30 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0FFF0',
  },

  loadingText: {
    marginTop: 16,
    color: '#6b7280',
    fontSize: 15,
  },

  header: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F0FFF0',
    borderBottomWidth: 1,
    borderBottomColor:
      '#e5e7eb',
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },

  empty: {
    marginTop: 90,
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  emptyIconWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },

  emptyTitle: {
    marginTop: 26,
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },

  emptyText: {
    marginTop: 10,
    color: '#6b7280',
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
  },

  shopBtn: {
    marginTop: 28,
    backgroundColor: '#CB4154',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 18,
  },

  shopBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },

  card: {
    backgroundColor: '#D0F0C0',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 22,
    padding: 20,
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
    alignItems: 'center',
  },

  orderId: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },

  date: {
    marginTop: 6,
    color: '#6b7280',
    fontSize: 13,
  },

  statusBox: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
  },

  delivered: {
    backgroundColor: '#ffffff',
  },

  active: {
    backgroundColor: '#ffffff',
  },

  statusText: {
    fontWeight: '700',
    fontSize: 13,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },

  infoText: {
    marginLeft: 10,
    color: '#374151',
    flex: 1,
    lineHeight: 20,
  },

  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 20,
  },

  itemsTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 14,
  },

  itemRow: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    marginBottom: 16,
  },

  itemName: {
    fontWeight: '700',
    color: '#111827',
  },

  itemQty: {
    marginTop: 5,
    color: '#6b7280',
    fontSize: 13,
  },

  itemPrice: {
    fontWeight: '800',
    color: '#111827',
  },

  emptyItems: {
    color: '#9ca3af',
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor:
      '#e5e7eb',
  },

  totalLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },

  total: {
    fontSize: 24,
    fontWeight: '900',
    color: '#111827',
  },
});
