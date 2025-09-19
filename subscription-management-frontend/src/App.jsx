import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import PlanList from "./components/PlanList";
const VITE_STRIPE_PUBLISHABLE_KEY="pk_test_51ONCOvSBri6WKI9CMg5ViI3vHoHf27zYoqkAGgz3WGirO2v3Tj142MwNQHqoaUSs7JteZwr8takt7gr9v56IUPtK00HmzPPUNg"


// replace with your Stripe publishable key
const stripePromise = loadStripe(VITE_STRIPE_PUBLISHABLE_KEY);
// console.log("Stripe publishable key:", import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function App() {
  return (
    <Elements stripe={stripePromise}>
      <div style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
        <h1>Subscription Plans</h1>
        <PlanList />
      </div>
    </Elements>
  );
}

export default App;
