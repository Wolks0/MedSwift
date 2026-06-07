// src/screens/HomeScreen.js

import React, {
  useState,
  useEffect,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';
import * as Location from 'expo-location';

import {
  medicines,
  CATEGORIES,
} from '../data/sampleData';

import { useOrders } from '../context/OrderContext';

export default function HomeScreen({
  navigation,
}) {
  const { notifications = [] } = useOrders() || {};
  const unreadCount = notifications.filter(n => !n.read).length;

  const [search, setSearch] =
    useState('');

  const [
    selectedCat,
    setSelectedCat,
  ] = useState('All');

  const [userLocation, setUserLocation] = useState('Fetching location...');

  const [locationModal, setLocationModal] = useState(false);
  const [customLocation, setCustomLocation] = useState('');

  const fetchLiveLocation = async () => {
    setUserLocation('Fetching location...');
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setUserLocation('Permission denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      let geocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (geocode.length > 0) {
        const place = geocode[0];
        const city = place.city || place.subregion || place.region || 'Unknown';
        const area = place.name || place.street || 'Current Location';
        setUserLocation(`${area}, ${city}`);
      } else {
        setUserLocation('Location not found');
      }
    } catch (error) {
      setUserLocation('Anna Nagar, Chennai');
    }
  };

  useEffect(() => {
    fetchLiveLocation();
  }, []);

  // REALTIME REFRESH

  const [
    refresh,
    setRefresh,
  ] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRefresh(
        (prev) => !prev
      );
    }, 1000);

    return () =>
      clearInterval(interval);
  }, []);

  // FILTER MEDICINES

  const displayedMeds =
    selectedCat === 'All'
      ? medicines.filter(
          (item) =>
            item.name
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
        )
      : medicines.filter(
          (item) =>
            item.category ===
              selectedCat &&
            item.name
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
        );

  // MEDICINE CARD

  const MedicineCard = ({
    item,
  }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.card}
        onPress={() =>
          navigation.navigate(
            'ProductDetail',
            {
              medicine: item,
            }
          )
        }
      >
        {/* SIMPLE ICON */}

        <View
          style={
            styles.imageWrap
          }
        >
          <Ionicons
            name="medkit-outline"
            size={48}
            color="#1E2394"
          />
        </View>

        {/* CONTENT */}

        <View
          style={
            styles.content
          }
        >
          <Text
            numberOfLines={1}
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

          <View
            style={
              styles.priceRow
            }
          >
            <Text
              style={
                styles.price
              }
            >
              ₹{item.price}
            </Text>

            <Text
              style={
                styles.original
              }
            >
              ₹
              {
                item.originalPrice
              }
            </Text>
          </View>

          {/* DISCOUNT */}

          <View
            style={
              styles.discountWrap
            }
          >
            <Text
              style={
                styles.discount
              }
            >
              {
                item.discount
              }
            </Text>
          </View>

          {/* STOCK */}

          <Text
            style={[
              styles.stockText,

              {
                color:
                  item.available
                    ? '#16a34a'
                    : '#dc2626',
              },
            ]}
          >
            {item.available
              ? `${item.stock} left`
              : 'Out Of Stock'}
          </Text>

          {/* BUTTON */}

          <TouchableOpacity
            disabled={
              !item.available
            }
            style={[
              styles.cartBtn,

              !item.available && {
                backgroundColor:
                  '#d1d5db',
              },
            ]}
            onPress={() =>
              navigation.navigate(
                'ProductDetail',
                {
                  medicine:
                    item,
                }
              )
            }
          >
            <Ionicons
              name="cart-outline"
              size={18}
              color="#fff"
            />

            <Text
              style={
                styles.cartText
              }
            >
              {item.available
                ? 'View Medicine'
                : 'Out Of Stock'}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView
      style={styles.safe}
    >
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        {/* TOP BAR */}

        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => setLocationModal(true)}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text
                style={
                  styles.deliverText
                }
              >
                DELIVER TO
              </Text>
              <Ionicons name="chevron-down" size={14} color="#6b7280" style={{marginLeft: 4, marginTop: 2}} />
            </View>

            <Text
              style={
                styles.locationText
              }
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {userLocation}
            </Text>
          </TouchableOpacity>

          <View
            style={
              styles.topIcons
            }
          >
            <TouchableOpacity
              style={
                styles.iconBtn
              }
              onPress={() =>
                navigation.navigate(
                  'Notifications'
                )
              }
            >
              <Ionicons
                name="notifications-outline"
                size={24}
                color="#111827"
              />
              {unreadCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unreadCount > 9 ? '9+' : unreadCount}</Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.iconBtn
              }
              onPress={() =>
                navigation.navigate(
                  'Cart'
                )
              }
            >
              <Ionicons
                name="cart-outline"
                size={24}
                color="#111827"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.iconBtn
              }
              onPress={() =>
                navigation.navigate(
                  'Profile'
                )
              }
            >
              <Ionicons
                name="person-outline"
                size={24}
                color="#111827"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* BANNER */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Emergency Medicine?</Text>
          <Text style={styles.bannerTitle}>Delivered in 30 mins</Text>
          <Text style={styles.bannerSub}>Order from trusted nearby pharmacies</Text>
          <TouchableOpacity style={styles.bannerBtn}>
            <Text style={styles.bannerBtnText}>Order Now</Text>
          </TouchableOpacity>
        </View>

        {/* SEARCH */}
        <TouchableOpacity 
          activeOpacity={0.9} 
          style={styles.searchWrap}
          onPress={() => navigation.navigate('Search')}
        >
          <Ionicons name="search" size={24} color="#9ca3af" />
          <Text style={[styles.searchInput, { color: '#9ca3af', marginLeft: 10, alignSelf: 'center' }]}>
            Search medicines...
          </Text>
        </TouchableOpacity>

        {/* CATEGORIES */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20 }}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.catBtn, selectedCat === cat.label && { borderColor: '#CB4154' }]}
              onPress={() => setSelectedCat(cat.label)}
            >
              <Text style={[styles.catText, selectedCat === cat.label && { color: '#CB4154' }]}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* MEDICINES */}
        <View style={styles.medicineHeader}>
          <Text style={styles.sectionTitle}>Popular Medicines</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            paddingHorizontal: 20,
            paddingBottom: 120,
          }}
        >
          {displayedMeds.length >
          0 ? (
            displayedMeds.map(
              (item) => (
                <MedicineCard
                  key={item.id}
                  item={item}
                />
              )
            )
          ) : (
            <View
              style={
                styles.emptyWrap
              }
            >
              <Ionicons
                name="medkit-outline"
                size={80}
                color="#d1d5db"
              />

              <Text
                style={
                  styles.emptyText
                }
              >
                No Medicines Found
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* LOCATION MODAL */}
      <Modal visible={locationModal} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }}>
          <View style={{ backgroundColor: '#D0F0C0', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, borderWidth: 2, borderColor: '#ffffff' }}>
            <Text style={{ fontSize: 20, fontWeight: '800', color: '#111827', marginBottom: 20 }}>Change Location</Text>

            <TouchableOpacity 
              style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', padding: 16, borderRadius: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 }}
              onPress={() => {
                setLocationModal(false);
                fetchLiveLocation();
              }}
            >
              <Ionicons name="location" size={24} color="#111827" />
              <Text style={{ marginLeft: 12, fontSize: 16, fontWeight: '700', color: '#111827' }}>Use Live Location</Text>
            </TouchableOpacity>

            <View style={{ marginVertical: 10, alignItems: 'center' }}>
              <Text style={{ color: '#9ca3af', fontWeight: '600' }}>OR</Text>
            </View>

            <TextInput
              style={{ backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 16, padding: 16, fontSize: 16, marginBottom: 20, color: '#111827' }}
              placeholder="Enter Location Manually"
              placeholderTextColor="#9ca3af"
              value={customLocation}
              onChangeText={setCustomLocation}
            />

            <TouchableOpacity
              style={{ backgroundColor: '#111827', borderRadius: 16, padding: 18, alignItems: 'center' }}
              onPress={() => {
                if (customLocation.trim()) {
                  setUserLocation(customLocation);
                }
                setLocationModal(false);
              }}
            >
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>Save Location</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setLocationModal(false)} style={{ marginTop: 16, alignItems: 'center', paddingVertical: 10 }}>
              <Text style={{ color: '#6b7280', fontSize: 16, fontWeight: '600' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },

  topBar: {
    backgroundColor: '#F0FFF0',
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 18,

    flexDirection: 'row',

    justifyContent:
      'space-between',

    alignItems: 'center',
  },

  deliverText: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '700',
  },

  locationText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginTop: 4,
  },

  topIcons: {
    flexDirection: 'row',
  },

  iconBtn: {
    width: 50,
    height: 50,
    borderRadius: 18,
    backgroundColor: '#ffffff',

    justifyContent:
      'center',

    alignItems: 'center',

    marginLeft: 12,
  },

  banner: {
    margin: 20,
    backgroundColor:
      '#CB4154',

    borderRadius: 28,

    padding: 28,
  },

  bannerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 38,
  },

  bannerSub: {
    color: '#fff',
    fontSize: 17,
    marginTop: 20,
    lineHeight: 26,
  },

  bannerBtn: {
    width: 140,
    height: 54,
    borderRadius: 27,
    backgroundColor:
      '#fff',

    justifyContent:
      'center',

    alignItems: 'center',

    marginTop: 24,
  },

  bannerBtnText: {
    color: '#CB4154',
    fontSize: 20,
    fontWeight: '800',
  },

  searchWrap: {
    height: 68,
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    borderRadius: 22,
    paddingHorizontal: 20,

    flexDirection: 'row',

    alignItems: 'center',
  },

  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 18,
    color: '#111827',
  },

  sectionHeader: {
    paddingHorizontal: 20,
    marginTop: 34,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#111827',
  },

  catBtn: {
    height: 54,
    paddingHorizontal: 24,
    borderRadius: 18,
    backgroundColor: '#ffffff',

    justifyContent:
      'center',

    alignItems: 'center',

    marginRight: 14,

    borderWidth: 1.5,

    borderColor: '#f3f4f6',
  },

  catText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#6b7280',
  },

  medicineHeader: {
    paddingHorizontal: 20,
    marginTop: 34,
    marginBottom: 18,

    flexDirection: 'row',

    justifyContent:
      'space-between',

    alignItems: 'center',
  },

  seeAll: {
    color: '#CB4154',
    fontWeight: '800',
    fontSize: 18,
  },

  card: {
    backgroundColor: '#D0F0C0',
    borderRadius: 28,
    padding: 18,
    marginBottom: 18,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 2,
    borderColor: '#ffffff',
  },

  imageWrap: {
    width: 110,
    height: 110,
    borderRadius: 24,
    backgroundColor: '#F0FFF0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  content: {
    flex: 1,
    marginLeft: 18,
  },

  name: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },

  brand: {
    marginTop: 6,
    color: '#6b7280',
    fontSize: 15,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },

  price: {
    fontSize: 26,
    fontWeight: '900',
    color: '#111827',
  },

  original: {
    marginLeft: 10,
    color: '#9ca3af',
    textDecorationLine:
      'line-through',
  },

  discountWrap: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },

  discount: {
    color: '#16a34a',
    fontWeight: '700',
    fontSize: 12,
  },

  stockText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '700',
  },

  cartBtn: {
    marginTop: 14,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#111827',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  cartText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 8,
  },

  emptyWrap: {
    marginTop: 80,
    alignItems: 'center',
  },

  emptyText: {
    marginTop: 16,
    color: '#9ca3af',
    fontSize: 18,
    fontWeight: '600',
  },

  badge: {
    position: 'absolute',
    top: 6,
    right: 8,
    backgroundColor: '#CB4154',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
  },
});
