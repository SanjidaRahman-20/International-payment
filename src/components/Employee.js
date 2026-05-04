import React, { useEffect, useState } from "react";
import axios from "axios";

function Employee() {
  const [transactions, setTransactions] = useState([]);

  // 🔐 Access control + initial load
  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "employee") {
      alert("Access denied");
      window.location.reload();
      return;
    }

    load();
  }, []);

  // 📦 Load transactions
  const load = async () => {
    const res = await axios.get("http://localhost:5000/transactions");
    setTransactions(res.data);
  };

  // ✅ Verify transaction
  const verify = async (index) => {
    await axios.post(`http://localhost:5000/verify/${index}`);
    load();
  };

  // 🚀 Send to SWIFT
  const send = async (index) => {
    await axios.post(`http://localhost:5000/send/${index}`);
    load();
  };

  // 🎨 Status colors
  const getColor = (status) => {
    if (status === "PENDING") return "orange";
    if (status === "VERIFIED") return "#1e3a8a";
    if (status === "SENT TO SWIFT") return "green";
  };

  return (
    <div style={{
      maxWidth: "700px",
      margin: "50px auto",
      padding: "30px",
      backgroundColor: "white",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ textAlign: "center" }}>Employee Dashboard</h2>

      {transactions.length === 0 && (
        <p style={{ textAlign: "center" }}>No transactions available</p>
      )}

      {transactions.map((t, i) => (
        <div
          key={i}
          style={{
            marginBottom: "15px",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "8px"
          }}
        >
          <p>
            {t.amount} | {t.currency} | {t.swift} |{" "}
            <b style={{ color: getColor(t.status) }}>
              {t.status}
            </b>
          </p>

          {/* 🔐 CONTROLLED WORKFLOW */}
          <button
            disabled={t.status !== "PENDING"}
            onClick={() => verify(i)}
            style={{
              marginRight: "10px",
              padding: "8px 12px",
              backgroundColor: "#1e3a8a",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              opacity: t.status !== "PENDING" ? 0.5 : 1
            }}
          >
            Verify
          </button>

          <button
            disabled={t.status !== "VERIFIED"}
            onClick={() => send(i)}
            style={{
              padding: "8px 12px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              opacity: t.status !== "VERIFIED" ? 0.5 : 1
            }}
          >
            Send to SWIFT
          </button>
        </div>
      ))}
    </div>
  );
}

export default Employee;