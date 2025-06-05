import { ArrowDown2, ArrowUp2, CloseCircle, Ticket } from "iconsax-react";

import TransactionHistory from "./TransactionHistory";
import { useState } from "react";
import UserTicket from "./UserTicket";

const UsersDetails = ({ open, setOpen, userDetails }) => {
  const [opentxn, setOpentxn] = useState(false);
  const [openTickets, setOpenTickets] = useState(false);
  const styles = {
    container: {
      position: "fixed",
      bottom: "10vh",
      right: "35vw",
      width: "400px",
      maxHeight: "90vh",
      zIndex: 9999,
      backgroundColor: "#f9fafb",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      overflow: "scroll",
      fontFamily: "sans-serif",
      display: "flex",
      flexDirection: "column",
      paddingBottom: "10px",
    },
    header: {
      fontSize: "20px",
      width: "75%",
      margin: "auto",
      marginBottom: "10px",
    },
    content: {
      width: "75%",
      margin: "auto",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "1rem",
      marginBottom: "10px",
      borderBottom: "1px solid #D9D9D9",
      padding: "10px 0px",
    },
    gridRow: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      fontSize: "14px",
    },
    label: {
      color: "#6b7280",
      fontSize: "13px",
    },
    readMore: {
      color: "#1A4DD9",
      cursor: "pointer",
      fontSize: "12px",
      marginTop: "4px",
    },
  };
  if (!open) return null;
  return (
    <div style={styles.container} className="scrollbar-hidden scrollbar-hide">
      <div
        style={{
          background: "none",
          border: "none",
          display: "flex",
          cursor: "pointer",
          padding: "12px 10px 10px 40px",
          borderBottom: "1px solid #D9D9D9",
          justifyContent: "space-between",
          marginBottom: "0.2rem",
        }}
      >
        <span style={{ display: "flex", gap: 2 }}>
          <Ticket size="20" color="#FFA500" variant="Bold" />{" "}
          <span>{userDetails.user_id}</span>
        </span>
        <button
          onClick={() => setOpen(false)}
          style={{
            background: "none",
            border: "none",
            display: "flex",
            cursor: "pointer",
            right: "2px",
            alignItems: "flex-end",
            justifyItems: "flex-end",
            justifyContent: "flex-end",
          }}
        >
          <CloseCircle size={20} color="#272421" />
        </button>
      </div>
      <span style={styles.header}>User Details</span>
      <div style={styles.content}>
        <div style={styles.gridRow}>
          <span style={styles.label}>User</span>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <img
              src="https://mypayledger.io/static/media/live-chat-avatar.65d12a788c4254c6b34e.png"
              alt="uimg"
              width={20}
              height={20}
              style={{ borderRadius: "50%" }}
            />
            <span>{userDetails.username}</span>
          </span>
        </div>
        <div style={styles.gridRow}>
          <span style={styles.label}>Email</span>
          <span>{userDetails.email}</span>
        </div>
        <div style={styles.gridRow}>
          <span style={styles.label}>Country</span>

          <span> {userDetails.country}</span>
        </div>

        <div style={styles.gridRow}>
          <span style={styles.label}>Phone Number</span>
          <span>{userDetails.phone}</span>
        </div>
        <div style={styles.gridRow}>
          <span style={styles.label}>Registration Source</span>
          <span>{userDetails.registrationSource}</span>
        </div>
        <div style={styles.gridRow}>
          <span style={styles.label}>Created On</span>
          <span>{userDetails.createdOn}</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          fontSize: "14px",
          maxHeight: "250px",
          width: "75%",
          margin: "auto",
          borderBottom: "1px solid #D9D9D9",
          padding: "15px 0px",
        }}
      >
        <span
          onClick={() => setOpentxn(!opentxn)}
          style={{ display: "flex", justifyContent: "space-between" }}
        >
          <span style={{ fontSize: "1.15rem", fontWeight: "bold" }}>
            Transaction History
          </span>
          {opentxn ? (
            <ArrowUp2 size={18} color={"#6b7280"} />
          ) : (
            <ArrowDown2 size={18} color={"#6b7280"} />
          )}
        </span>
        {/* 2. Transaction history drop down here */}
        {opentxn ? <TransactionHistory /> : ""}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          fontSize: "14px",
          width: "75%",
          maxHeight: "250px",
          margin: "auto",
          borderBottom: "1px solid #D9D9D9",
          padding: "15px 0px",
          marginBottom: "10px",
        }}
      >
        <span
          onClick={() => setOpenTickets(!openTickets)}
          style={{ display: "flex", justifyContent: "space-between" }}
        >
          <span style={{ fontSize: "1.15rem", fontWeight: "bold" }}>
            Tickets
          </span>
          {openTickets ? (
            <ArrowUp2 size={18} color={"#6b7280"} />
          ) : (
            <ArrowDown2 size={18} color={"#6b7280"} />
          )}
        </span>
        {/* 2. User Tickets drop down here */}
        {openTickets ? <UserTicket /> : ""}
      </div>

      {/* Action Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "2rem",
          padding: "0em 1rem",
          width: "75%",
          margin: "10px auto",
        }}
      >
        <button
          style={{
            padding: "0.5rem 1.8rem",
            border: "1px solid #980202",
            borderRadius: "20px",
            color: "#374151",
            backgroundColor: "transparent",
            cursor: "pointer",
            fontSize: "0.8rem",
          }}
        >
          Suspend User
        </button>
        <button
          style={{
            padding: "0.5rem 1.8rem",
            backgroundImage: "linear-gradient(to right, #0E2973, #1A4DD9)",
            color: "white",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer",
            fontSize: "0.8rem",
          }}
        >
          Activate User
        </button>
      </div>
    </div>
  );
};

export default UsersDetails;
