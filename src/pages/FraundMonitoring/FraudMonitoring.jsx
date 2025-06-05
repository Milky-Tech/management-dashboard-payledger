import React, { useState } from "react";

import {
  ArrowSwapVertical,
  Filter,
  Import,
  SearchNormal1,
} from "iconsax-react";

import Actions from "./Actions";
import FraudSummary from "./FraudSummary";
import { TransactionDetailsModal } from "../../component/TransactionDetailsModal";
import IssueRefund from "../../component/IssueRefund";
import Convert2Dispute from "../../component/Convert2Dispute";

const FraudMonitoring = () => {
  const [txnCategory, setTxnCategory] = useState("All");
  const [viewDetails, setViewDetails] = useState(false);
  const [txnDetails, setTxnDetails] = useState({});
  const [refund, setRefund] = useState(false);
  const [dispute, set2Dispute] = useState(false);
  const allTransactions = [
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Safe",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
      riskScore: "High",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Under Review",
      riskScore: "Low",
      flagReason: "Unsual IP",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Safe",
      flagReason: "Blacklisted User",
      riskScore: "High",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Safe",
      riskScore: "Medium",
      flagReason: "New device for...",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Under Review",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      riskScore: "Medium",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Safe",
      flagReason: "Blacklisted User",
      paymentMethod: "Visa",
      riskScore: "Low",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Moved to dispute",
      flagReason: "Unsual Ip",
      paymentMethod: "Visa",
      riskScore: "Medium",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Under Review",
      paymentMethod: "Visa",
      riskScore: "High",
      flagReason: "Multiple Entries",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Flagged",
      riskScore: "High",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Safe",
      riskScore: "Low",
      flagReason: "Unusual IP",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Moved to dispute",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      riskScore: "High",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Safe",
      riskScore: "Medium",
      flagReason: "Blacklisted User",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Safe",
      riskScore: "Low",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Fiat",
      status: "Under Review",
      riskScore: "Medium",
      flagReason: "Multiple Entries",
      paymentMethod: "MasterCard",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Flagged",
      riskScore: "Medium",
      flagReason: "Blacklisted User",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Flagged",
      riskScore: "Low",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Safe",
      riskScore: "Low",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Moved to dispute",
      riskScore: "Medium",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Flagged",
      flagReason: "Multiple Entries",
      riskScore: "High",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Flagged",
      riskScore: "High",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Moved to dispute",
      flagReason: "Unsual IP",
      riskScore: "High",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Flagged",
      riskScore: "High",
      flagReason: "Unsual IP",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN4192",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Flagged",
      paymentMethod: "Visa",
      riskScore: "Medium",
      flagReason: "Blacklisted User",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Flagged",
      riskScore: "Low",
      flagReason: "Unusual IP",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Under Review",
      riskScore: "High",
      flagReason: "Multiple Entries",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Flagged",
      riskScore: "High",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
  ];

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [selectAll, setSelectAll] = useState(false);
  const rowsPerPage = 10;

  const filteredTransactions = allTransactions.filter((txn) =>
    txn.id.includes(search)
  );
  const catFilteredTnx = filteredTransactions.filter(
    (txn) => txnCategory === "All" || txn.status === txnCategory
  );

  const transactions = catFilteredTnx.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage
  );

  const statusColors = {
    Safe: "green",
    Flagged: "red",
    "Under Review": "orange",
    "Moved to dispute": "#7B61FF",
  };

  return (
    <div
      style={{
        backgroundColor: "#f7f7f7",
        padding: "0px 24px",
        margin: "5px 0px",
        fontSize: "14px",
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
          style={{ fontWeight: "600", marginBottom: "8px", fontSize: "1.5em" }}
        >
          Fraud Monitoring
        </h3>{" "}
        <button
          style={{
            background: "white",
            padding: "10px",
            border: "1px solid #f7f7f7",
            display: "flex",
            alignItems: "center",
            gap: 5,
          }}
        >
          <Import size={20} /> <span>Export Report</span>
        </button>
      </div>

      <FraudSummary />

      <div
        style={{
          background: "white",
          padding: "10px 15px",
          borderRadius: "10px",
          marginTop: "5px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            margin: "10px 0px",
            borderRadius: "20px",
          }}
        >
          <div
            style={{
              background: "#EAEEF4",
              padding: "2px",
              borderRadius: "10px",
              width: "36%",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <button
              style={{
                border: "0px",
                padding: "5px 10px",
                borderRadius: "10px",
                background: txnCategory === "All" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("All")}
            >
              All ({allTransactions.length})
            </button>{" "}
            <button
              style={{
                border: "0px",
                padding: "5px",
                borderRadius: "10px",
                background: txnCategory === "Safe" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("Safe")}
            >
              Safe (
              {allTransactions.filter((txn) => txn.status === "Safe").length})
            </button>{" "}
            <button
              style={{
                border: "0px",
                padding: "5px",
                borderRadius: "10px",
                background: txnCategory === "Flagged" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("Flagged")}
            >
              Flagged (
              {allTransactions.filter((txn) => txn.status === "Flagged").length}
              )
            </button>
            <button
              style={{
                border: "0px",
                padding: "5px",
                borderRadius: "10px",
                background:
                  txnCategory === "Under Review" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("Under Review")}
            >
              Under Review (
              {
                allTransactions.filter((txn) => txn.status === "Under Review")
                  .length
              }
              )
            </button>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              justifyContent: "space-between",
              marginBottom: "10px",
              width: "55%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #ddd",
                borderRadius: "25px",
                padding: "8px 15px",
                width: "55%",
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

            <div
              style={{
                padding: "10px 12px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Filter size={16} /> Filter
            </div>
            <div
              style={{
                padding: "10px 12px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                display: "flex",
                alignItems: "center",
              }}
            >
              <ArrowSwapVertical size={16} /> Sort by
            </div>
          </div>
        </div>
        <table
          style={{
            width: "100%",
            textAlign: "left",
            borderCollapse: "collapse",
            fontSize: "0.85rem",
          }}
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
              <th style={{ padding: "8px" }}>Flagged Reason</th>
              <th style={{ padding: "8px" }}>Status</th>
              <th style={{ padding: "8px" }}>Risk Score</th>
              <th style={{ padding: "8px" }}>Date</th>
              <th style={{ padding: "8px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn, index) => (
              <Body
                key={index}
                id={txn.id}
                username={txn.user}
                email={txn.email}
                status={txn.status}
                amount={txn.amount}
                flagReason={txn.flagReason}
                riskScore={txn.riskScore}
                date={txn.date}
                statusColors={statusColors}
                index={index}
                setViewDetails={setViewDetails}
                setTxnDetails={setTxnDetails}
                txn={txn}
              />
            ))}
          </tbody>
        </table>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            marginTop: "2em",
          }}
        >
          <span
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            <button
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
              style={{
                background: "none",
                border: "1px #667085 solid",
                cursor: "pointer",
                padding: "9px 15px",
                borderRadius: "0.3rem",
              }}
            >
              Previous
            </button>
            <button
              disabled={(page + 1) * rowsPerPage >= filteredTransactions.length}
              onClick={() => setPage(page + 1)}
              style={{
                background: "none",
                border: "1px #667085 solid",
                cursor: "pointer",
                padding: "9px 15px",
                borderRadius: "0.3rem",
              }}
            >
              Next
            </button>
          </span>
        </div>
      </div>
      {/* Viewing items Details */}
      <TransactionDetailsModal
        open={viewDetails}
        setOpen={setViewDetails}
        txnDetails={txnDetails}
        statusColors={statusColors}
      />
      <IssueRefund refund={refund} setRefund={setRefund} txn={txnDetails} />
      <Convert2Dispute
        dispute={dispute}
        set2Dispute={set2Dispute}
        txn={txnDetails}
      />
    </div>
  );
};

const Body = ({
  id,
  txn,
  username,
  email,
  status,
  amount,
  flagReason,
  riskScore,
  date,
  statusColors,
  index,
  setViewDetails,
  setTxnDetails,
}) => {
  const [open, setOpen] = useState();

  return (
    <tr
      style={{
        borderBottom: "1px solid #E5E7EB",
        background: index % 2 ? "#F8F9FC" : "",
      }}
    >
      <td style={{ padding: "8px" }}>
        <input type="checkbox" />
      </td>
      <td style={{ padding: "8px" }}>{id}</td>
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
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "50%",
          }}
        />
        <div>
          {username}
          <div style={{ fontSize: "12px", color: "#6b7280" }}>{email}</div>
        </div>
      </td>
      <td style={{ padding: "8px" }}>{amount}</td>
      <td style={{ padding: "8px" }}>{flagReason}</td>
      <td style={{ padding: "8px" }}>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: statusColors[status],
            }}
          ></span>
          {status}
        </span>
      </td>
      <td style={{ padding: "8px" }}>{riskScore}</td>
      <td style={{ padding: "8px" }}>{date}</td>
      <td style={{ padding: "8px" }}>
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 36 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            onClick={() => setOpen(!open)}
          >
            <rect width="36" height="40" fill="white" />
            <path
              d="M16.332 25.8333C16.332 26.75 17.082 27.5 17.9987 27.5C18.9154 27.5 19.6654 26.75 19.6654 25.8333C19.6654 24.9167 18.9154 24.1667 17.9987 24.1667C17.082 24.1667 16.332 24.9167 16.332 25.8333Z"
              fill="#090908"
            />
            <path
              d="M16.332 14.1667C16.332 15.0834 17.082 15.8334 17.9987 15.8334C18.9154 15.8334 19.6654 15.0834 19.6654 14.1667C19.6654 13.25 18.9154 12.5 17.9987 12.5C17.082 12.5 16.332 13.25 16.332 14.1667Z"
              fill="#090909"
            />
            <path
              d="M16.332 20C16.332 20.9166 17.082 21.6666 17.9987 21.6666C18.9154 21.6666 19.6654 20.9166 19.6654 20C19.6654 19.0833 18.9154 18.3333 17.9987 18.3333C17.082 18.3333 16.332 19.0833 16.332 20Z"
              fill="#272421"
            />
          </svg>
        </button>

        <Actions
          open={open}
          setOpen={setOpen}
          setTxnDetails={setTxnDetails}
          txn={txn}
          setViewDetails={setViewDetails}
        />
      </td>
    </tr>
  );
};

export default FraudMonitoring;
