import React, { useState } from "react";
import { CloseCircle, SearchNormal1, Ticket } from "iconsax-react";

const TicketForm = ({ onClose, setTicketCreated }) => {
  const [priority, setPriority] = useState("");
  const priorityColor =
    (priority === "High" && "#FFB6BA") ||
    (priority === "Medium" && "#f3e5c3") ||
    (priority === "Normal" && "#D0F3C3");
  const styles = {
    popupContainer: {
      position: "fixed",
      overflow: "scroll",
      bottom: "20px",
      right: "360px",
      width: "400px",
      maxHeight: "95vh",
      background: "#ffffff",
      borderRadius: "5px",
      boxShadow: "0 12px 24px rgba(0,0,0,0.1)",
      border: "1px solid #eaeaea",
      zIndex: 1000,
      fontFamily: "'Segoe UI', sans-serif",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "13px",
      borderBottom: "1px solid #f0f0f0",
    },
    title: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontWeight: "500",
      fontSize: "1.05rem",
      marginBottom: "0.5rem",
    },
    titleText: {
      color: "#1d1d1f",
    },
    closeButton: {
      background: "none",
      border: "none",
      cursor: "pointer",
    },
    content: {
      padding: "0px 16px",
      borderBottom: "1px solid #f0f0f0",
    },
    section: {
      marginBottom: "16px",
      width: "90%",
    },
    sectionTitle: {
      fontWeight: "500",
      fontSize: "1.05rem",
      marginBottom: "0.5rem",
      color: "#667085",
    },
    inputRounded: {
      width: "100%",
      padding: "10px 32px",
      border: "1px solid #dcdcdc",
      borderRadius: "10px",
      marginBottom: "8px",
      fontSize: "13px",
      outline: "none",
    },
    input: {
      width: "100%",
      padding: "10px 14px",
      border: "1px solid #dcdcdc",
      borderRadius: "10px",
      marginBottom: "8px",
      fontSize: "13px",
      outline: "none",
    },
    textarea: {
      width: "100%",
      padding: "10px 14px",
      border: "1px solid #dcdcdc",
      borderRadius: "10px",
      fontSize: "13px",
      resize: "none",
      outline: "none",
    },
    priorityGroup: {
      marginBottom: "12px",
    },
    label: {
      fontSize: "13px",
      fontWeight: 500,
      marginBottom: "6px",
      display: "block",
      color: "#333",
    },
    priorityOptions: {
      display: "flex",
      justifyContent: "space-between",
      gap: "8px",
    },
    priorityButton: {
      flex: 1,
      padding: "8px 0",
      fontSize: "12px",
      borderRadius: "8px",
      border: "1px solid #dcdcdc",
      background: "#f9f9f9",
      color: "#444",
      cursor: "pointer",
    },
    activePriority: {
      background: priorityColor,
      color: "#fff",
      border: "1px solid #1A4DD9",
    },
    createButton: {
      width: "100%",
      padding: "12px",
      background: "linear-gradient(to left, #1A4DD9, #0E2973)",
      color: "#fff",
      border: "none",
      borderRadius: "24px",
      fontWeight: 600,
      fontSize: "14px",
      marginBottom: "10px",
      cursor: "pointer",
    },
  };

  return (
    <div
      style={styles.popupContainer}
      className="scrollbar-hidden scrollbar-hide"
    >
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.title}>
          <Ticket size={18} color="#F9AD05" variant="Bold" />
          <span style={styles.titleText}>Create New Ticket</span>
        </div>
        <button onClick={onClose} style={styles.closeButton}>
          <CloseCircle size={18} color="#1d1d1f" />
        </button>
      </div>

      {/* Content */}
      <div>
        {/* User Info Section */}
        <div style={styles.content}>
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>User Information Section</h4>
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              {" "}
              <label>Full Name</label>{" "}
              <div
                style={{
                  position: "relative",
                  width: "90%",
                  alignItems: "center",
                }}
              >
                {/* Search Icon - Positioned Inside Input (Left) */}
                <SearchNormal1
                  size={18}
                  style={{
                    position: "absolute",
                    left: "12px",
                    paddingTop: "8px",
                  }}
                  color="#797979"
                />{" "}
                <input
                  placeholder="Search user.."
                  style={styles.inputRounded}
                />
              </div>
            </span>
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              <label>Email</label>
              <input placeholder="Email" type="email" style={styles.input} />
            </span>
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              <label>Transaction ID</label>
              <input placeholder="Transaction ID" style={styles.input} />
            </span>
          </div>
        </div>

        {/* Ticket Details Section */}
        <div style={styles.content}>
          <div style={styles.section}>
            <h4 style={styles.sectionTitle}>Ticket Details Section</h4>
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              <label>Issue Type</label>

              <select style={styles.input}>
                <option></option>
                <option>Payment</option>
                <option>Technical</option>
                <option>Account</option>
              </select>
            </span>

            <div style={styles.priorityGroup}>
              <label style={styles.label}>Priority</label>
              <div style={styles.priorityOptions}>
                {["High", "Medium", "Normal"].map((level) => (
                  <button
                    key={level}
                    onClick={() => setPriority(level)}
                    style={{
                      ...styles.priorityButton,
                      ...(priority === level ? styles.activePriority : {}),
                    }}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              <label>Add Description</label>
              <textarea rows={3} style={styles.textarea}></textarea>
            </span>
          </div>

          {/* Create Button */}
          <button
            style={styles.createButton}
            onClick={() => {
              onClose();
              setTicketCreated(true);
            }}
          >
            Create Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketForm;
