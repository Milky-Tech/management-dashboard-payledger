import React from "react";

function FraudPrevention() {
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ color: "#07114F", textAlign: "center" }}>
        Fraud Prevention
      </h1>

      {/* Fraud Monitoring Section */}
      <section
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ color: "#1833df" }}>Fraud Monitoring</h2>
        <p style={{ color: "#555" }}>
          This system continuously monitor transactions for fraudulent
          activities to take immediate action when necessary.
        </p>
      </section>

      {/* Flagged Transactions */}
      <section
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ color: "#1833df" }}>Flagged Transactions</h2>
        <p style={{ color: "#555" }}>
          Below are transactions that have been flagged as potentially
          fraudulent.
        </p>
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "5px",
            padding: "10px",
            marginTop: "10px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <p style={{ fontWeight: "bold", color: "#c53030" }}>
            🚨 No flagged transactions yet.
          </p>
        </div>
      </section>

      {/* Fraud Reports */}
      <section
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2 style={{ color: "#1833df" }}>Fraud Reports</h2>
        <p style={{ color: "#555" }}>
          Generate reports and track fraud trends over time.
        </p>
        <button
          style={{
            padding: "10px",
            backgroundColor: "#1833df",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "10px",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#07114F")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#1833df")}
        >
          Generate Report
        </button>
      </section>
    </div>
  );
}

export default FraudPrevention;
