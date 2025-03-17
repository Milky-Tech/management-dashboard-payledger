import React, { useState } from "react";

const TransactionsPage = () => {
  // Sample transaction data
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      user: "John Doe",
      amount: "$150",
      status: "Completed",
      date: "2025-02-18",
    },
    {
      id: 2,
      user: "Jane Smith",
      amount: "$200",
      status: "Pending",
      date: "2025-02-17",
    },
    {
      id: 3,
      user: "Mike Johnson",
      amount: "$120",
      status: "Failed",
      date: "2025-02-16",
    },
    {
      id: 4,
      user: "Sarah Lee",
      amount: "$80",
      status: "Completed",
      date: "2025-02-15",
    },
  ]);

  const [filter, setFilter] = useState("All");

  // Filter transactions based on status
  const filteredTransactions = transactions.filter(
    (transaction) => filter === "All" || transaction.status === filter
  );

  return (
    <div
      style={{ padding: "20px", backgroundColor: "#f7fafc", height: "100vh" }}
    >
      <h2
        style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "15px" }}
      >
        Transactions
      </h2>

      {/* Filters */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        {["All", "Pending", "Completed", "Failed"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={{
              padding: "8px 15px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              backgroundColor: filter === status ? "#3182ce" : "#e2e8f0",
              color: filter === status ? "white" : "black",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#2b6cb0")}
            onMouseOut={(e) =>
              (e.target.style.backgroundColor =
                filter === status ? "#3182ce" : "#e2e8f0")
            }
          >
            {status}
          </button>
        ))}
      </div>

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
              <th style={{ padding: "10px" }}>User</th>
              <th style={{ padding: "10px" }}>Amount</th>
              <th style={{ padding: "10px" }}>Status</th>
              <th style={{ padding: "10px" }}>Date</th>
              <th style={{ padding: "10px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  style={{ borderBottom: "1px solid #e2e8f0" }}
                >
                  <td style={{ padding: "10px" }}>#{transaction.id}</td>
                  <td style={{ padding: "10px" }}>{transaction.user}</td>
                  <td style={{ padding: "10px" }}>{transaction.amount}</td>
                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        padding: "5px 10px",
                        borderRadius: "5px",
                        fontWeight: "bold",
                        color:
                          transaction.status === "Completed"
                            ? "#38a169"
                            : transaction.status === "Pending"
                            ? "#dd6b20"
                            : "#e53e3e",
                        backgroundColor:
                          transaction.status === "Completed"
                            ? "#c6f6d5"
                            : transaction.status === "Pending"
                            ? "#fefcbf"
                            : "#fed7d7",
                      }}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td style={{ padding: "10px" }}>{transaction.date}</td>
                  <td style={{ padding: "10px", display: "flex", gap: "10px" }}>
                    <button
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#3182ce",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                      onMouseOver={(e) =>
                        (e.target.style.backgroundColor = "#2b6cb0")
                      }
                      onMouseOut={(e) =>
                        (e.target.style.backgroundColor = "#3182ce")
                      }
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
                      >
                        Escalate
                      </button>
                    )}
                    {transaction.status === "Completed" && (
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
                  colSpan="6"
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
    </div>
  );
};

export default TransactionsPage;
