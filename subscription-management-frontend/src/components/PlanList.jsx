import React, { useEffect, useState } from "react";
import { getPlans } from "../api";
import SubscribeForm from "./SubscriptionForm";

function PlanList() {
  const [plans, setPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    async function fetchPlans() {
      const res = await getPlans();
      console.log("res", res);
      setPlans(res.data.data);
    }
    fetchPlans();
  }, []);

  return (
    <div>
      {plans.map((plan) => (
        <div
          key={plan.plan_id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            margin: "10px 0",
          }}
        >
          <h3>{plan.name}</h3>
          <p>
            {plan.price } {plan.currency} / {plan.interval}
          </p>
          <button onClick={() => setSelectedPlan(plan)}>Subscribe</button>
        </div>
      ))}

      {selectedPlan && (
        <SubscribeForm plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
      )}
    </div>
  );
}

export default PlanList;
