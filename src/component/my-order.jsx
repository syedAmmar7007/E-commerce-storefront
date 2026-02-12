import { useEffect, useState } from "react";
import {
  collection,
  collectionGroup,
  getDocs,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db } from "../fire-base-config/fireBaseConfig";
import { useAuth } from "../store/Ecomerce-store";
import { useLocation } from "react-router";

const MyOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const location = useLocation();
  const showSuccess = location.state?.orderSuccess;

  const fetchOrders = async () => {
    if (!user) return;

    const q = query(
      collection(db, "orders"),
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc"),
    );

    const snap = await getDocs(q);
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setOrders(data);
  };

  useEffect(() => {
    fetchOrders();
  }, [user]);

  if (!user) return <p className="p-6">Login first to see your orders.</p>;

  if (orders.length === 0)
    return (
      <div className="p-6">
        {showSuccess && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-xl">
            ✅ Order placed successfully!
          </div>
        )}
        <p className="text-lg font-medium text-gray-700">No orders yet.</p>
      </div>
    );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {showSuccess && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-xl">
          ✅ Order placed successfully!
        </div>
      )}

      <h1 className="text-3xl font-bold mb-6 text-green-800">My Orders</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          className="mb-6 border p-4 rounded-xl bg-white shadow-sm"
        >
          <div className="flex justify-between items-center mb-2 flex-col sm:flex-row sm:items-center">
            <div className="text-gray-600">
              <p>
                <span className="font-semibold">Order ID:</span> {order.id}
              </p>
              <p>
                <span className="font-semibold">Order Date:</span>{" "}
                {new Date(order.createdAt?.seconds * 1000).toLocaleString()}
              </p>
            </div>
            <div className="mt-2 sm:mt-0">
              <span
                className={`px-3 py-1 rounded-full font-semibold text-sm ${
                  order.status === "placed"
                    ? "bg-yellow-100 text-yellow-800"
                    : order.status === "confirmed"
                      ? "bg-blue-100 text-blue-800"
                      : order.status === "shipped"
                        ? "bg-purple-100 text-purple-800"
                        : "bg-green-100 text-green-800"
                }`}
              >
                {order.status.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {order.items?.map((item) => (
              <div
                key={item.productId}
                className="flex justify-between items-center border-b pb-2"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <p className="font-medium">{item.title}</p>
                </div>
                <div className="text-gray-700">
                  <p>
                    Qty: <span className="font-semibold">{item.quantity}</span>
                  </p>
                  <p>
                    Price: $
                    <span className="font-semibold">
                      {item.price.toFixed(2)}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-end text-lg font-bold text-gray-800">
            Total: ${order.totalAmount?.toFixed(2)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
