import { createContext, useContext, useEffect, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage";

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const saved = readStorage("orders", []);
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    writeStorage("orders", orders);
  }, [orders]);

  const addOrder = (order) => {
    const newOrder = {
      id: `SE-${Date.now().toString().slice(-8)}`,
      ...order,
      orderDate: new Date().toISOString(),
      status: "Processing",
    };
    setOrders((current) => [newOrder, ...current]);
    writeStorage("latestOrder", newOrder);
    return newOrder;
  };

  const getUserOrders = (userEmail) => orders.filter((order) => order.userId === userEmail);
  return <OrderContext.Provider value={{ orders, addOrder, getUserOrders }}>{children}</OrderContext.Provider>;
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used inside OrderProvider.");
  return context;
}
