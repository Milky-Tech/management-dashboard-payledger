import React, { useState } from "react";

import { ArrowLeft2, ArrowRight2 } from "iconsax-react";

export const TransactionsTable = () => {
  const [check, setCheck] = useState(false);
  const allTransactions = [
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Success",
      date: "2025-03-25 10:45 AM",
    },
    {
      id: "#TXN12346",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Failed",
      date: "2025-03-25 10:45 AM",
    },
    {
      id: "#TXN12347",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Success",
      date: "2025-03-25 10:45 AM",
    },
    {
      id: "#TXN12348",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Pending",
      date: "2025-03-25 10:45 AM",
    },
    {
      id: "#TXN12349",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Success",
      date: "2025-03-25 10:45 AM",
    },
    {
      id: "#TXN12350",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Success",
      date: "2025-03-25 10:45 AM",
    },
  ];

  const [page, setPage] = useState(0);
  const rowsPerPage = 5;
  const transactions = allTransactions.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage
  );

  const statusColors = {
    Success: "green",
    Failed: "red",
    Pending: "orange",
  };

  const selectedTnx = { ...allTransactions, check };
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "16px",
        borderRadius: "8px",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h3 style={{ fontWeight: "600", marginBottom: "8px" }}>
          Transaction ID
        </h3>{" "}
        <div style={{ display: "flex", gap: 1, borderRadius: "50px" }}>
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 0}
            style={{
              background: "#EAEEF4",
              border: "none",
              cursor: "pointer",
              borderRadius: "50px",
              padding: "4px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <ArrowLeft2 size={16} />
          </button>
          <button
            onClick={() => setPage(page + 1)}
            disabled={(page + 1) * rowsPerPage >= allTransactions.length}
            style={{
              background: "#EAEEF4",
              border: "none",
              cursor: "pointer",
              borderRadius: "50px",
              padding: "4px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <ArrowRight2 size={16} />
          </button>
        </div>
      </div>
      <table
        style={{
          width: "100%",
          textAlign: "left",
          borderCollapse: "collapse",
          fontSize: "12px",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#F1F3F9" }}>
            <th style={{ padding: "8px" }}>
              <input type="checkbox" />
            </th>
            <th style={{ padding: "8px" }}>Transaction ID</th>
            <th style={{ padding: "8px" }}>User</th>
            <th style={{ padding: "8px" }}>Amount</th>
            <th style={{ padding: "8px" }}>Status</th>
            <th style={{ padding: "8px" }}>Date/Time</th>
            <th style={{ padding: "8px" }}></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #E5E7EB" }}>
              <td style={{ padding: "8px" }}>
                <input type="checkbox" />
              </td>
              <td style={{ padding: "8px" }}>{txn.id}</td>
              <td
                style={{
                  padding: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <img
                  src="https://mypayledger.io/static/media/live-chat-avatar.65d12a788c4254c6b34e.png"
                  alt="User"
                  style={{ width: "32px", height: "32px", borderRadius: "50%" }}
                />
                <div>
                  {txn.user}
                  <div style={{ fontSize: "12px", color: "#6b7280" }}>
                    {txn.email}
                  </div>
                </div>
              </td>
              <td style={{ padding: "8px" }}>{txn.amount}</td>
              <td
                style={{
                  padding: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: statusColors[txn.status],
                  }}
                ></span>{" "}
                {txn.status}
              </td>
              <td style={{ padding: "8px" }}>{txn.date}</td>
              <td style={{ padding: "8px", position: "relative" }}>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  <svg
                    width="16"
                    height="20"
                    viewBox="0 0 36 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="36" height="40" fill="white" />
                    <path
                      d="M16.332 25.8333C16.332 26.75 17.082 27.5 17.9987 27.5C18.9154 27.5 19.6654 26.75 19.6654 25.8333C19.6654 24.9167 18.9154 24.1667 17.9987 24.1667C17.082 24.1667 16.332 24.9167 16.332 25.8333Z"
                      fill="#272421"
                    />
                    <path
                      d="M16.332 14.1667C16.332 15.0834 17.082 15.8334 17.9987 15.8334C18.9154 15.8334 19.6654 15.0834 19.6654 14.1667C19.6654 13.25 18.9154 12.5 17.9987 12.5C17.082 12.5 16.332 13.25 16.332 14.1667Z"
                      fill="#272421"
                    />
                    <path
                      d="M16.332 20C16.332 20.9166 17.082 21.6666 17.9987 21.6666C18.9154 21.6666 19.6654 20.9166 19.6654 20C19.6654 19.0833 18.9154 18.3333 17.9987 18.3333C17.082 18.3333 16.332 19.0833 16.332 20Z"
                      fill="#272421"
                    />
                  </svg>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "8px",
          marginTop: "8px",
        }}
      ></div>
    </div>
  );
};
