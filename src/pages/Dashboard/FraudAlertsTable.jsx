import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const FraudAlertsTable = ({ setTxnDetails, setViewDetails }) => {
  const navigate = useNavigate();
  const allTransactions = [
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "safe",
      date: "2025-03-25 10:45 AM",
      risk: "Low",
    },
    {
      id: "#TXN12346",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Under review",
      date: "2025-03-25 10:45 AM",
      risk: "Low",
    },
    {
      id: "#TXN12347",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "unsafe",
      date: "2025-03-25 10:45 AM",
      risk: "High",
    },
    {
      id: "#TXN12348",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Under review",
      date: "2025-03-25 10:45 AM",
      risk: "Moderate",
    },
    {
      id: "#TXN12349",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "unsafe",
      date: "2025-03-25 10:45 AM",
      risk: "High",
    },
    {
      id: "#TXN12350",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "safe",
      date: "2025-03-25 10:45 AM",
      risk: "Low",
    },
  ];
  const statusColors = {
    low: "green",
    high: "red",
    moderate: "orange",
  };

  // const selectedTnx = allTransactions.map((tnx) => tnx.pop(check));
  // console.log(selectedTnx);
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "0px 16px",
        borderRadius: "8px",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3
          style={{ fontWeight: "600", marginBottom: "8px", fontSize: "1.1em" }}
        >
          Fraud Alerts{" "}
          <span
            style={{
              color: "#FF0000",
              background: "#FFB6BA",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: "lighter",
              padding: "4px 8px",
            }}
          >
            + {5}new
          </span>
        </h3>{" "}
        <span
          style={{
            textDecoration: "underline",
            fontSize: "13px",
            cursor: "pointer",
          }}
          onClick={() => navigate("/caution")}
        >
          View All
        </span>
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
            <th style={{ padding: "8px" }}>TXN ID</th>
            <th style={{ padding: "8px" }}>User</th>
            <th style={{ padding: "8px" }}>Amount</th>
            <th style={{ padding: "8px" }}>Risk</th>
            <th style={{ padding: "8px" }}>Status</th>
            <th style={{ padding: "8px" }}></th>
          </tr>
        </thead>
        <tbody>
          {allTransactions.map((txn, index) => (
            <Body
              key={index}
              id={txn.id}
              user={txn.user}
              amount={txn.amount}
              status={txn.status}
              risk={txn.risk}
              statusColors={statusColors}
              index={index}
              setViewDetails={setViewDetails}
              setTxnDetails={setTxnDetails}
              txn={txn}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

const Body = ({
  id,
  user,
  amount,
  status,
  statusColors,
  risk,
  index,
  setViewDetails,
  setTxnDetails,
  txn,
}) => {
  const [open, setOpen] = useState();
  return (
    <tr
      style={{
        borderBottom: "1px solid #E5E7EB",
        background: index % 2 ? "#F8F9FC" : "",
      }}
    >
      <td style={{ padding: "8px" }}>{id}</td>
      <td
        style={{
          padding: "8px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div>{user}</div>
      </td>
      <td style={{ padding: "8px" }}>{amount}</td>
      <td
        style={{
          padding: "8px",
        }}
      >
        {risk}
      </td>
      <td
        style={{
          padding: "8px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        {" "}
        <span
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: statusColors[risk.toLowerCase()],
          }}
        ></span>{" "}
        {status}
      </td>
      <td style={{ padding: "8px", position: "relative" }}>
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          <svg
            width="24"
            height="20"
            viewBox="0 0 36 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            onClick={() => setOpen(!open)}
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
        {open ? (
          <div
            style={{
              position: "absolute",
              right: "0",
              minWidth: "170px",
              background: "#F7F7F7",
              height: open ? "" : "0px",
              overflow: "hidden",
              transition: "height 0.3s ease-in-out",
              zIndex: 1000,
              fontSize: "13px",
            }}
            onMouseOut={() => setOpen(false)}
            onMouseOver={() => setOpen(true)}
          >
            <p
              style={{
                borderBottom: "1px solid gray",
                padding: "4px 12px",
                cursor: "pointer",
              }}
              onClick={() => {
                setViewDetails(true);
                setTxnDetails(txn);
              }}
            >
              View Details
            </p>
            <p
              style={{
                borderBottom: "1px solid gray",
                padding: "4px 12px",
                cursor: "pointer",
              }}
            >
              Mark as Safe
            </p>
            <p
              style={{
                borderBottom: "1px solid gray",
                padding: "4px 12px",
                cursor: "pointer",
              }}
            >
              Flag as Fraud
            </p>
            <p
              style={{
                borderBottom: "1px solid gray",
                padding: "4px 12px",
                cursor: "pointer",
              }}
            >
              Convert to Dispute
            </p>
          </div>
        ) : (
          ""
        )}
      </td>
    </tr>
  );
};
