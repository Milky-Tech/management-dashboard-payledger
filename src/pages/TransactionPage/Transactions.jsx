import React, { useState } from "react";

import {
  ArrowLeft2,
  ArrowRight2,
  ArrowSwapVertical,
  Filter,
  Import,
  SearchNormal1,
  TickCircle,
  CloseCircle,
  InfoCircle,
} from "iconsax-react";
import TransactionSummary from "./TransactionSummary";

const Transactions = () => {
  const [tnxCategory, setTxnCategory] = useState("New");
  const [viewDetails, setViewDetails] = useState(false);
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
      asset: "Fiat",
      status: "Success",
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
  ];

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
              New ({10})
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
              Failed ({20})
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
              Success ({50})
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
            {transactions.map((txn, index) =>
              txn.status === tnxCategory ? (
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
                />
              ) : (
                ""
              )
            )}
          </tbody>
        </table>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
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
      {/* Viewing items Details */}
      <TransactionDetailsModal open={viewDetails} setOpen={setViewDetails} />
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
}) => {
  const [open, setOpen] = useState();

  return (
    <tr key={index} style={{ borderBottom: "1px solid #E5E7EB" }}>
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
              onClick={() => setViewDetails(true)}
            >
              View Details
            </p>

            <p
              style={{
                borderBottom: "1px solid gray",
                padding: "6px 18px",
                cursor: "pointer",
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

function TransactionDetailsModal({ open, setOpen }) {
  return (
    <>
      {open && (
        <div
          style={{
            position: "fixed",
            inset: "0",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: "50",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              width: "400px",
              borderRadius: "0.75rem",
              padding: "1.5rem",
              boxShadow:
                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              position: "relative",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontWeight: "600",
                  fontSize: "1.125rem",
                }}
              >
                <InfoCircle size="20" color="#FFA500" variant="Bold" />
                #12345
              </div>
              <CloseCircle
                size="24"
                style={{ cursor: "pointer" }}
                onClick={() => setOpen(false)}
              />
            </div>

            {/* Transaction Summary */}
            <div style={{ marginBottom: "1.5rem" }}>
              <h3
                style={{
                  fontWeight: "500",
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                  color: "#4b5563",
                }}
              >
                Transaction Summary
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "0.5rem",
                  fontSize: "0.875rem",
                }}
              >
                <p>
                  <span style={{ color: "#6b7280" }}>Date:</span> 4/14/2025
                </p>
                <p>
                  <span style={{ color: "#6b7280" }}>Transaction ID:</span>{" "}
                  #TXN12345
                </p>
                <p>
                  <span style={{ color: "#6b7280" }}>Amount:</span> $50
                </p>
                <p>
                  <span style={{ color: "#6b7280" }}>Assets:</span> Fiat
                </p>
                <p>
                  <span style={{ color: "#6b7280" }}>Payment Method:</span>{" "}
                  Mastercard
                </p>
                <p>
                  <span style={{ color: "#6b7280" }}>Status:</span>{" "}
                  <span style={{ color: "#dc2626", fontWeight: "500" }}>
                    ● Failed
                  </span>
                </p>
              </div>
            </div>

            {/* Customer Info */}
            <div style={{ marginBottom: "1.5rem" }}>
              <h3
                style={{
                  fontWeight: "500",
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                  color: "#4b5563",
                }}
              >
                Customer Information
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "0.5rem",
                  fontSize: "0.875rem",
                }}
              >
                <p>
                  <span style={{ color: "#6b7280" }}>User:</span> UserName
                </p>
                <p>
                  <span style={{ color: "#6b7280" }}>Email:</span>{" "}
                  name@email.com
                </p>
                <p>
                  <span style={{ color: "#6b7280" }}>Country:</span> Nigeria
                </p>
                <p>
                  <span style={{ color: "#6b7280" }}>Transaction Source:</span>{" "}
                  Web
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div style={{ marginBottom: "1.5rem" }}>
              <h3
                style={{
                  fontWeight: "500",
                  fontSize: "0.875rem",
                  marginBottom: "0.5rem",
                  color: "#4b5563",
                }}
              >
                Transaction Timeline
              </h3>
              <ul
                style={{
                  fontSize: "0.875rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    color: "#4b5563",
                  }}
                >
                  <InfoCircle size="16" variant="Bulk" color="#A0AEC0" />
                  <span>
                    Payment of $50 was Initiated using Mastercard <br />
                    <span style={{ fontSize: "0.75rem" }}>
                      4/14/2025 - 11:30 AM
                    </span>
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    color: "#4b5563",
                  }}
                >
                  <TickCircle size="16" variant="Bulk" color="#A0AEC0" />
                  <span>
                    Payment Processed <br />
                    <span style={{ fontSize: "0.75rem" }}>
                      4/14/2025 - 11:30 AM
                    </span>
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    color: "#dc2626",
                  }}
                >
                  <CloseCircle size="16" variant="Bulk" color="#EF4444" />
                  <span>
                    Payment Failed <br />
                    <span style={{ fontSize: "0.75rem", color: "#6b7280" }}>
                      4/14/2025 - 11:30 AM
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            {/* Actions */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "0.75rem",
              }}
            >
              <button
                style={{
                  padding: "0.5rem 1rem",
                  border: "1px solid #d1d5db",
                  borderRadius: "0.375rem",
                  color: "#374151",
                  backgroundColor: "transparent",
                  cursor: "pointer",
                }}
              >
                Reject Dispute
              </button>
              <button
                style={{
                  padding: "0.5rem 1rem",
                  backgroundColor: "#2563eb",
                  color: "white",
                  borderRadius: "0.375rem",
                  cursor: "pointer",
                }}
              >
                Accept Dispute
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Transactions;
