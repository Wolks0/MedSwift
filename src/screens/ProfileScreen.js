// src/screens/ProfileScreen.js

import React, {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
  Switch,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import {
  signOut,
} from 'firebase/auth';

import {
  doc,
  getDoc,
  updateDoc,
} from 'firebase/firestore';

import {
  auth,
  db,
} from '../firebase/config';

import { useOrders } from '../context/OrderContext';

import { useAddresses } from '../context/AddressContext';

import { useTheme } from '../context/ThemeContext';

export default function ProfileScreen({
  navigation,
}) {
  const user = auth.currentUser;

  const { isDarkMode, toggleTheme, colors } = useTheme();

  const { orders = [] } =
    useOrders();

  const {
    addresses = [],
    editAddress,
  } = useAddresses();

  const [name, setName] =
    useState('');

  const [phone, setPhone] =
    useState('');

  const [editing, setEditing] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [editName, setEditName] =
    useState('');

  const [editPhone, setEditPhone] =
    useState('');

  const [savedAmount, setSavedAmount] =
    useState(0);

  const [showAddresses, setShowAddresses] =
    useState(false);

  const [addressModal, setAddressModal] =
    useState(false);

  const [editedAddress, setEditedAddress] =
    useState('');

  const [
    editingAddressId,
    setEditingAddressId,
  ] = useState(null);

  // FEEDBACK STATES

  const [feedbackModal, setFeedbackModal] =
    useState(false);

  const [feedbackText, setFeedbackText] =
    useState('');

  // ABOUT MODAL

  const [aboutModal, setAboutModal] =
    useState(false);

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    calculateStats();
  }, [orders]);

  const calculateStats = () => {
    let savings = 0;

    if (Array.isArray(orders)) {
      orders.forEach((order) => {
        savings += Math.floor(
          (order?.total || 0) *
            0.08
        );
      });
    }

    setSavedAmount(savings);
  };

  const fetchUserData =
    async () => {
      try {
        if (!user?.uid) {
          return;
        }

        const docRef = doc(
          db,
          'users',
          user.uid
        );

        const docSnap =
          await getDoc(docRef);

        if (docSnap.exists()) {
          const data =
            docSnap.data();

          setName(
            data?.name || ''
          );

          setPhone(
            data?.phone ||
              '+91 98765 43210'
          );

          setEditName(
            data?.name || ''
          );

          setEditPhone(
            data?.phone ||
              '+91 98765 43210'
          );
        }

        setLoading(false);
      } catch (error) {
        setLoading(false);

        console.log(error);
      }
    };

  // SAVE PROFILE

  const saveProfile =
    async () => {
      try {
        if (
          !editName.trim()
        ) {
          Alert.alert(
            'Missing Name',
            'Please enter your name'
          );

          return;
        }

        await updateDoc(
          doc(
            db,
            'users',
            user.uid
          ),
          {
            name: editName,
            phone: editPhone,
          }
        );

        setName(editName);

        setPhone(editPhone);

        setEditing(false);

        Alert.alert(
          'Success',
          'Profile updated successfully'
        );
      } catch (error) {
        Alert.alert(
          'Error',
          error.message
        );
      }
    };

  // UPDATE ADDRESS

  const updateAddress =
    async () => {
      try {
        await editAddress(
          editingAddressId,
          editedAddress
        );

        Alert.alert(
          'Success',
          'Address updated'
        );

        setAddressModal(false);
      } catch (error) {
        Alert.alert(
          'Error',
          error.message
        );
      }
    };

  // SUBMIT FEEDBACK

  const submitFeedback = () => {
    if (!feedbackText.trim()) {
      Alert.alert(
        'Empty Feedback',
        'Please enter feedback'
      );

      return;
    }

    const newFeedback = {
      id: Date.now().toString(),

      user:
        name || 'Customer',

      message: feedbackText,

      time: 'Just now',
    };

    if (!global.feedbacks) {
      global.feedbacks = [];
    }

    global.feedbacks.unshift(
      newFeedback
    );

    Alert.alert(
      'Thank You ❤️',
      'Feedback submitted successfully'
    );

    setFeedbackText('');

    setFeedbackModal(false);
  };

  // LOGOUT

  const handleLogout =
    async () => {
      try {
        await signOut(auth);

        navigation.replace(
          'Login'
        );
      } catch (error) {
        Alert.alert(
          'Logout Failed',
          error.message
        );
      }
    };

  if (loading) {
    return (
      <SafeAreaView
        style={
          styles.loaderWrap
        }
      >
        <ActivityIndicator
          size="large"
          color="#1E2394"
        />

        <Text
          style={
            styles.loadingText
          }
        >
          Loading profile...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        {/* TOP HEADER */}

        <View style={styles.header}>
          <View style={styles.avatar}>
            <Ionicons
              name="person"
              size={74}
              color="#9ca3af"
            />
          </View>

          <Text style={styles.name}>
            {name || 'Loading...'}
          </Text>

          <Text style={styles.email}>
            {user?.email}
          </Text>

          <Text style={styles.phone}>
            {phone}
          </Text>

          <TouchableOpacity style={styles.editBtn} onPress={() => setEditing(true)}>
            <Ionicons name="create-outline" size={18} color="#111827" />
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>

          {/* STATS */}
          <View style={styles.statsWrap}>
            <View style={styles.stat}>
              <Text style={styles.statNum}>{orders.length}</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>

            <View style={styles.stat}>
              <Text style={styles.statNum}>₹{savedAmount}</Text>
              <Text style={styles.statLabel}>Saved</Text>
            </View>
          </View>
        </View>

        {/* MENU */}

        <View style={styles.menu}>
          {/* ORDERS */}

          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() =>
              navigation.navigate(
                'OrderTracking'
              )
            }
          >
            <Ionicons
              name="cube-outline"
              size={24}
              color={colors.text}
            />

            <Text style={[styles.cardText, { color: colors.text }]}>
              My Orders
            </Text>
          </TouchableOpacity>

          {/* NOTIFICATIONS */}

          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() =>
              navigation.navigate(
                'Notifications'
              )
            }
          >
            <Ionicons
              name="notifications-outline"
              size={24}
              color={colors.text}
            />

            <Text style={[styles.cardText, { color: colors.text }]}>
              Notifications
            </Text>
          </TouchableOpacity>

          {/* SAVED ADDRESSES */}

          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setShowAddresses(true)}
          >
            <Ionicons
              name="location-outline"
              size={24}
              color={colors.text}
            />

            <Text style={[styles.cardText, { color: colors.text }]}>
              Saved Addresses
            </Text>
          </TouchableOpacity>

          {/* CUSTOMER CARE */}

          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() =>
              Alert.alert(
                'Customer Care',
                '📞 +91 98765 43210\n📧 support@medswift.com'
              )
            }
          >
            <Ionicons
              name="call-outline"
              size={24}
              color={colors.text}
            />

            <Text style={[styles.cardText, { color: colors.text }]}>
              Customer Care
            </Text>
          </TouchableOpacity>

          {/* FEEDBACK */}

          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() =>
              setFeedbackModal(true)
            }
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={24}
              color={colors.text}
            />

            <Text style={[styles.cardText, { color: colors.text }]}>
              Feedback
            </Text>
          </TouchableOpacity>

          {/* APP THEME */}

          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, justifyContent: 'space-between' }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons
                name={isDarkMode ? "moon-outline" : "sunny-outline"}
                size={24}
                color={colors.text}
              />
              <Text style={[styles.cardText, { color: colors.text }]}>
                {isDarkMode ? 'Dark Mode' : 'Light Mode'}
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: '#d1d5db', true: '#1E2394' }}
              thumbColor={'#fff'}
            />
          </View>

          {/* ABOUT */}

          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() =>
              setAboutModal(true)
            }
          >
            <Ionicons
              name="information-circle-outline"
              size={24}
              color={colors.text}
            />

            <Text style={[styles.cardText, { color: colors.text }]}>
              About
            </Text>
          </TouchableOpacity>

          {/* LOGOUT */}

          <TouchableOpacity
            style={styles.logout}
            onPress={
              handleLogout
            }
          >
            <Ionicons
              name="log-out-outline"
              size={22}
              color="#CB4154"
            />

            <Text
              style={
                styles.logoutText
              }
            >
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* PROFILE MODAL */}

      <Modal
        visible={editing}
        animationType="slide"
        transparent
      >
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            <Text
              style={
                styles.modalTitle
              }
            >
              Edit Profile
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Full Name"
              value={editName}
              onChangeText={
                setEditName
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={editPhone}
              onChangeText={
                setEditPhone
              }
            />

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={
                saveProfile
              }
            >
              <Text
                style={
                  styles.saveText
                }
              >
                Save Changes
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                setEditing(false)
              }
            >
              <Text
                style={
                  styles.cancel
                }
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* SAVED ADDRESSES MODAL */}

      <Modal
        visible={showAddresses}
        animationType="slide"
        transparent
      >
        <View style={styles.modalBg}>
          <View style={[styles.modal, { maxHeight: '80%' }]}>
            <Text style={styles.modalTitle}>
              Saved Addresses
            </Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              {addresses.length > 0 ? (
                addresses.map((item) => (
                  <View
                    key={item.id}
                    style={styles.addressItem}
                  >
                    <View style={styles.addressContent}>
                      <Ionicons
                        name="ellipse"
                        size={8}
                        color="#1E2394"
                      />
                      <Text style={styles.addressText}>
                        {item.address}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.editAddressBtn}
                      onPress={() => {
                        setEditedAddress(item.address);
                        setEditingAddressId(item.id);
                        setShowAddresses(false);
                        setTimeout(() => setAddressModal(true), 300);
                      }}
                    >
                      <Ionicons
                        name="create-outline"
                        size={18}
                        color="#1E2394"
                      />
                    </TouchableOpacity>
                  </View>
                ))
              ) : (
                <Text style={styles.noAddress}>
                  No saved addresses
                </Text>
              )}
            </ScrollView>

            <TouchableOpacity
              onPress={() => setShowAddresses(false)}
            >
              <Text style={styles.cancel}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ADDRESS MODAL */}

      <Modal
        visible={addressModal}
        animationType="slide"
        transparent
      >
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            <Text
              style={
                styles.modalTitle
              }
            >
              Edit Address
            </Text>

            <TextInput
              style={styles.input}
              multiline
              value={editedAddress}
              onChangeText={
                setEditedAddress
              }
              placeholder="Enter address"
            />

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={
                updateAddress
              }
            >
              <Text
                style={
                  styles.saveText
                }
              >
                Save Address
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                setAddressModal(false)
              }
            >
              <Text
                style={
                  styles.cancel
                }
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* FEEDBACK MODAL */}

      <Modal
        visible={feedbackModal}
        animationType="slide"
        transparent
      >
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            <Text
              style={
                styles.modalTitle
              }
            >
              Share Feedback
            </Text>

            <TextInput
              style={
                styles.feedbackInput
              }
              multiline
              placeholder="Tell us about your experience..."
              placeholderTextColor="#9ca3af"
              value={feedbackText}
              onChangeText={
                setFeedbackText
              }
            />

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={
                submitFeedback
              }
            >
              <Text
                style={
                  styles.saveText
                }
              >
                Submit Feedback
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                setFeedbackModal(
                  false
                )
              }
            >
              <Text
                style={
                  styles.cancel
                }
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ABOUT MODAL */}

      <Modal
        visible={aboutModal}
        animationType="slide"
        transparent
      >
        <View style={styles.modalBg}>
          <View
            style={
              styles.aboutModal
            }
          >
            <Text
              style={
                styles.modalTitle
              }
            >
              About MedSwift
            </Text>

            <Text
              style={
                styles.aboutText
              }
            >
              MedSwift is a smart
              medicine delivery
              platform built to make
              healthcare faster,
              easier and more
              reliable.
            </Text>

            <Text
              style={
                styles.aboutText
              }
            >
              Launched in 2026
            </Text>

            <View
              style={
                styles.teamCard
              }
            >
              <Text
                style={
                  styles.teamTitle
                }
              >
                Leadership Team
              </Text>

              <Text
                style={
                  styles.teamText
                }
              >
                CEO - Mohammed
                Nizam
              </Text>

              <Text
                style={
                  styles.teamText
                }
              >
                COO - Mohammed
                Nadeem T K
              </Text>

              <Text
                style={
                  styles.teamText
                }
              >
                CMO - Mohammed
                Hamdan
              </Text>
            </View>

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={() =>
                setAboutModal(
                  false
                )
              }
            >
              <Text
                style={
                  styles.saveText
                }
              >
                Close
              </Text>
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

  loaderWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 10,
    color: '#6b7280',
  },

  header: {
    backgroundColor: '#D0F0C0',
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
  },

  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#F0FFF0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  name: {
    color: '#111827',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 20,
    textAlign: 'center',
  },

  email: {
    color: '#374151',
    marginTop: 10,
  },

  phone: {
    color: '#374151',
    marginTop: 6,
  },

  editBtn: {
    marginTop: 20,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  editText: {
    color: '#111827',
    marginLeft: 8,
    fontWeight: '700',
  },

  statsWrap: {
    flexDirection: 'row',
    marginTop: 36,
    justifyContent: 'center',
  },

  stat: {
    alignItems: 'center',
    marginHorizontal: 30,
  },

  statNum: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '800',
  },

  statLabel: {
    color: '#4b5563',
    marginTop: 8,
  },

  menu: {
    padding: 20,
  },

  card: {
    backgroundColor: '#D0F0C0',
    borderRadius: 20,
    padding: 22,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  cardText: {
    marginLeft: 18,
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },

  addressBox: {
    backgroundColor: '#D0F0C0',
    borderRadius: 20,
    padding: 22,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  addressHeader: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
  },

  addressTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  addressList: {
    marginTop: 18,
  },

  addressItem: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },

  addressContent: {
    flexDirection: 'row',
    flex: 1,
  },

  addressText: {
    marginLeft: 10,
    flex: 1,
    color: '#374151',
    lineHeight: 22,
  },

  noAddress: {
    color: '#6b7280',
    marginTop: 8,
  },

  editAddressBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logout: {
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#fee2e2',
    borderRadius: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 4,
  },

  logoutText: {
    color: '#CB4154',
    fontSize: 17,
    fontWeight: '700',
    marginLeft: 10,
  },

  modalBg: {
    flex: 1,
    backgroundColor:
      'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 24,
  },

  modal: {
    backgroundColor: '#D0F0C0',
    borderRadius: 26,
    padding: 24,
    borderWidth: 2,
    borderColor: '#ffffff',
  },

  aboutModal: {
    backgroundColor: '#D0F0C0',
    borderRadius: 30,
    padding: 28,
    borderWidth: 2,
    borderColor: '#ffffff',
  },

  modalTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 24,
    color: '#111827',
  },

  aboutText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 28,
    marginBottom: 18,
  },

  teamCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
    marginTop: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  teamTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 14,
  },

  teamText: {
    fontSize: 16,
    color: '#111827',
    marginBottom: 10,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    minHeight: 58,
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  feedbackInput: {
    minHeight: 140,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 18,
    padding: 18,
    textAlignVertical: 'top',
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#ffffff',
  },

  saveBtn: {
    backgroundColor: '#111827',
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  saveText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },

  cancel: {
    textAlign: 'center',
    marginTop: 18,
    color: '#6b7280',
    fontSize: 16,
  },
});
