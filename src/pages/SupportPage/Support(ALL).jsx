import React, { useState } from "react";

import {
  AddSquare,
  ArrowSwapVertical,
  Filter,
  SearchNormal1,
} from "iconsax-react";
import { TransactionDetailsModal } from "../../component/TransactionDetailsModal";
import SupportSummary from "./SupportSummary";

const SupportAll = () => {
  const [tnxCategory, setTxnCategory] = useState("Pending");
  const [viewDetails, setViewDetails] = useState(false);
  const [txnDetails, setTxnDetails] = useState({});
  const allTransactions = [
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Billing",
      source: "Chatbot",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "High",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "General",
      source: "Chatbot",
      status: "In review",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Medium",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "General",
      source: "Email",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Normal",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Technical",
      source: "Manual Entry",
      status: "In review",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Normal",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Dispute",
      source: "Manual Entry",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Medium",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Technical",
      source: "Email",
      status: "Pending",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "High",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "General",
      source: "Chatbot",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "High",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Dispute",
      source: "Chatbot",
      status: "Pending",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "High",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Billing",
      source: "Email",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Medium",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "General",
      source: "Chatbot",
      status: "Pending",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Normal",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Technical",
      source: "Chatbot",
      status: "Pending",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Normal",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Technical",
      source: "Manual Entry",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Normal",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Dispute",
      source: "Chatbot",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Medium",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Technical",
      source: "Email",
      status: "In review",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Normal",
    },
    {
      id: "#41932",
      user: "Username",
      email: "name@email.com",
      issueType: "General",
      source: "Email",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "High",
    },
    {
      id: "#12345",
      user: "Username",
      email: "name@email.com",
      issueType: "Billing",
      source: "Chatbot",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "High",
    },
    {
      id: "#2835",
      user: "Username",
      email: "name@email.com",
      issueType: "Dispute",
      source: "Manual Entry",
      status: "Resolved",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "Normal",
    },
    {
      id: "#45785",
      user: "Username",
      email: "name@email.com",
      issueType: "General",
      source: "Chatbot",
      status: "Pending",
      description: "Hey, I need help with getting my account recieving details",
      date: "25/03/25 10:45 AM",
      priority: "High",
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
    (txn) => tnxCategory === "Pending" || txn.status === tnxCategory
  );

  const transactions = catFilteredTnx.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage
  );

  const statusColors = {
    Resolved: "green",
    Pending: "red",
    "In review": "orange",
  };

  return (
    <div
      style={{
        backgroundColor: "#f7f7f7",
        padding: "0px 24px",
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
          Support Tickets / All
        </h3>{" "}
        <button
          style={{
            background: "white",
            padding: "10px",
            border: "1px dashed #100768",
            display: "flex",
            borderRadius: "0.5em",
            alignItems: "center",
            gap: 5,
            color: "#100768",
          }}
        >
          <AddSquare size={20} color="#100768" /> <span>Add Ticket</span>
        </button>
      </div>

      <SupportSummary />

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
                background: tnxCategory === "Pending" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("Pending")}
            >
              New ({allTransactions.length})
            </button>{" "}
            <button
              style={{
                border: "0px",
                padding: "5px",
                borderRadius: "10px",
                background: tnxCategory === "In review" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("In review")}
            >
              In Progress (
              {
                allTransactions.filter((tnx) => tnx.status === "In review")
                  .length
              }
              )
            </button>{" "}
            <button
              style={{
                border: "0px",
                padding: "5px",
                borderRadius: "10px",
                background: tnxCategory === "Resolved" ? "white" : "#EAEEF4",
              }}
              onClick={() => setTxnCategory("Resolved")}
            >
              Closed (
              {
                allTransactions.filter((tnx) => tnx.status === "Resolved")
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
              <th style={{ padding: "8px" }}>Ticket ID</th>
              <th style={{ padding: "8px" }}>User</th>
              <th style={{ padding: "8px" }}>Issue Type</th>
              <th style={{ padding: "8px" }}>Submission Source</th>
              <th style={{ padding: "8px" }}>Description</th>
              <th style={{ padding: "8px" }}>Status</th>
              <th style={{ padding: "8px" }}>Priority</th>
              <th style={{ padding: "8px" }}>Created</th>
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
    </div>
  );
};

const Body = ({
  id,
  user,
  email,
  status,
  statusColors,
  date,
  index,
  asset,
  paymentMethod,
  setViewDetails,
  setTxnDetails,
  txn,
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
      <td style={{ padding: "8px" }}>{txn.issueType}</td>
      <td style={{ padding: "8px" }}>{txn.source}</td>
      <td style={{ padding: "8px" }}>
        {txn.description?.split("").slice(0, 14).join("")}...
      </td>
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
      <td style={{ padding: "8px" }}>{txn.priority}</td>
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
        {status === "Resolved" ? (
          ""
        ) : (
          <>
            {" "}
            {open && txn.issueType === "Billing" && (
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
                    padding: "4px 18px",
                    gap: 2,
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    setViewDetails(true);
                    setTxnDetails(txn);
                  }}
                >
                  Issue Refund
                </p>
              </div>
            )}
            {open && txn.issueType === "General" && (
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
                    padding: "4px 18px",
                    gap: 2,
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    setViewDetails(true);
                    setTxnDetails(txn);
                  }}
                >
                  Respond
                </p>

                <p
                  style={{
                    borderBottom: "1px solid gray",
                    padding: "4px 18px",
                    cursor: "pointer",
                  }}
                >
                  Add Note
                </p>
                <p
                  style={{
                    padding: "4px 18px",
                    cursor: "pointer",
                  }}
                >
                  Close /Resolve
                </p>
              </div>
            )}
            {open && txn.issueType === "Technical" && (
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
                    padding: "4px 18px",
                    gap: 2,
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    setViewDetails(true);
                    setTxnDetails(txn);
                  }}
                >
                  Assign Developer
                </p>
              </div>
            )}
            {open && txn.issueType === "Dispute" && (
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
                    padding: "4px 10px",
                    gap: 2,
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    setViewDetails(true);
                    setTxnDetails(txn);
                  }}
                >
                  Approve / Reject Dispute
                </p>
                <p
                  style={{
                    padding: "4px 10px",
                    cursor: "pointer",
                  }}
                >
                  View Linked Transaction
                </p>
              </div>
            )}
          </>
        )}
      </td>
    </tr>
  );
};

export default SupportAll;
