import React, { useState } from "react";

import {
  ArrowLeft2,
  ArrowRight2,
  Filter,
  TickSquare,
  SearchNormal1,
} from "iconsax-react";

const Transactions = () => {
  const allTransactions = Array(10).fill({
    id: "#TXN12345",
    user: "Username",
    email: "name@email.com",
    amount: "$250.00",
    asset: "Crypto",
    status: "Success",
    paymentMethod: "Visa",
    date: "25/03/25 10:45 AM",
  });

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [selectAll, setSelectAll] = useState(false);
  const rowsPerPage = 5;

  const filteredTransactions = allTransactions.filter((txn) =>
    txn.id.includes(search)
  );
  const transactions = filteredTransactions.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage
  );

  const statusColors = {
    Success: "green",
    Failed: "red",
    Pending: "orange",
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "16px",
        borderRadius: "8px",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
        position: "relative",
        fontSize: "14px",
      }}
    >
      <h3 style={{ fontWeight: "600", marginBottom: "8px" }}>
        Support Ticket (ALL)
      </h3>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid #ddd",
              borderRadius: "5px",
              padding: "5px 10px",
            }}
          >
            <SearchNormal1 size={16} />
            <input
              type="text"
              placeholder="Search by Transaction ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ border: "none", outline: "none", marginLeft: "5px" }}
            />
          </div>
          <button
            style={{
              background: "none",
              border: "1px solid #ddd",
              borderRadius: "5px",
              padding: "5px 10px",
              cursor: "pointer",
            }}
          >
            <Filter size={16} /> Filter By
          </button>
        </div>
      </div>
      <table
        style={{ width: "100%", textAlign: "left", borderCollapse: "collapse" }}
      >
        <thead>
          <tr style={{ backgroundColor: "#F1F3F9" }}>
            <th style={{ padding: "8px" }}>
              <input
                type="checkbox"
                checked={selectAll}
                onChange={() => setSelectAll(!selectAll)}
              />
            </th>
            <th style={{ padding: "8px" }}>Transaction ID</th>
            <th style={{ padding: "8px" }}>User</th>
            <th style={{ padding: "8px" }}>Amount</th>
            <th style={{ padding: "8px" }}>Assets</th>
            <th style={{ padding: "8px" }}>Status</th>
            <th style={{ padding: "8px" }}>Payment Methods</th>
            <th style={{ padding: "8px" }}>Date/Time</th>
            <th style={{ padding: "8px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #E5E7EB" }}>
              <td style={{ padding: "8px" }}>
                <input type="checkbox" checked={selectAll} />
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
              <td style={{ padding: "8px" }}>{txn.asset}</td>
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
              <td style={{ padding: "8px" }}>{txn.paymentMethod}</td>
              <td style={{ padding: "8px" }}>{txn.date}</td>
              <td style={{ padding: "8px", position: "relative" }}>
                <button
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {/* <MoreVertical size={16} /> */}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "8px",
        }}
      >
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <ArrowLeft2 size={16} /> Previous
        </button>
        <button
          disabled={(page + 1) * rowsPerPage >= filteredTransactions.length}
          onClick={() => setPage(page + 1)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          Next <ArrowRight2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default Transactions;
