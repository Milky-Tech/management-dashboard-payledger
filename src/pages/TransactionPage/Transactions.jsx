import React, { useState } from "react";

import {
  ArrowSwapVertical,
  Filter,
  Import,
  SearchNormal1,
} from "iconsax-react";
import TransactionSummary from "./TransactionSummary";
import { TransactionDetailsModal } from "../../component/TransactionDetailsModal";
import IssueRefund from "../../component/IssueRefund";
import Convert2Dispute from "../../component/Convert2Dispute";

const Transactions = () => {
  const [tnxCategory, setTxnCategory] = useState("New");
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
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Pending",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Pending",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Pending",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Failed",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Fiat",
      status: "Pending",
      paymentMethod: "MasterCard",
      date: "25/03/25 10:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Failed",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Failed",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Failed",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Failed",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Success",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Failed",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN4192",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Failed",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Failed",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Pending",
      paymentMethod: "Visa",
      date: "25/03/25 11:45 AM",
    },
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      asset: "Crypto",
      status: "Failed",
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
    (txn) => tnxCategory === "New" || txn.status === tnxCategory
  );

  const transactions = catFilteredTnx.slice(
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
        backgroundColor: "#f7f7f7",
        padding: "0px 24px",
        margin: "5px 0px",
        // backgroundColor: "#f3f4f6",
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
          Transactions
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

      <TransactionSummary />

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
              width: "30%",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <button
              style={{
                border: "0px",
                padding: "5px 10px",
                borderRadius: "10px",
                background: tnxCategory === "New" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("New")}
            >
              New ({allTransactions.length})
            </button>{" "}
            <button
              style={{
                border: "0px",
                padding: "5px",
                borderRadius: "10px",
                background: tnxCategory === "Failed" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("Failed")}
            >
              Failed (
              {allTransactions.filter((tnx) => tnx.status === "Failed").length})
            </button>{" "}
            <button
              style={{
                border: "0px",
                padding: "5px",
                borderRadius: "10px",
                background: tnxCategory === "Success" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("Success")}
            >
              Success (
              {allTransactions.filter((tnx) => tnx.status === "Success").length}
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
              <th style={{ padding: "8px" }}>Assets</th>
              <th style={{ padding: "8px" }}>Status</th>
              <th style={{ padding: "8px" }}>Payment Methods</th>
              <th style={{ padding: "8px" }}>Date/Time</th>
              <th style={{ padding: "8px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn, index) => (
              <Body
                key={index}
                id={txn.id}
                email={txn.email}
                user={txn.user}
                amount={txn.amount}
                status={txn.status}
                date={txn.date}
                statusColors={statusColors}
                asset={txn.asset}
                paymentMethod={txn.paymentMethod}
                index={index}
                setViewDetails={setViewDetails}
                setTxnDetails={setTxnDetails}
                txn={txn}
                setRefund={setRefund}
                set2Dispute={set2Dispute}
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
  user,
  email,
  amount,
  status,
  statusColors,
  date,
  index,
  asset,
  paymentMethod,
  setViewDetails,
  setTxnDetails,
  setRefund,
  txn,
  set2Dispute,
}) => {
  const [open, setOpen] = useState();

  return (
    <tr
      key={index}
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
          {user}
          <div style={{ fontSize: "12px", color: "#6b7280" }}>{email}</div>
        </div>
      </td>
      <td style={{ padding: "8px" }}>{amount}</td>
      <td style={{ padding: "8px" }}>{asset}</td>
      <td
        style={{
          padding: "0px 8px 8px 8px",
          gap: "8px",
        }}
      >
        <span
          style={{
            display: "flex",
            alignContent: "center",
            alignItems: "center",
            gap: "8px",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              margin: "0px",
              borderRadius: "50%",
              backgroundColor: statusColors[status],
            }}
          ></span>
          {status}
        </span>
      </td>
      <td style={{ padding: "8px" }}>{paymentMethod}</td>
      <td style={{ padding: "8px" }}>{date}</td>
      <td style={{ padding: "8px", position: "relative" }}>
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          <svg
            width="20"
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
                padding: "6px 18px",
                gap: 2,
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
                padding: "6px 18px",
                cursor: "pointer",
              }}
              onClick={() => {
                setRefund(true);
                setTxnDetails(txn);
              }}
            >
              Refund Transaction
            </p>
            <p
              style={{
                borderBottom: "1px solid gray",
                padding: "6px 18px",
                cursor: "pointer",
              }}
              onClick={() => {
                set2Dispute(true);
                setTxnDetails(txn);
              }}
            >
              Raise Dispute
            </p>
            <p
              style={{
                borderBottom: "1px solid gray",
                padding: "6px 18px",
                cursor: "pointer",
              }}
            >
              Retry Transaction
            </p>
            <p
              style={{
                borderBottom: "1px solid gray",
                padding: "6px 18px",
                cursor: "pointer",
              }}
            >
              Flag as Suspicious
            </p>
          </div>
        ) : (
          ""
        )}
      </td>
    </tr>
  );
};

export default Transactions;
