import { CloseCircle } from "iconsax-react";
import { Link } from "react-router-dom";

export default function TicketCreated({
  onClose,
  ticketCreated,
  onCreateNew,
  onResolve,
  setTicketForm,
}) {
  const overlayStyle = {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 50,
  };

  const modalStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    position: "relative",
  };

  const closeBtnStyle = {
    position: "absolute",
    top: "16px",
    right: "16px",
    fontSize: "18px",
    cursor: "pointer",
    border: "none",
    background: "none",
  };

  const iconWrapperStyle = {
    borderRadius: "9999px",
    justifyContent: "center",
    alignItems: "center",
  };

  const titleStyle = {
    textAlign: "center",
    fontSize: "18px",
    fontWeight: 700,
    marginBottom: "5px",
  };

  const descriptionStyle = {
    textAlign: "center",
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "20px",
  };

  const linkStyle = {
    color: "#100768",
    textDecoration: "underline",
  };

  if (!ticketCreated) return null;
  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        {/* Close button */}
        <CloseCircle onClick={() => onClose(false)} style={closeBtnStyle} />

        {/* Icon */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={iconWrapperStyle}>
            <img
              src="/successful.png"
              alt="successful"
              width={220}
              height={160}
            />
          </div>
        </div>

        {/* Message */}
        <h2 style={titleStyle}>
          Your Ticket has been <br /> successfully created
        </h2>

        {/* Description */}
        <p style={descriptionStyle}>
          You can track and manage this ticket in the <br />
          <Link to="/support" style={linkStyle}>
            Support Ticket Dashboard.
          </Link>
        </p>
        {/* {Actions } */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.75rem",
            padding: "0em 1rem",
          }}
        >
          <button
            style={{
              padding: "0.5rem 0.8rem",
              border: "1px solid #11328A",
              borderRadius: "20px",
              color: "#374151",
              backgroundColor: "transparent",
              cursor: "pointer",
              fontSize: "0.8rem",
            }}
            onClick={() => {
              setTicketForm(true);
              onClose(false);
            }}
          >
            Create new ticket
          </button>
          <button
            style={{
              padding: "0.5rem 1.2rem",
              backgroundImage: "linear-gradient(to right, #0E2973, #1A4DD9)",
              color: "white",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
              fontSize: "0.8rem",
            }}
          >
            Resolve ticket
          </button>
        </div>
      </div>
    </div>
  );
}
