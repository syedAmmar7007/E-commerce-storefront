// src/components/CheckoutButton.jsx

import { loadStripe } from "@stripe/stripe-js";
import { httpsCallable } from "firebase/functions";
import { functions } from "../fire-base-config/fireBaseConfig";
import { useCart } from "../store/cart-context";
import { useAuth } from "../store/Ecomerce-store";

const stripePromise = loadStripe("pk_test_YOUR_PUBLISHABLE_KEY");

const CheckoutButton = () => {
  const { cartItems } = useCart();
  const { user } = useAuth();

  const handleCheckout = async () => {
    if (!user) return alert("Login first");

    const createCheckoutSession = httpsCallable(
      functions,
      "createCheckoutSession",
    );

    const { data } = await createCheckoutSession({
      cartItems,
      userId: user.uid,
    });

    const stripe = await stripePromise;
    await stripe.redirectToCheckout({ sessionId: data.id });
  };

  return (
    <button
      onClick={handleCheckout}
      className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold"
    >
      PLACE ORDER
    </button>
  );
};

export default CheckoutButton;
