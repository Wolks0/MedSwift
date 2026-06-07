// src/context/OrderContext.js

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

const OrderContext =
  createContext();

export const useOrders = () =>
  useContext(OrderContext);

export const OrderProvider = ({
  children,
}) => {
  const [orders, setOrders] =
    useState([]);

  const [
    notifications,
    setNotifications,
  ] = useState([]);

  // ADD NOTIFICATION

  const addNotification =
    (
      title,
      message
    ) => {
      const newNotification = {
        id:
          Date.now().toString(),

        title,

        message,

        time:
          new Date().toLocaleString(),

        read: false,
      };

      setNotifications(
        (prev) => [
          newNotification,
          ...prev,
        ]
      );
    };

  // ADD ORDER

  const startDeliverySimulation = (orderId) => {
    setTimeout(() => {
      updateOrderStatus(orderId, 'Out for Delivery');
      addNotification(
        'Out for Delivery',
        `Order #${orderId.slice(-5)} is out for delivery`
      );
    }, 10000);

    setTimeout(() => {
      updateOrderStatus(orderId, 'Delivered');
      addNotification(
        'Delivered',
        `Order #${orderId.slice(-5)} has been delivered`
      );
    }, 20000);
  };

  const approveOrder = (orderId) => {
    updateOrderStatus(orderId, 'Order Confirmed');
    addNotification('Order Approved', `Prescription for order #${orderId.slice(-5)} approved.`);
    startDeliverySimulation(orderId);
  };

  const rejectOrder = (orderId) => {
    updateOrderStatus(orderId, 'Rejected');
    addNotification('Order Rejected', `Prescription for order #${orderId.slice(-5)} was rejected.`);
  };

  // ADD ORDER

  const addOrder = async (orderData) => {
    const newOrder = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: orderData.status || 'Order Confirmed',
      ...orderData,
    };

    setOrders((prev) => [newOrder, ...prev]);

    // ORDER PLACED NOTIFICATION
    let msg = `Your order #${newOrder.id.slice(-5)} has been placed successfully`;
    if (newOrder.status === 'Pending Validation') {
      msg = `Your order #${newOrder.id.slice(-5)} is pending prescription validation`;
    }

    addNotification('Order Placed', msg);

    // AUTO STATUS UPDATE
    if (newOrder.status !== 'Pending Validation') {
      startDeliverySimulation(newOrder.id);
    }
  };

  // UPDATE STATUS

  const updateOrderStatus =
    (
      orderId,
      status
    ) => {
      setOrders((prev) =>
        prev.map((order) => {
          if (
            order.id ===
            orderId
          ) {
            return {
              ...order,
              status,
            };
          }

          return order;
        })
      );
    };

  // MARK READ

  const markAsRead =
    (id) => {
      setNotifications(
        (prev) =>
          prev.map((item) => {
            if (
              item.id === id
            ) {
              return {
                ...item,
                read: true,
              };
            }

            return item;
          })
      );
    };

  return (
    <OrderContext.Provider
      value={{
        orders,

        notifications,

        addOrder,

        updateOrderStatus,

        markAsRead,

        addNotification,

        approveOrder,

        rejectOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
