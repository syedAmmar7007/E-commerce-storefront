import { collection, addDoc, deleteDoc, getDocs } from "firebase/firestore";
import { db } from "../fire-base-config/fireBaseConfig";
import { useCart } from "../store/cart-context";
import { useAuth } from "../store/Ecomerce-store";
import { useNavigate } from "react-router-dom";

const PlaceOrderButton = () => {
  const { cartItems, fetchCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const placeOrder = async () => {
    if (!user) return alert("Login first");
    if (cartItems.length === 0) return alert("Cart empty");

    const total = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );

    await addDoc(collection(db, "orders"), {
      userId: user.uid,
      items: cartItems,
      totalAmount: total,
      status: "placed",
      createdAt: new Date(),
    });

    const cartSnap = await getDocs(collection(db, "carts", user.uid, "items"));

    const promises = cartSnap.docs.map((d) => deleteDoc(d.ref));
    await Promise.all(promises);

    fetchCart();

    navigate("/orders", { state: { orderSuccess: true } });
  };
  return (
    <button
      onClick={placeOrder}
      className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold"
    >
      PLACE ORDER
    </button>
  );
};

export default PlaceOrderButton;
