import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  //  Add to Cart
  const addToCart = item => {
    setCartItems(prev => {
      const exists = prev.find(cartItem => cartItem.id === item.id);
      if (exists) return prev;
      return [...prev, item];
    });
  };

  //  Remove from Cart
  const removeFromCart = id => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  function updateQuantity(id, quantity) {
    setCartItems(prevItme => prevItme.map(itme => (itme.id === id ? { ...itme, quantity } : itme)));
  }
  //  Clear all items
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
