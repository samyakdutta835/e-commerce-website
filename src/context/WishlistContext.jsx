import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const WishlistContext = createContext();


export function WishlistProvider({ children }) {
  // =========================
  // WISHLIST STATE
  // =========================

  const [wishlistItems, setWishlistItems] =
    useState(() => {
      const savedWishlist =
        localStorage.getItem("wishlist");

      return savedWishlist
        ? JSON.parse(savedWishlist)
        : [];
    });


  // =========================
  // SAVE WISHLIST
  // =========================

  useEffect(() => {
    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);


  // =========================
  // ADD TO WISHLIST
  // =========================

  const addToWishlist = (product) => {
    setWishlistItems((currentItems) => {
      const alreadyExists =
        currentItems.some(
          (item) => item.id === product.id
        );

      if (alreadyExists) {
        return currentItems;
      }

      return [
        ...currentItems,
        product,
      ];
    });
  };


  // =========================
  // REMOVE FROM WISHLIST
  // =========================

  const removeFromWishlist = (productId) => {
    setWishlistItems((currentItems) =>
      currentItems.filter(
        (item) => item.id !== productId
      )
    );
  };


  // =========================
  // CHECK WISHLIST
  // =========================

  const isInWishlist = (productId) => {
    return wishlistItems.some(
      (item) => item.id === productId
    );
  };


  // =========================
  // WISHLIST COUNT
  // =========================

  const wishlistCount =
    wishlistItems.length;


  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}


export function useWishlist() {
  return useContext(WishlistContext);
}