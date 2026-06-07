// src/screens/AdminDashboard.js

import React, {
  useState,
  useEffect,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import {
  collection,
  getDocs,
} from 'firebase/firestore';

import {
  db,
} from '../firebase/config';

import {
  useOrders,
} from '../context/OrderContext';

import {
  medicines,
  addMedicine,
  updateMedicineStock,
} from '../data/sampleData';

export default function AdminDashboard({
  navigation,
}) {
  const {
    orders = [],
    addNotification,
    approveOrder,
    rejectOrder,
    updateOrderStatus,
  } = useOrders() || {};

  // REALTIME REFRESH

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

  // FIREBASE CUSTOMERS

  const [customers, setCustomers] =
    useState([]);

  const [
    loadingCustomers,
    setLoadingCustomers,
  ] = useState(true);

  useEffect(() => {
    fetchCustomers();
  }, [refresh]);

  const fetchCustomers =
    async () => {
      try {
        const querySnapshot =
          await getDocs(
            collection(
              db,
              'users'
            )
          );

        const users = [];

        querySnapshot.forEach(
          (doc) => {
            const data =
              doc.data();

            users.push({
              id: doc.id,

              name:
                data?.name ||
                'Customer',

              email:
                data?.email ||
                'No Email',

              phone:
                data?.phone ||
                'No Phone',

              address:
                data?.address ||
                'No Address',
            });
          }
        );

        setCustomers(users);

        setLoadingCustomers(
          false
        );
      } catch (error) {
        console.log(error);

        setLoadingCustomers(
          false
        );
      }
    };

  // MODALS

  const [
    showModal,
    setShowModal,
  ] = useState(false);

  const [
    customerModal,
    setCustomerModal,
  ] = useState(false);

  const [
    stockModal,
    setStockModal,
  ] = useState(false);

  const [
    offerModal,
    setOfferModal,
  ] = useState(false);

  const [
    offerPercentage,
    setOfferPercentage,
  ] = useState('20');

  const [
    offerDetails,
    setOfferDetails,
  ] = useState('Get 20% off on all medicines. Order now!');

  const [pendingModal, setPendingModal] = useState(false);
  const [viewingPrescription, setViewingPrescription] = useState(null);
  const [manageOrdersModal, setManageOrdersModal] = useState(false);

  // FORM STATES

  const [name, setName] =
    useState('');

  const [
    company,
    setCompany,
  ] = useState('');

  const [price, setPrice] =
    useState('');

  const [
    originalPrice,
    setOriginalPrice,
  ] = useState('');

  const [
    category,
    setCategory,
  ] = useState('');

  const [
    description,
    setDescription,
  ] = useState('');

  const [
    stockQuantity,
    setStockQuantity,
  ] = useState('100');

  // SAFE VALUES

  const safeOrders =
    Array.isArray(orders)
      ? orders
      : [];

  const safeMedicines =
    Array.isArray(
      medicines
    )
      ? medicines
      : [];

  // STATS

  const totalOrders =
    safeOrders.length;

  const pendingOrders =
    safeOrders.filter(
      (item) =>
        item?.status !==
        'Delivered'
    ).length;

  const pendingValidationCount =
    safeOrders.filter(
      (item) =>
        item?.status === 'Pending Validation'
    ).length;

  const medicineCount =
    safeMedicines.length;

  const revenue =
    safeOrders.reduce(
      (
        total,
        order
      ) =>
        total +
        (order?.total || 0),
      0
    );

  // ADD MEDICINE

  const handleAddMedicine =
    () => {
      if (
        !name ||
        !company ||
        !price
      ) {
        Alert.alert(
          'Missing Fields',
          'Please fill required fields'
        );

        return;
      }

      const sellingPrice =
        Number(price);

      const mrp =
        Number(
          originalPrice
        ) ||
        sellingPrice;

      const discount =
        Math.round(
          ((mrp -
            sellingPrice) /
            mrp) *
          100
        );

      addMedicine({
        name,
        brand: company,
        company,

        price:
          sellingPrice,

        originalPrice:
          mrp,

        discount:
          discount > 0
            ? `${discount}% OFF`
            : 'NEW',

        category,

        description,

        available: Number(stockQuantity) > 0,

        stock: Number(stockQuantity) || 0,

        pharmacyId:
          'pha001',

        imageUrl:
          'https://cdn-icons-png.flaticon.com/512/4320/4320337.png',
      });

      Alert.alert(
        'Success',
        'Medicine added successfully'
      );

      setName('');
      setCompany('');
      setPrice('');
      setOriginalPrice('');
      setCategory('');
      setDescription('');
      setStockQuantity('100');

      setShowModal(false);
    };

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() =>
            navigation.replace(
              'Login'
            )
          }
        >
          <Ionicons
            name="arrow-back"
            size={28}
            color="#111827"
          />
        </TouchableOpacity>

        <Text style={styles.title}>
          Admin Panel
        </Text>

        <View
          style={{ width: 28 }}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >
        {/* STATS */}

        <View
          style={
            styles.statsGrid
          }
        >
          <View
            style={styles.statCard}
          >
            <Text
              style={
                styles.statValue
              }
            >
              {totalOrders}
            </Text>

            <Text
              style={
                styles.statLabel
              }
            >
              Orders
            </Text>
          </View>

          <View
            style={styles.statCard}
          >
            <Text
              style={
                styles.statValue
              }
            >
              {pendingOrders}
            </Text>

            <Text
              style={
                styles.statLabel
              }
            >
              Pending
            </Text>
          </View>

          <View
            style={styles.statCard}
          >
            <Text
              style={
                styles.statValue
              }
            >
              {medicineCount}
            </Text>

            <Text
              style={
                styles.statLabel
              }
            >
              Medicines
            </Text>
          </View>

          <View
            style={styles.statCard}
          >
            <Text
              style={
                styles.statValue
              }
            >
              ₹
              {(
                revenue / 1000
              ).toFixed(1)}
              K
            </Text>

            <Text
              style={
                styles.statLabel
              }
            >
              Revenue
            </Text>
          </View>
        </View>

        {/* MANAGEMENT */}

        <View style={styles.section}>
          <Text
            style={
              styles.sectionTitle
            }
          >
            Management
          </Text>

          {/* ADD MEDICINE */}

          <TouchableOpacity
            style={styles.manageCard}
            onPress={() =>
              setShowModal(true)
            }
          >
            <Ionicons
              name="add-circle-outline"
              size={26}
              color="#1E2394"
            />

            <Text
              style={
                styles.manageText
              }
            >
              Add New Medicine
            </Text>
          </TouchableOpacity>

          {/* STORAGE */}

          <TouchableOpacity
            style={styles.manageCard}
            onPress={() =>
              setStockModal(true)
            }
          >
            <Ionicons
              name="archive-outline"
              size={26}
              color="#1E2394"
            />

            <Text
              style={
                styles.manageText
              }
            >
              Medicine Storage
            </Text>
          </TouchableOpacity>

          {/* MANAGE CUSTOMERS */}

          <TouchableOpacity
            style={styles.manageCard}
            onPress={() =>
              setCustomerModal(
                true
              )
            }
          >
            <Ionicons
              name="people-outline"
              size={26}
              color="#1E2394"
            />

            <Text
              style={
                styles.manageText
              }
            >
              Manage Customers
            </Text>
          </TouchableOpacity>

          {/* PENDING VALIDATIONS */}
          <TouchableOpacity
            style={styles.manageCard}
            onPress={() => setPendingModal(true)}
          >
            <Ionicons
              name="document-text-outline"
              size={26}
              color="#1E2394"
            />
            <Text style={styles.manageText}>
              Pending Validation
            </Text>
            {pendingValidationCount > 0 && (
              <View style={{ backgroundColor: '#ef4444', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2, marginLeft: 'auto' }}>
                <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>{pendingValidationCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* MANAGE ALL ORDERS */}
          <TouchableOpacity
            style={styles.manageCard}
            onPress={() => setManageOrdersModal(true)}
          >
            <Ionicons
              name="list-circle-outline"
              size={26}
              color="#1E2394"
            />
            <Text style={styles.manageText}>
              Manage All Orders
            </Text>
          </TouchableOpacity>

          {/* SEND OFFERS */}

          <TouchableOpacity
            style={styles.manageCard}
            onPress={() => setOfferModal(true)}
          >
            <Ionicons
              name="notifications-outline"
              size={26}
              color="#1E2394"
            />

            <Text
              style={
                styles.manageText
              }
            >
              Send Offer Notifications
            </Text>
          </TouchableOpacity>
        </View>

        {/* CUSTOMER FEEDBACK */}

        <View style={styles.section}>
          <Text
            style={
              styles.sectionTitle
            }
          >
            Customer Feedback
          </Text>

          {(global.feedbacks || [])
            .length > 0 ? (
            global.feedbacks.map(
              (feedback) => (
                <View
                  key={feedback.id}
                  style={
                    styles.feedbackCard
                  }
                >
                  <View
                    style={
                      styles.feedbackTop
                    }
                  >
                    <View
                      style={
                        styles.feedbackUser
                      }
                    >
                      <Ionicons
                        name="person-circle"
                        size={42}
                        color="#1E2394"
                      />

                      <View
                        style={{
                          marginLeft: 12,
                        }}
                      >
                        <Text
                          style={
                            styles.feedbackName
                          }
                        >
                          {feedback.user}
                        </Text>

                        <Text
                          style={
                            styles.feedbackDate
                          }
                        >
                          {feedback.time}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <Text
                    style={
                      styles.feedbackMessage
                    }
                  >
                    {feedback.message}
                  </Text>
                </View>
              )
            )
          ) : (
            <View
              style={
                styles.emptyWrap
              }
            >
              <Ionicons
                name="chatbubble-outline"
                size={70}
                color="#d1d5db"
              />

              <Text
                style={
                  styles.emptyText
                }
              >
                No Feedback Yet
              </Text>
            </View>
          )}
        </View>

        <View
          style={{ height: 60 }}
        />
      </ScrollView>

      {/* ADD MEDICINE MODAL */}

      <Modal
        visible={showModal}
        animationType="slide"
      >
        <SafeAreaView
          style={styles.modalSafe}
        >
          <ScrollView
            contentContainerStyle={{
              padding: 24,
            }}
          >
            <Text
              style={
                styles.modalTitle
              }
            >
              Add Medicine
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Medicine Name"
              placeholderTextColor="#9ca3af"
              value={name}
              onChangeText={
                setName
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Company"
              placeholderTextColor="#9ca3af"
              value={company}
              onChangeText={
                setCompany
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Selling Price"
              placeholderTextColor="#9ca3af"
              keyboardType="numeric"
              value={price}
              onChangeText={
                setPrice
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Original Price"
              placeholderTextColor="#9ca3af"
              keyboardType="numeric"
              value={originalPrice}
              onChangeText={
                setOriginalPrice
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Category"
              placeholderTextColor="#9ca3af"
              value={category}
              onChangeText={
                setCategory
              }
            />

            <TextInput
              style={styles.input}
              placeholder="Stock Quantity"
              placeholderTextColor="#9ca3af"
              keyboardType="numeric"
              value={stockQuantity}
              onChangeText={
                setStockQuantity
              }
            />

            <TextInput
              style={[
                styles.input,
                {
                  height: 130,
                  paddingTop: 20,
                  textAlignVertical:
                    'top',
                },
              ]}
              multiline
              placeholder="Description"
              placeholderTextColor="#9ca3af"
              value={description}
              onChangeText={
                setDescription
              }
            />

            <TouchableOpacity
              style={styles.addBtn}
              onPress={
                handleAddMedicine
              }
            >
              <Text
                style={
                  styles.addBtnText
                }
              >
                Add Medicine
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.cancelBtn
              }
              onPress={() =>
                setShowModal(false)
              }
            >
              <Text
                style={
                  styles.cancelText
                }
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* STORAGE MODAL */}

      <Modal
        visible={stockModal}
        animationType="slide"
      >
        <SafeAreaView
          style={styles.modalSafe}
        >
          <View
            style={
              styles.customerHeader
            }
          >
            <TouchableOpacity
              onPress={() =>
                setStockModal(false)
              }
            >
              <Ionicons
                name="arrow-back"
                size={28}
                color="#111827"
              />
            </TouchableOpacity>

            <Text
              style={
                styles.customerTitle
              }
            >
              Medicine Storage
            </Text>

            <View
              style={{ width: 28 }}
            />
          </View>

          <ScrollView
            contentContainerStyle={{
              padding: 20,
            }}
          >
            {medicines.map(
              (item) => (
                <View
                  key={item.id}
                  style={
                    styles.stockCard
                  }
                >
                  <View
                    style={{
                      flex: 1,
                    }}
                  >
                    <Text
                      style={
                        styles.stockName
                      }
                    >
                      {item.name}
                    </Text>

                    <Text
                      style={
                        styles.stockInfo
                      }
                    >
                      Stock:
                      {' '}
                      {item.stock}
                    </Text>

                    <Text
                      style={[
                        styles.stockStatus,

                        {
                          color:
                            item.available
                              ? '#16a34a'
                              : '#dc2626',
                        },
                      ]}
                    >
                      {item.available
                        ? 'In Stock'
                        : 'Out Of Stock'}
                    </Text>
                  </View>

                  <View
                    style={
                      styles.stockActions
                    }
                  >
                    <TouchableOpacity
                      style={
                        styles.plusBtn
                      }
                      onPress={() =>
                        updateMedicineStock(
                          item.id,
                          item.stock +
                          1
                        )
                      }
                    >
                      <Ionicons
                        name="add"
                        size={20}
                        color="#fff"
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={
                        styles.minusBtn
                      }
                      onPress={() =>
                        updateMedicineStock(
                          item.id,
                          Math.max(
                            0,
                            item.stock -
                            1
                          )
                        )
                      }
                    >
                      <Ionicons
                        name="remove"
                        size={20}
                        color="#fff"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              )
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* CUSTOMER MODAL */}

      <Modal
        visible={customerModal}
        animationType="slide"
      >
        <SafeAreaView
          style={styles.modalSafe}
        >
          <View
            style={
              styles.customerHeader
            }
          >
            <TouchableOpacity
              onPress={() =>
                setCustomerModal(
                  false
                )
              }
            >
              <Ionicons
                name="arrow-back"
                size={28}
                color="#111827"
              />
            </TouchableOpacity>

            <Text
              style={
                styles.customerTitle
              }
            >
              Customers
            </Text>

            <View
              style={{ width: 28 }}
            />
          </View>

          {loadingCustomers ? (
            <View
              style={
                styles.loaderWrap
              }
            >
              <ActivityIndicator
                size="large"
                color="#1E2394"
              />
            </View>
          ) : (
            <ScrollView
              contentContainerStyle={{
                padding: 20,
              }}
            >
              {customers.length >
                0 ? (
                customers.map(
                  (
                    customer
                  ) => (
                    <View
                      key={
                        customer.id
                      }
                      style={
                        styles.customerCard
                      }
                    >
                      <View
                        style={
                          styles.customerTop
                        }
                      >
                        <Ionicons
                          name="person-circle"
                          size={54}
                          color="#1E2394"
                        />

                        <View
                          style={{
                            marginLeft: 14,
                            flex: 1,
                          }}
                        >
                          <Text
                            style={
                              styles.customerName
                            }
                          >
                            {
                              customer.name
                            }
                          </Text>

                          <Text
                            style={
                              styles.customerInfo
                            }
                          >
                            {
                              customer.email
                            }
                          </Text>

                          <Text
                            style={
                              styles.customerInfo
                            }
                          >
                            {
                              customer.phone
                            }
                          </Text>

                          <Text
                            style={
                              styles.customerInfo
                            }
                          >
                            {
                              customer.address
                            }
                          </Text>
                        </View>
                      </View>
                    </View>
                  )
                )
              ) : (
                <View
                  style={
                    styles.emptyWrap
                  }
                >
                  <Ionicons
                    name="people-outline"
                    size={70}
                    color="#d1d5db"
                  />

                  <Text
                    style={
                      styles.emptyText
                    }
                  >
                    No Customers Yet
                  </Text>
                </View>
              )}
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>
      {/* OFFER MODAL */}

      <Modal
        visible={offerModal}
        animationType="slide"
      >
        <SafeAreaView
          style={styles.modalSafe}
        >
          <ScrollView
            contentContainerStyle={{
              padding: 24,
            }}
          >
            <Text
              style={
                styles.modalTitle
              }
            >
              Send Offer
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Offer Percentage (e.g. 20)"
              placeholderTextColor="#9ca3af"
              keyboardType="numeric"
              value={offerPercentage}
              onChangeText={setOfferPercentage}
            />

            <TextInput
              style={[
                styles.input,
                {
                  height: 130,
                  paddingTop: 20,
                  textAlignVertical:
                    'top',
                },
              ]}
              multiline
              placeholder="Offer Details"
              placeholderTextColor="#9ca3af"
              value={offerDetails}
              onChangeText={setOfferDetails}
            />

            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => {
                if (addNotification) {
                  addNotification(
                    `Special Offer! ${offerPercentage}% OFF 🎉`,
                    offerDetails
                  );
                }
                Alert.alert(
                  'Offer Notifications',
                  'Offer notification sent to all users'
                );
                setOfferModal(false);
              }}
            >
              <Text
                style={
                  styles.addBtnText
                }
              >
                Send Offer
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={
                styles.cancelBtn
              }
              onPress={() =>
                setOfferModal(false)
              }
            >
              <Text
                style={
                  styles.cancelText
                }
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* PENDING VALIDATION MODAL */}
      <Modal visible={pendingModal} animationType="slide">
        <SafeAreaView style={styles.modalSafe}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setPendingModal(false)}>
              <Ionicons name="arrow-back" size={28} color="#111827" />
            </TouchableOpacity>
            <Text style={[styles.title, { fontSize: 24 }]}>Pending Validation</Text>
            <View style={{ width: 28 }} />
          </View>
          <ScrollView contentContainerStyle={{ padding: 20 }}>
            {safeOrders.filter(o => o.status === 'Pending Validation').map((order) => (
              <View key={order.id} style={styles.feedbackCard}>
                <Text style={styles.feedbackName}>Order #{order.id.slice(0, 8)}</Text>
                <Text style={{ color: '#6b7280', marginBottom: 10 }}>Placed at: {new Date(order.createdAt).toLocaleTimeString()}</Text>

                {/* ORDER DETAILS */}
                <View style={{ backgroundColor: '#f9fafb', borderRadius: 12, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#e5e7eb' }}>
                  <Text style={{ fontWeight: '800', color: '#111827', marginBottom: 8, fontSize: 15 }}>Order Details</Text>
                  {Array.isArray(order.items) && order.items.map((item, idx) => (
                    <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                      <Text style={{ color: '#4b5563', fontSize: 14 }}>{item.name} (x{item.qty})</Text>
                      <Text style={{ color: '#4b5563', fontSize: 14, fontWeight: '700' }}>₹{(item.price || 0) * (item.qty || 1)}</Text>
                    </View>
                  ))}
                  <View style={{ height: 1, backgroundColor: '#d1d5db', marginVertical: 10 }} />
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ fontWeight: '800', color: '#111827', fontSize: 16 }}>Total Amount</Text>
                    <Text style={{ fontWeight: '900', color: '#1E2394', fontSize: 16 }}>₹{order.total}</Text>
                  </View>
                  <Text style={{ color: '#6b7280', fontSize: 13, lineHeight: 18 }}><Text style={{ fontWeight: '700', color: '#374151' }}>Delivery to:</Text> {order.address}</Text>
                </View>

                {/* INLINE PRESCRIPTION VIEW */}
                {order.prescriptionImage ? (
                  <TouchableOpacity onPress={() => setViewingPrescription(order.prescriptionImage)}>
                    <Image
                      source={{ uri: order.prescriptionImage }}
                      style={{ width: '100%', height: 200, borderRadius: 12, resizeMode: 'cover', marginBottom: 12, borderWidth: 1, borderColor: '#e5e7eb' }}
                    />
                    <Text style={{ position: 'absolute', bottom: 20, right: 10, backgroundColor: 'rgba(0,0,0,0.6)', color: '#fff', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, fontSize: 12, fontWeight: '700', overflow: 'hidden' }}>
                      Tap to enlarge
                    </Text>
                  </TouchableOpacity>
                ) : null}

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 }}>
                  <TouchableOpacity
                    style={[styles.saveBtn, { flex: 1, marginRight: 10, backgroundColor: '#16a34a', marginTop: 0, paddingVertical: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }]}
                    onPress={() => { approveOrder(order.id); setPendingModal(false); }}
                  >
                    <Ionicons name="checkmark-circle" size={24} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={[styles.saveText, { fontSize: 18 }]}>Approve</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.saveBtn, { flex: 1, backgroundColor: '#ef4444', marginTop: 0, paddingVertical: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }]}
                    onPress={() => { rejectOrder(order.id); setPendingModal(false); }}
                  >
                    <Ionicons name="close-circle" size={24} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={[styles.saveText, { fontSize: 18 }]}>Reject</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            {safeOrders.filter(o => o.status === 'Pending Validation').length === 0 && (
              <Text style={{ textAlign: 'center', marginTop: 50, color: '#9ca3af', fontSize: 16 }}>No pending validations</Text>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* PRESCRIPTION IMAGE VIEWER MODAL */}
      <Modal visible={!!viewingPrescription} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'center', alignItems: 'center' }}>
          <TouchableOpacity style={{ position: 'absolute', top: 50, right: 20, zIndex: 10 }} onPress={() => setViewingPrescription(null)}>
            <Ionicons name="close" size={30} color="#fff" />
          </TouchableOpacity>
          {viewingPrescription && (
            <Image source={{ uri: viewingPrescription }} style={{ width: '90%', height: '80%', resizeMode: 'contain' }} />
          )}
        </View>
      </Modal>

      {/* MANAGE ORDERS MODAL */}
      <Modal visible={manageOrdersModal} animationType="slide">
        <SafeAreaView style={styles.modalSafe}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => setManageOrdersModal(false)}>
              <Ionicons name="arrow-back" size={28} color="#111827" />
            </TouchableOpacity>
            <Text style={[styles.title, { fontSize: 24 }]}>Manage Orders</Text>
            <View style={{ width: 28 }} />
          </View>
          <ScrollView contentContainerStyle={{ padding: 20 }}>
            {safeOrders.map((order) => (
              <View key={order.id} style={styles.feedbackCard}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={styles.feedbackName}>Order #{order.id.slice(0, 8)}</Text>
                  <View style={{ backgroundColor: '#e0e7ff', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }}>
                    <Text style={{ color: '#4f46e5', fontSize: 12, fontWeight: '700' }}>{order.status}</Text>
                  </View>
                </View>

                <Text style={{ color: '#6b7280', marginBottom: 10, marginTop: 4 }}>Placed at: {new Date(order.createdAt).toLocaleString()}</Text>

                {/* ORDER DETAILS */}
                <View style={{ backgroundColor: '#f9fafb', borderRadius: 12, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#e5e7eb' }}>
                  <Text style={{ fontWeight: '800', color: '#111827', marginBottom: 8, fontSize: 15 }}>Order Details</Text>
                  {Array.isArray(order.items) && order.items.map((item, idx) => (
                    <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                      <Text style={{ color: '#4b5563', fontSize: 14 }}>{item.name} (x{item.qty})</Text>
                      <Text style={{ color: '#4b5563', fontSize: 14, fontWeight: '700' }}>₹{(item.price || 0) * (item.qty || 1)}</Text>
                    </View>
                  ))}
                  <View style={{ height: 1, backgroundColor: '#d1d5db', marginVertical: 10 }} />
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                    <Text style={{ fontWeight: '800', color: '#111827', fontSize: 16 }}>Total Amount</Text>
                    <Text style={{ fontWeight: '900', color: '#1E2394', fontSize: 16 }}>₹{order.total}</Text>
                  </View>
                </View>

                {/* ACTION BUTTONS */}
                <View style={{ marginTop: 10 }}>
                  <Text style={{ fontWeight: '700', marginBottom: 8, color: '#374151' }}>Update Status:</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    <TouchableOpacity
                      style={{ backgroundColor: '#f3f4f6', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: '#d1d5db', marginRight: 8, marginBottom: 8 }}
                      onPress={() => updateOrderStatus(order.id, 'Processing')}
                    >
                      <Text style={{ color: '#4b5563', fontWeight: '600' }}>Processing</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={{ backgroundColor: '#fef08a', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: '#fde047', marginRight: 8, marginBottom: 8 }}
                      onPress={() => updateOrderStatus(order.id, 'Out for Delivery')}
                    >
                      <Text style={{ color: '#854d0e', fontWeight: '600' }}>Out for Delivery</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={{ backgroundColor: '#bbf7d0', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: '#86efac', marginRight: 8, marginBottom: 8 }}
                      onPress={() => updateOrderStatus(order.id, 'Delivered')}
                    >
                      <Text style={{ color: '#166534', fontWeight: '600' }}>Delivered</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={{ backgroundColor: '#fecaca', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: '#fca5a5', marginRight: 8, marginBottom: 8 }}
                      onPress={() => updateOrderStatus(order.id, 'Cancelled')}
                    >
                      <Text style={{ color: '#991b1b', fontWeight: '600' }}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </View>

              </View>
            ))}
            {safeOrders.length === 0 && (
              <Text style={{ textAlign: 'center', marginTop: 50, color: '#9ca3af', fontSize: 16 }}>No orders found</Text>
            )}
          </ScrollView>
        </SafeAreaView>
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

  header: {
    height: 80,
    backgroundColor: '#F0FFF0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#111827',
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent:
      'space-between',
    padding: 20,
  },

  statCard: {
    width: '48%',
    backgroundColor: '#D0F0C0',
    borderRadius: 24,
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

  statValue: {
    fontSize: 40,
    fontWeight: '900',
    color: '#111827',
  },

  statLabel: {
    color: '#6b7280',
    marginTop: 8,
    fontSize: 17,
  },

  section: {
    paddingHorizontal: 20,
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 34,
    fontWeight: '900',
    marginBottom: 20,
    color: '#111827',
  },

  manageCard: {
    backgroundColor: '#D0F0C0',
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  manageText: {
    marginLeft: 18,
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },

  feedbackCard: {
    backgroundColor: '#D0F0C0',
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  feedbackTop: {
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
  },

  feedbackUser: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  feedbackName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },

  feedbackDate: {
    color: '#6b7280',
    marginTop: 4,
  },

  feedbackMessage: {
    marginTop: 18,
    color: '#374151',
    lineHeight: 24,
    fontSize: 16,
  },

  modalSafe: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },

  modalTitle: {
    fontSize: 36,
    fontWeight: '900',
    marginBottom: 30,
    color: '#111827',
  },

  input: {
    height: 64,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#d1d5db',
    paddingHorizontal: 20,
    fontSize: 18,
    marginBottom: 18,
    backgroundColor: '#ffffff',
    color: '#111827',
    fontWeight: '600',
  },

  addBtn: {
    height: 70,
    borderRadius: 24,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  addBtnText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },

  cancelBtn: {
    height: 70,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  cancelText: {
    color: '#111827',
    fontSize: 20,
    fontWeight: '700',
  },

  customerHeader: {
    height: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      'space-between',
    paddingHorizontal: 20,
  },

  customerTitle: {
    fontSize: 30,
    fontWeight: '900',
    color: '#111827',
  },

  customerCard: {
    backgroundColor: '#D0F0C0',
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },

  customerTop: {
    flexDirection: 'row',
  },

  customerName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },

  customerInfo: {
    marginTop: 6,
    color: '#6b7280',
    lineHeight: 22,
  },

  emptyWrap: {
    alignItems: 'center',
    marginTop: 40,
  },

  emptyText: {
    marginTop: 12,
    color: '#9ca3af',
    fontSize: 18,
  },

  stockCard: {
    backgroundColor: '#D0F0C0',
    borderRadius: 24,
    padding: 20,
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

  stockName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },

  stockInfo: {
    marginTop: 8,
    color: '#6b7280',
  },

  stockStatus: {
    marginTop: 8,
    fontWeight: '700',
  },

  stockActions: {
    flexDirection: 'row',
  },

  plusBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#111827',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  minusBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor:
      '#dc2626',
    justifyContent:
      'center',
    alignItems: 'center',
    marginLeft: 10,
  },
});
