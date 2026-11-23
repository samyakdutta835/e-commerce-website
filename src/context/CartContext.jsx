import { createContext, useContext, useEffect, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage";

const CartContext = createContext(null);
export const FREE_SHIPPING_THRESHOLD = 999;
export const STANDARD_SHIPPING_FEE = 99;

function normaliseCart(items) {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item) => item && item.id != null && Number(item.price) >= 0)
    .map((item) => {
      const stock = Math.max(1, Number(item.stock) || 99);
      return { ...item, quantity: Math.min(stock, Math.max(1, Math.floor(Number(item.quantity) || 1))) };
    });
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => normaliseCart(readStorage("cart", [])));

  useEffect(() => writeStorage("cart", cartItems), [cartItems]);

  const addToCart = (product, quantity = 1) => {
    const requestedQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
    const stock = Math.max(1, Number(product.stock) || 99);
    setCartItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === product.id);
      if (existing) {
        return currentItems.map((item) => item.id === product.id
          ? { ...item, quantity: Math.min(stock, item.quantity + requestedQuantity) }
          : item);
      }
      return [...currentItems, { ...product, quantity: Math.min(stock, requestedQuantity) }];
    });
  };

  const removeFromCart = (productId) => setCartItems((items) => items.filter((item) => item.id !== productId));

  const increaseQuantity = (productId) => setCartItems((items) => items.map((item) => {
    if (item.id !== productId) return item;
    const stock = Math.max(1, Number(item.stock) || 99);
    return { ...item, quantity: Math.min(stock, item.quantity + 1) };
  }));

  const decreaseQuantity = (productId) => setCartItems((items) => items
    .map((item) => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
    .filter((item) => item.quantity > 0));

  const setQuantity = (productId, quantity) => setCartItems((items) => items.map((item) => {
    if (item.id !== productId) return item;
    const stock = Math.max(1, Number(item.stock) || 99);
    return { ...item, quantity: Math.min(stock, Math.max(1, Math.floor(Number(quantity) || 1))) };
  }));

  const clearCart = () => setCartItems([]);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + Number(item.price) * item.quantity, 0);
  const shippingCost = cartTotal === 0 || cartTotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const orderTotal = cartTotal + shippingCost;

  return <CartContext.Provider value={{
    cartItems, cartCount, cartTotal, shippingCost, orderTotal,
    addToCart, removeFromCart, increaseQuantity, decreaseQuantity, setQuantity, clearCart,
  }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider.");
  return context;
}
