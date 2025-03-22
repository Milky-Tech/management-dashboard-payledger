import React, { useState } from "react";

function SystemAlerts() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "Critical",
      message: "⚠ Payment system is experiencing downtime.",
      color: "#e53e3e",
    },
    {
      id: 2,
      type: "Warning",
      message: "⚠ High transaction failure rate detected.",
      color: "#f6ad55",
    },
    {
      id: 3,
      type: "Info",
      message: "ℹ System maintenance scheduled for midnight.",
      color: "#3182ce",
    },
  ]);

  // Dismiss alert
  const dismissAlert = (id) => {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ color: "#07114F", textAlign: "center" }}>System Alerts</h1>

      <section
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        {alerts.length === 0 ? (
          <p style={{ textAlign: "center", color: "#555", fontSize: "18px" }}>
            ✅ No active system alerts.
          </p>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              style={{
                backgroundColor: alert.color,
                color: "white",
                padding: "15px",
                borderRadius: "5px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>{alert.message}</span>
              <button
                onClick={() => dismissAlert(alert.id)}
                style={{
                  backgroundColor: "white",
                  color: alert.color,
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "3px",
                  cursor: "pointer",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#ddd")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "white")}
              >
                Dismiss
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default SystemAlerts;
