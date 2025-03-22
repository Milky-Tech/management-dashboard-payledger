import React from "react";

function ReportAnalytics() {
  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ color: "#07114F", textAlign: "center" }}>
        Reports & Analytics
      </h1>

      {/* Key Metrics Section */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        {[
          { title: "Total Transactions", value: "12,500", color: "#1833df" },
          { title: "Successful Payments", value: "11,900", color: "#2dce89" },
          { title: "Failed Payments", value: "600", color: "#e53e3e" },
          { title: "Flagged for Review", value: "75", color: "#f6ad55" },
        ].map((metric, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
              textAlign: "center",
            }}
          >
            <h3 style={{ color: metric.color }}>{metric.title}</h3>
            <p
              style={{ fontSize: "24px", fontWeight: "bold", margin: "10px 0" }}
            >
              {metric.value}
            </p>
          </div>
        ))}
      </section>

      {/* Transaction Trends Chart Placeholder */}
      <section
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
          marginBottom: "20px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#1833df" }}>Transaction Trends</h2>
        <p style={{ color: "#555" }}>
          View transaction trends over time to identify patterns.
        </p>
        <div
          style={{
            height: "200px",
            backgroundColor: "#f9f9f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "10px",
            borderRadius: "5px",
          }}
        >
          📊 (Chart Placeholder)
        </div>
      </section>

      {/* Fraud Reports */}
      <section
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ color: "#1833df" }}>Fraud Reports</h2>
        <p style={{ color: "#555" }}>
          Analyze suspicious activities and flagged transactions.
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
            🚨 No fraud reports available.
          </p>
        </div>
      </section>

      {/* Export Reports */}
      <section
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0px 2px 5px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#1833df" }}>Export Reports</h2>
        <p style={{ color: "#555" }}>
          Download reports in different formats for further analysis.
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
          Download Report
        </button>
      </section>
    </div>
  );
}

export default ReportAnalytics;
