import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const OrderContext = createContext();


export function OrderProvider({ children }) {
  // =========================
  // ORDERS STATE
  // =========================

  const [orders, setOrders] = useState(() => {
    const savedOrders =
      localStorage.getItem("orders");

    return savedOrders
      ? JSON.parse(savedOrders)
      : [];
  });


  // =========================
  // SAVE ORDERS
  // =========================

  useEffect(() => {
    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );
  }, [orders]);


  // =========================
  // ADD ORDER
  // =========================

  const addOrder = (order) => {
    const newOrder = {
      id: Date.now(),

      ...order,

      orderDate:
        new Date().toLocaleDateString(
          "en-IN"
        ),

      status: "Processing",
    };


    setOrders((currentOrders) => [
      newOrder,
      ...currentOrders,
    ]);


    // Used by OrderSuccess page
    localStorage.setItem(
      "latestOrder",
      JSON.stringify(newOrder)
    );
  };


  // =========================
  // GET USER ORDERS
  // =========================

  const getUserOrders = (userEmail) => {
    return orders.filter(
      (order) =>
        order.userId === userEmail
    );
  };


  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        getUserOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}


export function useOrders() {
  return useContext(OrderContext);
}