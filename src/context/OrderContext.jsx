import { createContext, useContext, useState } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");

    return savedOrders
      ? JSON.parse(savedOrders)
      : [];
  });


const addOrder = (order) => {
  const newOrder = {
    id: Date.now(),

    ...order,

    orderDate: new Date().toLocaleDateString("en-IN"),

    status: "Processing",
  };

  const updatedOrders = [
    newOrder,
    ...orders,
  ];

  setOrders(updatedOrders);

  localStorage.setItem(
    "orders",
    JSON.stringify(updatedOrders)
  );

  localStorage.setItem(
    "latestOrder",
    JSON.stringify(newOrder)
  );
};


  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}


export function useOrders() {
  return useContext(OrderContext);
}