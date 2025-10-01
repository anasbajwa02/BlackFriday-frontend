import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const OrderContext = createContext();

export const OrderProvider = (props) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/owner/orders", {
          withCredentials: true, // ✅ important if you're using cookies (auth)
        });
        setOrders(res.data.orders || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <OrderContext.Provider value={{ orders, setOrders, loading, error }}>
      {props.children}
    </OrderContext.Provider>
  );
};
