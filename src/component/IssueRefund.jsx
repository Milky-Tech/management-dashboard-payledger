import { CloseCircle } from "iconsax-react";

const IssueRefund = ({ refund, setRefund, txn }) => {
  if (!refund) return null;
  console.log(txn);
  const styles = {
    container: {
      position: "fixed",
      bottom: "15vh",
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
          onClick={() => setRefund(false)}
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
      <span style={styles.header}>Issue Refund</span>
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
        <label>Reason</label>
        <textarea
          placeholder="optional"
          style={{ padding: "5px", marginBottom: "10px" }}
        ></textarea>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "0.75rem",
          padding: "0em 1rem",
          width: "75%",
          margin: "auto",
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
          onClick={() => setRefund(false)}
        >
          Cancel
        </button>
        <button
          style={{
            padding: "0.5rem 0.5rem",
            backgroundImage: "linear-gradient(to right, #0E2973, #1A4DD9)",
            color: "white",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer",
            fontSize: "0.8rem",
          }}
        >
          Confirm Refund {txn.amount}
        </button>
      </div>
    </div>
  );
};

export default IssueRefund;
