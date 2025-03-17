import React from "react";
import { NavLink } from "react-router-dom";

function NavBar() {
  const navItems = [
    { title: "Dashboard", path: "/" },
    { title: "Transactions", path: "/transactions" },
    { title: "Users & Accounts", path: "/users" },
    { title: "Fraud Prevention", path: "/caution" },
    { title: "Reports & Analytics", path: "/reports" },
    { title: "System Alerts", path: "/alerts" },
  ];

  return (
    <aside
      style={{
        width: "250px",
        backgroundColor: "#07114F",
        color: "white",
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      {/* Sidebar Header */}
      <div
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          borderBottom: "1px solid #213df1",
          paddingBottom: "10px",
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
            console.log(item.path); // Debugging - logs paths to console
            return (
              <NavLink
                key={index} // Move key here
                to={item.path}
                style={({ isActive }) => ({
                  textDecoration: "none",
                  color: "white",
                  backgroundColor: isActive ? "#4a5568" : "#1833df",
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
          backgroundColor: "#e53e3e",
          border: "none",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#c53030")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#e53e3e")}
      >
        Logout
      </button>
    </aside>
  );
}

export default NavBar;
