import React, { useState } from "react";
import axios from "axios";

function Payment() {
  const [form, setForm] = useState({
    amount: "",
    currency: "",
    swift: ""
  });

  const [message, setMessage] = useState("");

  const validate = () => {
    const amountRegex = /^\d+(\.\d{1,2})?$/;
    const swiftRegex = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/

    if (!amountRegex.test(form.amount)) return "Invalid amount";
    if (!swiftRegex.test(form.swift)) return "Invalid SWIFT code";

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validate();
    if (error) {
      setMessage(error);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/payment", form);
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Payment failed");
    }
  };

  return (
    <div style={{
  maxWidth: "400px",
  margin: "50px auto",
  padding: "30px",
  backgroundColor: "white",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)"
}}>
      <h2>International Payment</h2>

      <form onSubmit={handleSubmit}>
       <input
  placeholder="Amount"
  value={form.amount}
  onChange={(e) => setForm({ ...form, amount: e.target.value })}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  }}
/>

<input
  placeholder="Currency (e.g. USD)"
  value={form.currency}
  onChange={(e) => setForm({ ...form, currency: e.target.value })}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  }}
/>

<input
  placeholder="SWIFT Code"
  value={form.swift}
  onChange={(e) => setForm({ ...form, swift: e.target.value.toUpperCase() })}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  }}
/>

        <button
  type="submit"
  style={{
    width: "100%",
    padding: "10px",
    backgroundColor: "#1e3a8a",
    color: "white",
    border: "none",
    borderRadius: "5px"
  }}
>
  Pay Now
</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Payment;