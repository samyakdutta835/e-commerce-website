import { createContext, useContext, useEffect, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = readStorage("wishlist", []);
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    writeStorage("wishlist", wishlistItems);
  }, [wishlistItems]);
  const addToWishlist = (product) => setWishlistItems((items) => items.some((item) => item.id === product.id) ? items : [...items, product]);
  const removeFromWishlist = (productId) => setWishlistItems((items) => items.filter((item) => item.id !== productId));
  const isInWishlist = (productId) => wishlistItems.some((item) => item.id === productId);
  return <WishlistContext.Provider value={{ wishlistItems, wishlistCount: wishlistItems.length, addToWishlist, removeFromWishlist, isInWishlist }}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider.");
  return context;
}
