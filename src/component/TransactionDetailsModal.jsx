import { Ticket, CloseCircle, InfoCircle, TickCircle } from "iconsax-react";
import React from "react";

export function TransactionDetailsModal({
  open,
  setOpen,
  txnDetails,
  statusColors,
}) {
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
            className="scrollbar-hidden scrollbar-hide"
            style={{
              backgroundColor: "white",
              width: "350px",
              borderRadius: "0.5rem",
              padding: "1rem 0em",
              boxShadow:
                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              position: "relative",
              maxHeight: "95vh",
              overflow: "scroll",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "0.2rem",
                padding: "0em 1.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontWeight: "600",
                  fontSize: "1rem",
                }}
              >
                <Ticket size="20" color="#FFA500" variant="Bold" />
                #12345
              </div>
              <CloseCircle
                size="24"
                style={{ cursor: "pointer" }}
                onClick={() => setOpen(false)}
              />
            </div>
            <hr style={{ color: "#D9D9D9" }} />

            {/* Transaction Summary */}
            <div style={{ marginBottom: "1.2rem", padding: "0em 1.5rem" }}>
              <h3
                style={{
                  fontWeight: "500",
                  fontSize: "1.05rem",
                  marginBottom: "0.5rem",
                }}
              >
                Transaction Summary
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  fontSize: "0.75rem",
                  gap: 12,
                }}
              >
                <span
                  style={{ display: "flex", gap: 5, flexDirection: "column" }}
                >
                  <span style={{ color: "#6b7280" }}>Date</span>
                  <span>{txnDetails.date}</span>
                </span>
                <span
                  style={{ display: "flex", gap: 5, flexDirection: "column" }}
                >
                  <span style={{ color: "#6b7280" }}>Transaction ID</span>
                  <span>{txnDetails.id}</span>
                </span>
                <span
                  style={{ display: "flex", gap: 5, flexDirection: "column" }}
                >
                  <span style={{ color: "#6b7280" }}>Amount</span>{" "}
                  <span>{txnDetails.amount}</span>
                </span>
                <span
                  style={{ display: "flex", gap: 5, flexDirection: "column" }}
                >
                  <span style={{ color: "#6b7280" }}>Assets</span>{" "}
                  <span> {txnDetails.asset}</span>
                </span>
                <span
                  style={{ display: "flex", flexDirection: "column", gap: 5 }}
                >
                  <span style={{ color: "#6b7280" }}>Payment Method</span>
                  <span>{txnDetails.paymentMethod}</span>
                </span>
                <span
                  style={{
                    display: "flex",
                    gap: 5,
                    flexDirection: "column",
                  }}
                >
                  <span style={{ color: "#6b7280" }}>Status</span>
                  <span
                    style={{ display: "flex", alignItems: "center", gap: 5 }}
                  >
                    {" "}
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        margin: "0px",
                        borderRadius: "50%",
                        backgroundColor: statusColors[txnDetails.status],
                      }}
                    ></span>
                    <span> {txnDetails.status}</span>
                  </span>
                </span>
              </div>
            </div>
            <hr />
            {/* Customer Info */}
            <div style={{ marginBottom: "1.2rem", padding: "0em 1.5rem" }}>
              <h3
                style={{
                  fontWeight: "500",
                  fontSize: "1.05rem",
                  marginBottom: "0.5rem",
                }}
              >
                Customer Information
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 10,
                  fontSize: "0.75rem",
                }}
              >
                <span
                  style={{ display: "flex", flexDirection: "column", gap: 5 }}
                >
                  <span style={{ color: "#6b7280" }}>User</span>{" "}
                  <span
                    style={{ display: "flex", gap: 5, alignItems: "center" }}
                  >
                    <img
                      src="https://mypayledger.io/static/media/live-chat-avatar.65d12a788c4254c6b34e.png"
                      alt="uimg"
                      width={20}
                      height={20}
                    />{" "}
                    <span>{"UserName"}</span>
                  </span>
                </span>
                <span
                  style={{ display: "flex", flexDirection: "column", gap: 5 }}
                >
                  <span style={{ color: "#6b7280" }}>Email</span>
                  <span>{" name@email.com"}</span>
                </span>
                <span
                  style={{ display: "flex", flexDirection: "column", gap: 5 }}
                >
                  <span style={{ color: "#6b7280" }}>Country</span>{" "}
                  <span>Nigeria</span>
                </span>
                <span
                  style={{ display: "flex", flexDirection: "column", gap: 5 }}
                >
                  <span style={{ color: "#6b7280" }}>Transaction Source</span>
                  <span> Web</span>
                </span>
              </div>
            </div>
            <hr />

            {/* Timeline */}
            <div style={{ marginBottom: "0.7rem", padding: "0em 1.5rem" }}>
              <h3
                style={{
                  fontWeight: "500",
                  fontSize: "1.05rem",
                  marginBottom: "0.5rem",
                }}
              >
                Transaction Timeline
              </h3>

              <div
                style={{
                  fontSize: "0.7rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.7rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.7rem",
                    color: "#4b5563",
                  }}
                >
                  <InfoCircle size="16" variant="Bulk" color="#A0AEC0" />
                  <span
                    style={{ gap: 5, display: "flex", flexDirection: "column" }}
                  >
                    Payment of $50 was Initiated using Mastercard <br />
                    <span style={{ fontSize: "0.7rem" }}>
                      4/14/2025 - 11:30 AM
                    </span>
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.7rem",
                    color: "#4b5563",
                  }}
                >
                  <TickCircle size="16" variant="Bulk" color="#A0AEC0" />
                  <span
                    style={{ gap: 5, display: "flex", flexDirection: "column" }}
                  >
                    Payment Processed <br />
                    <span style={{ fontSize: "0.7rem" }}>
                      4/14/2025 - 11:30 AM
                    </span>
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.7rem",
                    color: "#dc2626",
                  }}
                >
                  <CloseCircle size="16" variant="Bulk" color="#EF4444" />
                  <span
                    style={{ gap: 5, display: "flex", flexDirection: "column" }}
                  >
                    Payment Failed <br />
                    <span style={{ fontSize: "0.7rem", color: "#6b7280" }}>
                      4/14/2025 - 11:30 AM
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "0.75rem",
                padding: "0em 1.5rem",
              }}
            >
              <button
                style={{
                  padding: "0.5rem 1rem",
                  border: "1px solid #FF0000",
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
                  backgroundImage:
                    "linear-gradient(to right, #0E2973, #1A4DD9)",
                  color: "white",
                  border: "none",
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
