import { useEffect, useState } from "react";
import { collectionGroup, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../fire-base-config/fireBaseConfig";
import { useAuth } from "../store/Ecomerce-store";
import { ADMIN_EMAIL } from "./admin";

const AdminOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const snap = await getDocs(collectionGroup(db, "userOrders"));
    setOrders(snap.docs.map((d) => ({ id: d.id, ...d.data(), ref: d.ref })));
  };

  const updateStatus = async (ref, status) => {
    await updateDoc(ref, { status });
    fetchOrders();
  };

  useEffect(() => {
    if (user?.email === ADMIN_EMAIL) fetchOrders();
  }, [user]);

  if (!user || user.email !== ADMIN_EMAIL)
    return <p className="p-6">⛔ Access Denied</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Orders</h1>

      {orders.map((order) => (
        <div key={order.id} className="border p-4 mb-4 rounded-xl bg-white">
          <p>
            <b>Total:</b> ${order.totalAmount}
          </p>
          <p>
            <b>Status:</b> {order.status}
          </p>

          <select
            value={order.status}
            onChange={(e) => updateStatus(order.ref, e.target.value)}
            className="mt-2 border p-2 rounded"
          >
            <option value="placed">Placed</option>
            <option value="confirmed">Confirmed</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>
      ))}
    </div>
  );
};

export default AdminOrders;
