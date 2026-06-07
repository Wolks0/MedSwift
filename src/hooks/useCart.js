// src/hooks/useCart.js
// Custom hook for cart state management

import { useState, useCallback } from 'react';

export function useCart() {
  const [cart, setCart] = useState({}); // { medicineId: { ...medicine, qty } }

  // Add item to cart
  const addItem = useCallback((medicine) => {
    setCart((prev) => ({
      ...prev,
      [medicine.id]: {
        ...medicine,
        qty: (prev[medicine.id]?.qty || 0) + 1,
      },
    }));
  }, []);

  // Remove one qty of item
  const removeItem = useCallback((medicineId) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[medicineId]) {
        updated[medicineId] = { ...updated[medicineId], qty: updated[medicineId].qty - 1 };
        if (updated[medicineId].qty <= 0) delete updated[medicineId];
      }
      return updated;
    });
  }, []);

  // Delete item completely
  const deleteItem = useCallback((medicineId) => {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[medicineId];
      return updated;
    });
  }, []);

  // Clear entire cart
  const clearCart = useCallback(() => setCart({}), []);

  // Computed values
  const cartItems = Object.values(cart);
  const itemCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee = subtotal > 200 ? 0 : 29;
  const platformFee = 2;
  const total = subtotal + deliveryFee + platformFee;

  return {
    cart,
    cartItems,
    itemCount,
    subtotal,
    deliveryFee,
    platformFee,
    total,
    addItem,
    removeItem,
    deleteItem,
    clearCart,
  };
}
