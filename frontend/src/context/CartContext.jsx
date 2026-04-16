// Cart Context
// Manages shopping cart state globally

import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const items = JSON.parse(savedCart);
      setCartItems(items);
      calculateTotal(items);
    }
  }, []);

  // Calculate total and item count
  const calculateTotal = (items) => {
    const sum = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const count = items.reduce((acc, item) => acc + item.quantity, 0);
    setTotal(sum);
    setItemCount(count);
  };

  // Add item to cart
  const addToCart = (food, quantity = 1) => {
    const existingItem = cartItems.find(item => item.id === food.id);

    let updatedItems;
    if (existingItem) {
      // Update quantity if item exists
      updatedItems = cartItems.map(item =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      // Add new item
      updatedItems = [...cartItems, { ...food, quantity }];
    }

    setCartItems(updatedItems);
    calculateTotal(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
  };

  // Remove item from cart
  const removeFromCart = (foodId) => {
    const updatedItems = cartItems.filter(item => item.id !== foodId);
    setCartItems(updatedItems);
    calculateTotal(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
  };

  // Update item quantity
  const updateQuantity = (foodId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(foodId);
      return;
    }

    const updatedItems = cartItems.map(item =>
      item.id === foodId ? { ...item, quantity } : item
    );

    setCartItems(updatedItems);
    calculateTotal(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
    setTotal(0);
    setItemCount(0);
    localStorage.removeItem('cart');
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        total,
        itemCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
