// src/screens/CheckoutScreen.js

import React, {
  useState,
  useEffect,
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  ScrollView,
  ActivityIndicator,
  Image,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useCart } from '../context/CartContext';

import { useOrders } from '../context/OrderContext';

import { useAddresses } from '../context/AddressContext';

import { reduceMedicineStock } from '../data/sampleData';

import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';

export default function CheckoutScreen({
  navigation,
}) {
  const [address, setAddress] =
    useState('');

  const [paymentMethod, setPaymentMethod] =
    useState('COD');

  const [loading, setLoading] =
    useState(false);

  const [saveCurrent, setSaveCurrent] =
    useState(false);

  const [houseNo, setHouseNo] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');

  const [prescriptionImage, setPrescriptionImage] = useState(null);

  const handleImageUpload = () => {
    Alert.alert(
      'Upload Prescription',
      'Choose an option',
      [
        {
          text: 'Take Photo',
          onPress: takePicture,
        },
        {
          text: 'Choose from Gallery',
          onPress: pickImage,
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  const takePicture = async () => {
    try {
      let { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Camera permissions are required to take a picture.');
        return;
      }

      let result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setPrescriptionImage(result.assets[0].uri);
      }
    } catch (error) {
      console.log('Error taking picture: ', error);
    }
  };

  const pickImage = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setPrescriptionImage(result.assets[0].uri);
      }
    } catch (error) {
      console.log('Error picking image: ', error);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          let location = await Location.getCurrentPositionAsync({});
          let geocode = await Location.reverseGeocodeAsync({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          });

          if (geocode.length > 0) {
            const place = geocode[0];
            const currentCity = place.city || place.subregion || place.region || '';
            const street = place.street || '';
            if (currentCity) setCity(currentCity);
            if (street) setAddressLine2(street);
          }
        }
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const {
    addresses = [],
    saveAddress,
  } = useAddresses();

  const {
    cart = [],
    subtotal = 0,
    deliveryFee = 0,
    platformFee = 0,
    total = 0,
    clearCart,
  } = useCart();

  const { addOrder } =
    useOrders();

  const handleOrder =
    async () => {
      const finalAddress = address.trim() || [houseNo, addressLine1, addressLine2, city].filter(Boolean).join(', ');

      if (!finalAddress) {
        Alert.alert(
          'Address Required',
          'Please enter delivery address or select a saved one'
        );

        return;
      }

      if (!cart.length) {
        Alert.alert(
          'Empty Cart',
          'Please add medicines first'
        );

        return;
      }

      try {
        setLoading(true);

        if (
          saveCurrent &&
          finalAddress
        ) {
          await saveAddress(
            finalAddress
          );
        }

        const formattedItems =
          Array.isArray(cart)
            ? cart.map((item) => ({
                id: item.id,
                name:
                  item.name ||
                  'Medicine',
                qty:
                  item.qty || 1,
                price:
                  item.price ||
                  0,
                brand:
                  item.brand ||
                  '',
              }))
            : [];

        cart.forEach((item) => {
          reduceMedicineStock(
            item.id,
            item.qty || 1
          );
        });

        await addOrder({
          items: formattedItems,

          total,

          subtotal,

          deliveryFee,

          platformFee,

          paymentMethod,

          address: finalAddress,

          prescriptionImage,

          status: prescriptionImage ? 'Pending Validation' : 'Order Confirmed',
        });

        clearCart();

        setLoading(false);

        Alert.alert(
          'Success',
          'Order placed successfully'
        );

        navigation.replace(
          'OrderTracking'
        );
      } catch (error) {
        setLoading(false);

        Alert.alert(
          'Order Failed',
          error.message
        );
      }
    };

  const handleSelectSavedAddress = (savedAddress) => {
    const parts = savedAddress.split(',').map((p) => p.trim());
    if (parts.length >= 4) {
      setHouseNo(parts[0]);
      setAddressLine1(parts[1]);
      setAddressLine2(parts[2]);
      setCity(parts.slice(3).join(', '));
    } else if (parts.length === 3) {
      setHouseNo(parts[0]);
      setAddressLine1(parts[1]);
      setAddressLine2('');
      setCity(parts[2]);
    } else if (parts.length === 2) {
      setHouseNo('');
      setAddressLine1(parts[0]);
      setAddressLine2('');
      setCity(parts[1]);
    } else {
      setHouseNo('');
      setAddressLine1(savedAddress);
      setAddressLine2('');
      setCity('');
    }
    setAddress('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity
            onPress={() =>
              navigation.goBack()
            }
          >
            <Ionicons
              name="arrow-back"
              size={26}
              color="#111827"
            />
          </TouchableOpacity>

          <Text style={styles.title}>
            Checkout
          </Text>

          <View />
        </View>

        <View style={styles.container}>
          {/* ADDRESS */}

          <Text style={styles.label}>
            Delivery Address
          </Text>

          <TextInput
            style={styles.singleInput}
            placeholder="House / Flat No."
            value={houseNo}
            onChangeText={(val) => { setHouseNo(val); setAddress(''); }}
          />

          <TextInput
            style={styles.singleInput}
            placeholder="Address Line 1"
            value={addressLine1}
            onChangeText={(val) => { setAddressLine1(val); setAddress(''); }}
          />

          <TextInput
            style={styles.singleInput}
            placeholder="Address Line 2 (Area/Street)"
            value={addressLine2}
            onChangeText={(val) => { setAddressLine2(val); setAddress(''); }}
          />

          <TextInput
            style={styles.singleInput}
            placeholder="City / Region"
            value={city}
            onChangeText={(val) => { setCity(val); setAddress(''); }}
          />

          {/* The saved address indicator is no longer needed since inputs are populated directly */}

          {/* SAVED ADDRESSES */}

          <Text
            style={styles.sectionTitle}
          >
            Saved Addresses
          </Text>

          {Array.isArray(
            addresses
          ) &&
          addresses.length > 0 ? (
            addresses.map(
              (item) => (
                <TouchableOpacity
                  key={item.id}
                  style={
                    styles.addressCard
                  }
                  onPress={() =>
                    handleSelectSavedAddress(item.address)
                  }
                >
                  <Ionicons
                    name="location-outline"
                    size={20}
                    color="#1E2394"
                  />

                  <Text
                    style={
                      styles.addressText
                    }
                  >
                    {item.address}
                  </Text>
                </TouchableOpacity>
              )
            )
          ) : (
            <Text
              style={
                styles.noAddress
              }
            >
              No saved addresses
            </Text>
          )}

          {/* SAVE OPTION */}

          <TouchableOpacity
            style={styles.saveRow}
            onPress={() =>
              setSaveCurrent(
                !saveCurrent
              )
            }
          >
            <Ionicons
              name={
                saveCurrent
                  ? 'checkbox-outline'
                  : 'square-outline'
              }
              size={22}
              color="#1E2394"
            />

            <Text
              style={
                styles.saveLabel
              }
            >
              Save this address
            </Text>
          </TouchableOpacity>

          {/* PRESCRIPTION UPLOAD */}

          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
            Upload Prescription
          </Text>

          {prescriptionImage ? (
            <View style={{ marginBottom: 20, position: 'relative' }}>
              <Image 
                source={{ uri: prescriptionImage }} 
                style={{ width: '100%', height: 200, borderRadius: 16, resizeMode: 'cover' }} 
              />
              <TouchableOpacity 
                style={{ position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.6)', padding: 8, borderRadius: 20 }}
                onPress={() => setPrescriptionImage(null)}
              >
                <Ionicons name="close" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={{ backgroundColor: '#eef2ff', borderWidth: 1, borderColor: '#c7d2fe', borderStyle: 'dashed', borderRadius: 16, padding: 30, alignItems: 'center', marginBottom: 20 }}
              onPress={handleImageUpload}
            >
              <Ionicons name="document-text-outline" size={32} color="#1E2394" style={{ marginBottom: 10 }} />
              <Text style={{ color: '#1E2394', fontWeight: '700', fontSize: 16 }}>Tap to Upload Prescription</Text>
              <Text style={{ color: '#6b7280', fontSize: 13, marginTop: 4 }}>Required for scheduled drugs</Text>
            </TouchableOpacity>
          )}

          {/* PAYMENT */}

          <Text
            style={styles.sectionTitle}
          >
            Payment Method
          </Text>

          {/* COD */}

          <TouchableOpacity
            style={[
              styles.paymentCard,

              paymentMethod ===
                'COD' &&
                styles.paymentActive,
            ]}
            onPress={() =>
              setPaymentMethod(
                'COD'
              )
            }
          >
            <View
              style={
                styles.paymentRow
              }
            >
              <Ionicons
                name="cash-outline"
                size={22}
                color="#111827"
              />

              <Text
                style={
                  styles.payText
                }
              >
                Cash on Delivery
              </Text>
            </View>
          </TouchableOpacity>

          {/* UPI */}

          <TouchableOpacity
            style={[
              styles.paymentCard,

              paymentMethod ===
                'UPI' &&
                styles.paymentActive,
            ]}
            onPress={() =>
              setPaymentMethod(
                'UPI'
              )
            }
          >
            <View
              style={
                styles.paymentRow
              }
            >
              <Ionicons
                name="phone-portrait-outline"
                size={22}
                color="#111827"
              />

              <Text
                style={
                  styles.payText
                }
              >
                UPI Payment
              </Text>
            </View>
          </TouchableOpacity>

          {/* CARD */}

          <TouchableOpacity
            style={[
              styles.paymentCard,

              paymentMethod ===
                'CARD' &&
                styles.paymentActive,
            ]}
            onPress={() =>
              setPaymentMethod(
                'CARD'
              )
            }
          >
            <View
              style={
                styles.paymentRow
              }
            >
              <Ionicons
                name="card-outline"
                size={22}
                color="#111827"
              />

              <Text
                style={
                  styles.payText
                }
              >
                Debit / Credit Card
              </Text>
            </View>
          </TouchableOpacity>

          {/* SUMMARY */}

          <View style={styles.summary}>
            <Text
              style={styles.sumTitle}
            >
              Order Summary
            </Text>

            <View style={styles.row}>
              <Text>
                Subtotal
              </Text>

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

            <View
              style={styles.divider}
            />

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

          {/* BUTTON */}

          <TouchableOpacity
            style={styles.orderBtn}
            onPress={handleOrder}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator
                color="#fff"
              />
            ) : (
              <Text
                style={
                  styles.orderText
                }
              >
                Place Order
              </Text>
            )}
          </TouchableOpacity>

          <View
            style={{ height: 30 }}
          />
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
    padding: 16,
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
    backgroundColor: '#F0FFF0',
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
  },

  container: {
    padding: 20,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 16,
    padding: 16,
    minHeight: 120,
    textAlignVertical: 'top',
    fontSize: 15,
  },

  singleInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    fontSize: 15,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: 30,
    marginBottom: 16,
    color: '#111827',
  },

  addressCard: {
    backgroundColor: '#D0F0C0',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  addressText: {
    marginLeft: 12,
    flex: 1,
    color: '#374151',
    lineHeight: 22,
  },

  noAddress: {
    color: '#6b7280',
    marginBottom: 20,
  },

  saveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  saveLabel: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },

  paymentCard: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },

  paymentActive: {
    borderColor: '#ffffff',
    backgroundColor: '#D0F0C0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  payText: {
    marginLeft: 12,
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },

  summary: {
    marginTop: 34,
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

  sumTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 22,
    color: '#111827',
  },

  row: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    marginBottom: 16,
  },

  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 12,
  },

  totalLabel: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },

  total: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
  },

  orderBtn: {
    marginTop: 30,
    backgroundColor: '#CB4154',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
  },

  orderText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 17,
  },
});
