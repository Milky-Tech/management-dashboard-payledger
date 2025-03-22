import React, { useState } from "react";
import { useTransactions } from "../context/TransactionContext";

const TransactionsPage = () => {
  const { transactions, setTransactions } = useTransactions();

  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [alertMessage, setAlertMessage] = useState(null);

  // Filter transactions based on status and search term
  const filteredTransactions = transactions.filter((transaction) => {
    // Status filter
    const statusMatch = filter === "All" || transaction.status === filter;

    // Search term filter (case-insensitive search on transaction_id, sender, and recipient)
    const searchMatch =
      transaction.transaction_id
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transaction.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.recipient.toLowerCase().includes(searchTerm.toLowerCase());

    return statusMatch && searchMatch;
  });

  // View Transaction - Set selected transaction for details view
  const viewTransaction = (transaction) => {
    setSelectedTransaction(transaction);
  };

  // Refund Transaction - Update transaction status to 'Refunded'
  const refundTransaction = (transactionId) => {
    setTransactions(
      transactions.map((transaction) =>
        transaction.transaction_id === transactionId
          ? { ...transaction, status: "Refunded" }
          : transaction
      )
    );
    setAlertMessage("Refund processed successfully!");
  };

  // Escalate Transaction - Update status to 'Escalated'
  const escalateTransaction = (transactionId) => {
    setTransactions(
      transactions.map((transaction) =>
        transaction.transaction_id === transactionId
          ? { ...transaction, status: "Escalated" }
          : transaction
      )
    );
    setAlertMessage("Transaction escalated for further attention.");
  };

  return (
    <div
      style={{ padding: "20px", backgroundColor: "#f7fafc", height: "100vh" }}
    >
      <h2
        style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "15px" }}
      >
        Transactions
      </h2>

      {/* Search Bar */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search by Transaction ID, Sender, or Recipient"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px 15px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            width: "300px",
          }}
        />
      </div>

      {/* Filters */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        {["All", "Success", "Pending", "Failed"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={{
              padding: "8px 15px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              backgroundColor: filter === status ? "#303AF7" : "#e2e8f0",
              color: filter === status ? "white" : "black",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#303AF7")}
            onMouseOut={(e) =>
              (e.target.style.backgroundColor =
                filter === status ? "#303AF7" : "#e2e8f0")
            }
          >
            {status}
          </button>
        ))}
      </div>

      {/* Alert Message */}
      {alertMessage && (
        <div
          style={{ marginBottom: "20px", color: "#2f855a", fontWeight: "bold" }}
        >
          {alertMessage}
        </div>
      )}

      {/* Transactions Table */}
      <div
        style={{
          backgroundColor: "white",
          padding: "15px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                backgroundColor: "#2d3748",
                color: "white",
                textAlign: "left",
              }}
            >
              <th style={{ padding: "10px" }}>Transaction ID</th>
              <th style={{ padding: "10px" }}>Sender</th>
              <th style={{ padding: "10px" }}>Recipient</th>
              <th style={{ padding: "10px" }}>Amount</th>
              <th style={{ padding: "10px" }}>Currency</th>
              <th style={{ padding: "10px" }}>Status</th>
              <th style={{ padding: "10px" }}>Timestamp</th>
              <th style={{ padding: "10px" }}>Actions</th>
            </tr>
          </thead>
          <tbody style={{ fontSize: "0.8em" }}>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.transaction_id}
                  style={{ borderBottom: "1px solid #e2e8f0" }}
                >
                  <td style={{ padding: "10px" }}>
                    {transaction.transaction_id}
                  </td>
                  <td style={{ padding: "10px" }}>
                    {transaction.sender.split("").slice(0, 3).join("")}..
                    {transaction.sender
                      .split("")
                      .slice(
                        transaction.sender.length - 3,
                        transaction.sender.length
                      )
                      .join("")}
                  </td>
                  <td style={{ padding: "10px" }}>
                    {transaction.recipient.split("").slice(0, 3).join("")}..
                    {transaction.recipient
                      .split("")
                      .slice(
                        transaction.recipient.length - 3,
                        transaction.recipient.length
                      )
                      .join("")}
                  </td>
                  <td style={{ padding: "10px" }}>{transaction.amount}</td>
                  <td style={{ padding: "10px" }}>{transaction.currency}</td>
                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        padding: "5px 10px",
                        borderRadius: "5px",
                        fontWeight: "bold",
                        color:
                          transaction.status === "Success"
                            ? "#38a169"
                            : transaction.status === "Pending"
                            ? "#dd6b20"
                            : "#e53e3e",
                        backgroundColor:
                          transaction.status === "Success"
                            ? "#c6f6d5"
                            : transaction.status === "Pending"
                            ? "#fefcbf"
                            : "#fed7d7",
                      }}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td style={{ padding: "10px" }}>{transaction.timestamp}</td>
                  <td style={{ padding: "10px", display: "flex", gap: "10px" }}>
                    <button
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#303AF7",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                      onMouseOver={(e) =>
                        (e.target.style.backgroundColor = "#303AF7")
                      }
                      onMouseOut={(e) =>
                        (e.target.style.backgroundColor = "#303AF7")
                      }
                      onClick={() => viewTransaction(transaction)}
                    >
                      View
                    </button>
                    {transaction.status === "Pending" && (
                      <button
                        style={{
                          padding: "5px 10px",
                          backgroundColor: "#e53e3e",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                        onMouseOver={(e) =>
                          (e.target.style.backgroundColor = "#c53030")
                        }
                        onMouseOut={(e) =>
                          (e.target.style.backgroundColor = "#e53e3e")
                        }
                        onClick={() =>
                          escalateTransaction(transaction.transaction_id)
                        }
                      >
                        Escalate
                      </button>
                    )}
                    {transaction.status === "Success" && (
                      <button
                        style={{
                          padding: "5px 10px",
                          backgroundColor: "#38a169",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                        onMouseOver={(e) =>
                          (e.target.style.backgroundColor = "#2f855a")
                        }
                        onMouseOut={(e) =>
                          (e.target.style.backgroundColor = "#38a169")
                        }
                        onClick={() =>
                          refundTransaction(transaction.transaction_id)
                        }
                      >
                        Refund
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="8"
                  style={{
                    textAlign: "center",
                    padding: "15px",
                    color: "#718096",
                  }}
                >
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Transaction Details Modal (for View action) */}
      {selectedTransaction && (
        <div
          style={{
            position: "fixed",
            top: "0",
            left: "0",
            right: "0",
            bottom: "0",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "8px",
              width: "400px",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3>Transaction Details</h3>
            <p>
              <strong>ID:</strong> {selectedTransaction.transaction_id}
            </p>
            <p>
              <strong>Sender:</strong> {selectedTransaction.sender}
            </p>
            <p>
              <strong>Recipient:</strong> {selectedTransaction.recipient}
            </p>
            <p>
              <strong>Amount:</strong> {selectedTransaction.amount}{" "}
              {selectedTransaction.currency}
            </p>
            <p>
              <strong>Status:</strong> {selectedTransaction.status}
            </p>
            <p>
              <strong>Timestamp:</strong> {selectedTransaction.timestamp}
            </p>
            <button
              onClick={() => setSelectedTransaction(null)}
              style={{
                backgroundColor: "#e53e3e",
                color: "white",
                padding: "10px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsPage;
