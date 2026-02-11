// functions/stripe/createCheckoutSession.js

import Stripe from "stripe";
import * as functions from "firebase-functions";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = functions.https.onCall(
  async (data, context) => {
    const { cartItems, userId } = data;

    if (!userId) {
      throw new functions.https.HttpsError(
        "unauthenticated",
        "User not logged in",
      );
    }

    const line_items = cartItems.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.title,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items,
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cart",
      metadata: { userId },
    });

    return { id: session.id };
  },
);
