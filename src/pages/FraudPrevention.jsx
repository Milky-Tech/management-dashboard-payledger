import React, { useState } from "react";

// Sample Data (You can replace it with real-time data or API calls)
const sampleTransactions = [
  {
    id: 1,
    username: "john_doe",
    amount: 500,
    status: "suspicious",
    riskScore: 75,
    transactionDate: "2025-03-20T12:30:00Z",
    userId: "user123",
    paymentMethod: "Credit Card",
  },
  {
    id: 2,
    username: "jane_smith",
    amount: 1000,
    status: "resolved",
    riskScore: 20,
    transactionDate: "2025-03-19T09:15:00Z",
    userId: "user456",
    paymentMethod: "PayPal",
  },
  {
    id: 3,
    username: "admin_user",
    amount: 200,
    status: "high-risk",
    riskScore: 85,
    transactionDate: "2025-03-20T14:00:00Z",
    userId: "user789",
    paymentMethod: "Bank Transfer",
  },
];

function FraudPrevention() {
  const [transactions, setTransactions] = useState(sampleTransactions);
  const [filter, setFilter] = useState("all");

  const handleAction = (action, transactionId) => {
    if (action === "mark-fraud") {
      setTransactions((prevTransactions) =>
        prevTransactions.map((transaction) =>
          transaction.id === transactionId
            ? { ...transaction, status: "fraudulent" }
            : transaction
        )
      );
    }
  };

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === "all") return true;
    return transaction.status === filter;
  });

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ color: "#07114F", textAlign: "center", fontWeight: "600" }}>
        Fraud Prevention
      </h1>

      {/* Fraud Monitoring Section */}
      <section
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ color: "#1833df", fontSize: "1.5em", fontWeight: "600" }}>
          Fraud Monitoring
        </h2>
        <p style={{ color: "#555", fontSize: "1.1em" }}>
          This system continuously monitors transactions for fraudulent
          activities to take immediate action when necessary.
        </p>
      </section>

      {/* Flagged Transactions */}
      <section
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ color: "#1833df", fontSize: "1.5em", fontWeight: "600" }}>
          Flagged Transactions
        </h2>
        <p style={{ color: "#555", fontSize: "1.1em" }}>
          Below are transactions that have been flagged as potentially
          fraudulent.
        </p>

        {/* Filter Section */}
        <div
          style={{
            marginBottom: "20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <label
            style={{
              fontSize: "1.1em",
              fontWeight: "500",
              color: "#07114F",
            }}
          >
            Filter by status:
            <select
              onChange={handleFilterChange}
              value={filter}
              style={{
                padding: "10px",
                marginLeft: "10px",
                fontSize: "1em",
                border: "1px solid #ddd",
                borderRadius: "5px",
                width: "200px",
                backgroundColor: "#fff",
                cursor: "pointer",
              }}
            >
              <option value="all">All</option>
              <option value="suspicious">Suspicious</option>
              <option value="high-risk">High Risk</option>
              <option value="resolved">Resolved</option>
              <option value="fraudulent">Fraudulent</option>
            </select>
          </label>
        </div>

        {/* Transaction List */}
        <div style={{ marginTop: "20px" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.05)",
            }}
          >
            <thead>
              <tr
                style={{
                  backgroundColor: "#2d3748",
                  color: "#fff",
                  fontSize: "1em",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "10px 15px" }}>Username</th>
                <th style={{ padding: "10px 15px" }}>Amount</th>
                <th style={{ padding: "10px 15px" }}>Status</th>
                <th style={{ padding: "10px 15px" }}>Risk Score</th>
                <th style={{ padding: "10px 15px" }}>Date</th>
                <th style={{ padding: "10px 15px" }}>Payment Method</th>
                <th style={{ padding: "10px 15px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  style={{
                    fontSize: "0.8em",
                    borderBottom: "1px solid #ddd",
                    backgroundColor:
                      transaction.status === "fraudulent" ? "#FFEBEE" : "#fff",
                  }}
                >
                  <td style={{ padding: "12px 15px" }}>
                    {transaction.username}
                  </td>
                  <td style={{ padding: "12px 15px" }}>
                    ${transaction.amount}
                  </td>
                  <td
                    style={{
                      padding: "12px 15px",
                      color:
                        transaction.status === "fraudulent"
                          ? "red"
                          : transaction.status === "suspicious"
                          ? "orange"
                          : transaction.status === "high-risk"
                          ? "#f34c52"
                          : "green",
                      fontWeight: "bold",
                    }}
                  >
                    {transaction.status}
                  </td>
                  <td style={{ padding: "12px 15px" }}>
                    {transaction.riskScore}
                  </td>
                  <td style={{ padding: "12px 15px" }}>
                    {new Date(transaction.transactionDate).toLocaleString()}
                  </td>
                  <td style={{ padding: "12px 15px" }}>
                    {transaction.paymentMethod}
                  </td>
                  <td style={{ padding: "12px 15px" }}>
                    {/* Only show the button if the transaction is not marked fraudulent */}
                    {transaction.status !== "fraudulent" && (
                      <button
                        onClick={() =>
                          handleAction("mark-fraud", transaction.id)
                        }
                        style={{
                          backgroundColor: "#FF4F5A",
                          color: "#fff",
                          padding: "8px 16px",
                          fontSize: "1em",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                      >
                        Mark as Fraudulent
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Fraud Reports Section */}
      <section
        style={{
          backgroundColor: "white",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2 style={{ color: "#1833df", fontSize: "1.5em", fontWeight: "600" }}>
          Fraud Reports
        </h2>
        <p style={{ color: "#555", fontSize: "1.1em" }}>
          Generate reports and track fraud trends over time.
        </p>
        <button
          style={{
            padding: "12px 20px",
            backgroundColor: "#1833df",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "20px",
            fontSize: "1.1em",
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
