import React from "react";
import NavBar from "../component/NavBar";
import { Outlet } from "react-router-dom";

const CSAdminDashboard = () => {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <NavBar />

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Top Bar */}
        <header
          style={{
            backgroundColor: "white",
            padding: "15px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h1 style={{ fontSize: "18px", fontWeight: "bold" }}>
            Customer Support Admin
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              style={{
                padding: "8px 15px",
                backgroundColor: "#3182ce",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#2b6cb0")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#3182ce")}
            >
              New Task
            </button>
            <div style={{ position: "relative" }}>
              <button
                style={{
                  backgroundColor: "#e2e8f0",
                  padding: "8px 12px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  border: "none",
                }}
              >
                Notifications
              </button>
              <span
                style={{
                  position: "absolute",
                  top: "-5px",
                  right: "-5px",
                  backgroundColor: "#e53e3e",
                  color: "white",
                  fontSize: "12px",
                  padding: "2px 6px",
                  borderRadius: "50%",
                }}
              >
                3
              </span>
            </div>
          </div>
        </header>

        {/* Main Drag-and-Drop Area */}
        <Outlet />
      </div>
    </div>
  );
};

export default CSAdminDashboard;
