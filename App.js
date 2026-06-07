import React from 'react';

import AppNavigator from './src/navigation/AppNavigator';

import {
  CartProvider,
} from './src/context/CartContext';

import {
  OrderProvider,
} from './src/context/OrderContext';

import {
  AddressProvider,
} from './src/context/AddressContext';

import {
  ThemeProvider,
} from './src/context/ThemeContext';

export default function App() {
  return (
    <CartProvider>
      <OrderProvider>
        <AddressProvider>
          <ThemeProvider>
            <AppNavigator />
          </ThemeProvider>
        </AddressProvider>
      </OrderProvider>
    </CartProvider>
  );
}