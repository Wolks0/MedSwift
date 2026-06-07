// src/context/CartContext.js

import React, {
  createContext,
  useContext,
  useState,
} from 'react';

const CartContext =
  createContext();

export const useCart = () =>
  useContext(CartContext);

export const CartProvider = ({
  children,
}) => {
  const [cart, setCart] =
    useState([]);

  // ADD TO CART

  const addToCart = (
    medicine
  ) => {
    if (!medicine?.id) return;

    setCart((prev) => {
      const existing =
        prev.find(
          (item) =>
            item.id ===
            medicine.id
        );

      // IF EXISTS -> UPDATE QTY

      if (existing) {
        return prev.map(
          (item) => {
            if (
              item.id ===
              medicine.id
            ) {
              return {
                ...item,

                qty:
                  (item.qty ||
                    1) +
                  (medicine.qty ||
                    1),
              };
            }

            return item;
          }
        );
      }

      // NEW ITEM

      return [
        ...prev,
        {
          ...medicine,
          qty:
            medicine.qty ||
            1,
        },
      ];
    });
  };

  // INCREASE QTY

  const increaseQty = (
    id
  ) => {
    setCart((prev) =>
      prev.map((item) => {
        if (
          item.id === id
        ) {
          return {
            ...item,
            qty:
              (item.qty ||
                1) + 1,
          };
        }

        return item;
      })
    );
  };

  // DECREASE QTY

  const decreaseQty = (
    id
  ) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.id === id
          ) {
            return {
              ...item,
              qty:
                item.qty > 1
                  ? item.qty - 1
                  : 1,
            };
          }

          return item;
        })
        .filter(
          (item) =>
            item.qty > 0
        )
    );
  };

  // REMOVE ITEM

  const removeFromCart =
    (id) => {
      setCart((prev) =>
        prev.filter(
          (item) =>
            item.id !== id
        )
      );
    };

  // CLEAR CART

  const clearCart = () => {
    setCart([]);
  };

  // CALCULATIONS

  const subtotal =
    cart.reduce(
      (
        total,
        item
      ) =>
        total +
        (item.price ||
          0) *
          (item.qty || 1),
      0
    );

  const deliveryFee =
    subtotal > 500
      ? 0
      : 40;

  const platformFee = 10;

  const total =
    subtotal +
    deliveryFee +
    platformFee;

  return (
    <CartContext.Provider
      value={{
        cart,

        addToCart,

        increaseQty,

        decreaseQty,

        removeFromCart,

        clearCart,

        subtotal,

        deliveryFee,

        platformFee,

        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};  
