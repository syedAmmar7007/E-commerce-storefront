// functions/stripe/stripeWebhook.js

import Stripe from "stripe";
import * as functions from "firebase-functions";
import admin from "firebase-admin";

admin.initializeApp();
const db = admin.firestore();

const stripe = new Stripe("sk_test_YOUR_SECRET_KEY");

export const stripeWebhook = functions.https.onRequest(async (req, res) => {
  const event = req.body;

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    await db.collection("orders").add({
      userId: session.metadata.userId,
      amount: session.amount_total / 100,
      status: "paid",
      createdAt: new Date(),
    });
  }

  res.json({ received: true });
});
