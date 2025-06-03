import { CloseCircle } from "iconsax-react";
import React from "react";

const ReAssign = ({ assign, setAssign }) => {
  const styles = {
    container: {
      position: "fixed",
      bottom: "40vh",
      right: "25vw",
      width: "600px",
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
      marginBottom: "5px",
    },
  };

  if (!assign) return null;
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
          onClick={() => setAssign(false)}
          style={{
            background: "none",
            border: "none",
            display: "flex",
            cursor: "pointer",
            right: "2px",
            justifyContent: "flex-end",
          }}
        >
          <CloseCircle size={20} color="#272421" />
        </button>
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <p style={{ fontWeight: "bolder" }}>
          Ticket {"#123456"} will be assigned to the Engineer
        </p>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "0.75rem",
          padding: "0em 1rem",
          width: "75%",
          margin: "10px auto",
        }}
      >
        <button
          style={{
            padding: "0.5rem 2.5rem",
            border: "1px solid #11328A",
            borderRadius: "20px",
            color: "#374151",
            backgroundColor: "transparent",
            cursor: "pointer",
            fontSize: "0.8rem",
          }}
          onClick={() => setAssign(false)}
        >
          Cancel
        </button>
        <button
          style={{
            padding: "0.5rem 2.5rem",
            backgroundImage: "linear-gradient(to right, #0E2973, #1A4DD9)",
            color: "white",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer",
            fontSize: "0.8rem",
          }}
        >
          Reassign
        </button>
      </div>
    </div>
  );
};

export default ReAssign;
