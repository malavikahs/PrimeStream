
import { useState } from "react";
import Navbar from "../components/Navbar";
import { subscriptionAPI } from "../services/api";

const plans = [
  { name: "Basic", price: 149, description: "Enjoy entertainment on one device." },
  { name: "Standard", price: 499, description: "Enjoy entertainment with better flexibility." },
  { name: "Premium", price: 799, description: "Enjoy the premium experience." },
];

export default function Plans() {
  const [message, setMessage] = useState("");
  const [loadingPlan, setLoadingPlan] = useState("");

  async function choosePlan(plan) {
    setMessage("");

    if (!localStorage.getItem("primeToken")) {
      setMessage("Please sign in before selecting a plan.");
      return;
    }

    setLoadingPlan(plan.name);

    try {
      // Confirm the expected request field in your backend controller.
      await subscriptionAPI.subscribe({ plan: plan.name });
      setMessage(`${plan.name} plan request submitted successfully.`);
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.message ||
        "Could not select the plan. Check the subscription API request format."
      );
    } finally {
      setLoadingPlan("");
    }
  }

  return (
    <>
      <Navbar />
      <main className="page-container">
        <h1>Choose Your Plan</h1>
        <p className="muted">Select the entertainment plan that suits you.</p>

        {message && <p className="plan-message">{message}</p>}

        <div className="plans-grid">
          {plans.map((plan) => (
            <article className="plan-card" key={plan.name}>
              <h2>{plan.name}</h2>
              <h3>₹{plan.price}<span>/ plan</span></h3>
              <p>{plan.description}</p>

              <ul>
                <li>Access to streaming content</li>
                <li>Personal watchlist</li>
                <li>Browse movies and series</li>
              </ul>

              <button
                className="primary-btn full-btn"
                disabled={loadingPlan !== ""}
                onClick={() => choosePlan(plan)}
              >
                {loadingPlan === plan.name ? "Processing..." : "Choose Plan"}
              </button>
            </article>
          ))}
        </div>

        <p className="muted">
          Demo subscription only. No real payment details are collected.
        </p>
      </main>
    </>
  );
}
