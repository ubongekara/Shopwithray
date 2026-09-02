import React, { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("wishlist");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (product) => {
    setWishlist((prevList) => {
      // Ensure prevList is an array before operations
      const list = Array.isArray(prevList) ? prevList : [];
      const exists = list.some((item) => item && item.id === product.id);
      if (exists) {
        return list.filter((item) => item && item.id !== product.id);
      } else {
        return [...list, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    // Check Array.isArray before executing .some()
    if (!Array.isArray(wishlist)) return false;
    return wishlist.some((item) => item && item.id === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist: Array.isArray(wishlist) ? wishlist : [],
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
