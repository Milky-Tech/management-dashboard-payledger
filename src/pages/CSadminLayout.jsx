import React from "react";
import NavBar from "../component/NavBar";
import { Outlet } from "react-router-dom";
import SignInOverlay from "../component/SignInOverlay";
import { FaBell, FaCog } from "react-icons/fa";
import SearchBar from "../component/SearchBar";
// import Nav from "../component/Nav";

const CSAdminDashboard = () => {
  return (
    <div style={{ display: "flex", height: "982px" }}>
      <SignInOverlay />
      <NavBar />
      {/* <Nav/> */}

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Top Bar */}
        <header
          style={{
            backgroundColor: "white",
            padding: "20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          }}
        >
          <SearchBar />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              width: "20%",
              justifyContent: "space-around",
            }}
          >
            {/* Notification Bell with Count Badge */}
            <div style={{ position: "relative" }}>
              <FaBell
                size={20}
                style={{ color: "#292D32", cursor: "pointer" }}
              />
              {6 > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-5px",
                    right: "-5px",
                    backgroundColor: "red",
                    color: "white",
                    fontSize: "12px",
                    fontWeight: "bold",
                    borderRadius: "50%",
                    width: "18px",
                    height: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {"6"}
                </span>
              )}
            </div>

            {/* Settings Icon */}
            <FaCog size={20} style={{ color: "#292D32", cursor: "pointer" }} />

            {/* Profile Section */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {/* Profile Picture */}
              <img
                src={"profilePic"}
                alt="Profile"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #ddd",
                }}
              />

              <div>
                <span
                  style={{
                    fontWeight: "bold",
                    fontSize: "14px",
                    color: "#333",
                  }}
                >
                  {"Username"}
                </span>
                <br />
                <span style={{ fontSize: "12px", color: "gray" }}>
                  {"Amin"}
                </span>
              </div>
            </div>
          </div>
        </header>

        <div
          style={{
            overflowY: "scroll",
            scrollbarWidth: "none",
          }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default CSAdminDashboard;
