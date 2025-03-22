import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const navItems = [
    { title: "Dashboard", path: "/" },
    { title: "Transactions", path: "/transactions" },
    { title: "Users & Accounts", path: "/users" },
    { title: "Fraud Prevention", path: "/caution" },
    { title: "Reports & Analytics", path: "/reports" },
    { title: "System Alerts", path: "/alerts" },
  ];
  const { logout } = useAuth();
  return (
    <aside
      style={{
        width: "250px",
        backgroundColor: "#100768",
        color: "white",
        display: "flex",
        flexDirection: "column",
        maxHeight: "100vh",
        padding: "20px",
      }}
    >
      {/* Sidebar Header */}
      <div
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          borderBottom: "1px solid #213df1",
          paddingBottom: "20px",
          paddingTop: "5px",
        }}
      >
        CS Admin
      </div>

      {/* Navigation Links */}
      <nav style={{ flex: 1, marginTop: "20px" }}>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-around",
            height: "70%",
          }}
        >
          {navItems.map((item, index) => {
            return (
              <NavLink
                key={index} // Move key here
                to={item.path}
                style={({ isActive }) => ({
                  textDecoration: "none",
                  color: isActive ? "#1833df" : "white",
                  backgroundColor: isActive ? "#f9fafb" : "#1833df",
                  cursor: "pointer",
                  backgroundImage: isActive
                    ? ""
                    : "linear-gradient(to bottom, #4652FF, #170890)",
                  padding: "10px",
                  borderRadius: "5px",
                  display: "block",
                  fontSize: "1.2rem",
                })}
              >
                {item.title}
              </NavLink>
            );
          })}
        </ul>
      </nav>

      {/* Logout Button */}
      <button
        style={{
          padding: "10px",
          backgroundImage: "linear-gradient(to bottom, #e53e3e, #c53030)",
          border: "none",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#c53030")}
        onClick={() => logout()}
      >
        Logout
      </button>
    </aside>
  );
}

export default NavBar;
