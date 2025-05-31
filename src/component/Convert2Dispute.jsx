import { useState } from "react";
import { CloseCircle } from "iconsax-react";

const Convert2Dispute = ({ dispute, set2Dispute, txn }) => {
  const [showFullComplaint, setShowFullComplaint] = useState(false);

  if (!dispute) return null;

  const complaint =
    "Help, my billing is not going and I have tried it again and again but it keeps failing after deduction. I have contacted the support team and no solution yet. Kindly assist to resolve this matter immediately.";

  const styles = {
    container: {
      position: "fixed",
      bottom: "10vh",
      right: "35vw",
      width: "360px",
      zIndex: 9999,
      backgroundColor: "#f9fafb",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      overflow: "hidden",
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

  return (
    <div style={styles.container}>
      <div
        style={{
          background: "none",
          border: "none",
          display: "flex",
          cursor: "pointer",
          padding: "5px",
          justifyContent: "flex-end",
        }}
      >
        <button
          onClick={() => set2Dispute(false)}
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
      <span style={styles.header}>Convert to dispute</span>
      <div style={styles.content}>
        <div style={styles.gridRow}>
          <span style={styles.label}>Ticket ID</span>
          <span>#123456</span>
        </div>
        <div style={styles.gridRow}>
          <span style={styles.label}>Transaction ID</span>
          <span>{txn.id}</span>
        </div>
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
            {txn.username}
          </span>
        </div>

        <div style={styles.gridRow}>
          <span style={styles.label}>Email</span>
          <span>{txn.email}</span>
        </div>
        <div style={styles.gridRow}>
          <span style={styles.label}>Amount</span>
          <span>{txn.amount}</span>
        </div>
        <div style={styles.gridRow}>
          <span style={styles.label}>Date</span>
          <span>{txn.date}</span>
        </div>
      </div>

      {/* Complaint Section with Read More */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          fontSize: "14px",
          width: "75%",
          margin: "auto",
        }}
      >
        <span style={styles.label}>Complaint</span>
        <span>
          {showFullComplaint ? complaint : `${complaint.slice(0, 80)}...`}
          <span
            onClick={() => setShowFullComplaint((prev) => !prev)}
            style={styles.readMore}
          >
            {showFullComplaint ? " Show Less" : " Read More"}
          </span>
        </span>
      </div>

      {/* Reason for conversion */}
      <div
        style={{
          width: "75%",
          margin: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          padding: "10px 0px",
        }}
      >
        <label>Reason for conversion</label>
        <textarea
          placeholder="optional"
          style={{ padding: "5px", marginBottom: "10px" }}
        ></textarea>
      </div>

      {/* Action Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "0.75rem",
          padding: "0em 1rem",
          width: "75%",
          margin: "10px auto",
        }}
      >
        <button
          style={{
            padding: "0.5rem 1.2rem",
            border: "1px solid #11328A",
            borderRadius: "20px",
            color: "#374151",
            backgroundColor: "transparent",
            cursor: "pointer",
            fontSize: "0.8rem",
          }}
          onClick={() => set2Dispute(false)}
        >
          Cancel
        </button>
        <button
          style={{
            padding: "0.5rem 1rem",
            backgroundImage: "linear-gradient(to right, #0E2973, #1A4DD9)",
            color: "white",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer",
            fontSize: "0.8rem",
          }}
        >
          Convert
        </button>
      </div>
    </div>
  );
};

export default Convert2Dispute;
