import { createContext, useContext, useState } from 'react';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const addToWishlist = item => {
    setWishlistItems(prev => {
      if (!prev.find(i => i.id === item.id)) return [...prev, item];
      return prev;
    });
  };

  const removeFromWishlist = itemId => {
    setWishlistItems(prev => prev.filter(i => i.id !== itemId));
  };

  const isInWishlist = itemId => wishlistItems.some(i => i.id === itemId);

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
