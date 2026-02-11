import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../fire-base-config/fireBaseConfig";
import { useAuth } from "../store/Ecomerce-store";
import CartSummary from "../component/cart-summary";

const Cart = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    if (!user) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const snap = await getDocs(collection(db, "carts", user.uid, "items"));
    setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    setLoading(false);
  };

  const removeItem = async (id) => {
    await deleteDoc(doc(db, "carts", user.uid, "items", id));
    fetchCart();
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  if (!user)
    return (
      <p className="p-6 text-[#427A43] font-medium text-lg">
        Login first to view your cart.
      </p>
    );

  if (loading)
    return (
      <p className="p-6 text-[#427A43] font-medium text-lg">Loading cart...</p>
    );

  if (items.length === 0)
    return (
      <p className="p-6 text-[#427A43] font-medium text-lg">
        Your cart is empty.
      </p>
    );

  return (
    <div className="bg-[#F2E3BB] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-[#005F02] mb-8">Your Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Product List */}
          <div className="flex-1 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-white rounded-xl border border-[#427A43]/20 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 h-32 object-cover rounded"
                />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-[#005F02]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-gray-600">
                    Quantity: {item.quantity}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#427A43]">
                    ${item.price}
                  </p>
                  {/* <p className="mt-1 text-sm text-green-600 font-semibold">
                    {Math.floor(Math.random() * 50) + "% OFF"}
                  </p> */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="mt-3 text-red-600 font-semibold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="w-full lg:w-1/3">
            <CartSummary items={items} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
