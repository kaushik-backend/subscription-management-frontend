import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { subscribeUser } from "../api";

function SubscribeForm({ plan, onClose }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!stripe || !elements) return;

    setLoading(true);

    // Create Payment Method
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement),
    });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    // Send to backend
    try {
      const userId = "USER_ID_FROM_AUTH"; // replace with logged-in user
      const res = await subscribeUser({
        userId:"68c93a54a01ddbb934fa8c99",
        planId: plan.plan_id, // Stripe Price ID
        paymentMethodId: paymentMethod.id,
      });
      console.log("res============", res.paymentIntentClientSecret);

      const { error: confirmError } = await stripe.confirmCardPayment(
       res.paymentIntentClientSecret
      );
      if (confirmError) {
      console.error("3D Secure authentication failed:", confirmError);
      alert("Authentication failed. Please try another card.");
      setLoading(false);
      return;
    }else{
      alert("Subscription successful!");
    }
      onclose();
    } catch (err) {
      console.error(err);
      alert("Subscription failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Subscribe to {plan.name}</h3>
      <CardElement />
      <button onClick={handleSubscribe} disabled={loading}>
        {loading ? "Processing..." : "Confirm Subscription"}
      </button>
      <button onClick={onClose} style={{ marginLeft: "10px" }}>
        Cancel
      </button>
    </div>
  );
}

export default SubscribeForm;
