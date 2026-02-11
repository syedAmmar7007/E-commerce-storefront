// src/pages/MyOrders.jsx

import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase/fireBaseConfig";
import { useAuth } from "../store/Ecomerce-store";

const MyOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;

    const fetchOrders = async () => {
      const q = query(
        collection(db, "orders"),
        where("userId", "==", user.uid),
      );
      const snap = await getDocs(q);
      setOrders(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    };

    fetchOrders();
  }, [user]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>

      {orders.map((order) => (
        <div key={order.id} className="border p-4 mb-4 rounded">
          <p>Order ID: {order.id}</p>
          <p>Amount: ${order.amount}</p>
          <p>Status: {order.status}</p>
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
