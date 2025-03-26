import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Nav from "./Nav";

function NavBar() {
  const [open, setOpen] = useState(false);
  const navItems = [
    { title: "Dashboard", path: "/", icon: "" },
    { title: "Transactions", path: "/transactions" },
    {
      title: "Support Tickets",
      path: "/support",
      options: [{ title: "Customer Support" }, { title: "Technical Support" }],
    },
    { title: "Dispute Resolution", path: "/resolve" },
    { title: "Users & Accounts", path: "/users" },
    { title: "Fraud Monitoring", path: "/caution" },
    { title: "Reports & Analytics", path: "/reports" },
  ];

  const { logout } = useAuth();
  return (
    <aside
      style={{
        width: "280px",
        backgroundColor: "#100763",
        color: "white",
        display: "flex",
        flexDirection: "column",
        height: "982px",
        borderBottomRightRadius: "200px",
        padding: "20px 0px",
      }}
    >
      <div
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          paddingBottom: "20px",
          paddingTop: "5px",
          display: "flex",
          alignItems: "center",
          width: "100%",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <img
          src="data:image/png;base64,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"
          alt="logo"
          width={150}
        />
      </div>
      <nav
        style={{
          flex: 1,
          marginTop: "20px",
          width: "100%",
        }}
      >
        <div
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            width: "100%",
            paddingBottom: "20px",
            borderBottom: "0.01em solid white",
          }}
        >
          {navItems.map((item, index) => {
            return (
              <Nav
                key={index}
                title={item.title}
                path={item.path}
                // onClick={item.options ? setOpen(!open) : setOpen(false)}
                onMouseOver={() => setOpen(true)}
                onMouseOut={() => setOpen(false)}
              >
                {item.options ? (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginLeft: "10px" }}
                  >
                    <path
                      d="M19.9181 8.95001L13.3981 15.47C12.6281 16.24 11.3681 16.24 10.5981 15.47L4.07812 8.95001"
                      stroke="white"
                      stroke-width="1.5"
                      stroke-miterlimit="10"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                ) : (
                  ""
                )}
                {/* Dropdown Content */}
                {item.options ? (
                  open ? (
                    <div
                      style={{
                        position: "absolute",
                        top: "100%",
                        right: "0",
                        background: "white",
                        boxShadow: "0px 4px 6px rgb(0, 0, 0)",
                        borderRadius: "5px",
                        padding: "10px",
                        height: open ? "100px" : "0px",
                        overflow: "hidden",
                        transition: "height 0.3s ease-in-out",
                        minWidth: "150px",
                        zIndex: 1000,
                      }}
                      className="dropdown-content"
                    >
                      {item.options?.map((opt) => (
                        <li style={{ padding: "8px", cursor: "pointer" }}>
                          {opt.title}
                        </li>
                      ))}
                    </div>
                  ) : (
                    ""
                  )
                ) : (
                  ""
                )}
              </Nav>
            );
          })}
        </div>
        <div style={{ paddingTop: "20px" }}>
          {/* Settings Nav */}
          <Nav title={"Settings"} path={"/settings"} />
          {/* Logout Button */}
          <div
            style={{
              padding: "16px",
              background: "rgb(16, 7, 99)",
              paddingLeft: "45px",
              color: "white",
              border: "none",
              alignItems: "normal",
              cursor: "pointer",
              fontSize: "1.2rem",
              display: "flex",
              gap: "10px",
              justifyContent: "flex-start",
              textDecoration: "none",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#f95656")}
            onMouseOut={(e) =>
              (e.target.style.backgroundColor = "rgb(16, 7, 99)")
            }
            onClick={() => logout()}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.89844 7.55999C9.20844 3.95999 11.0584 2.48999 15.1084 2.48999H15.2384C19.7084 2.48999 21.4984 4.27999 21.4984 8.74999V15.27C21.4984 19.74 19.7084 21.53 15.2384 21.53H15.1084C11.0884 21.53 9.23844 20.08 8.90844 16.54"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15.0011 12H3.62109"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M5.85 8.65002L2.5 12L5.85 15.35"
                stroke="white"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Logout
          </div>
        </div>
      </nav>
    </aside>
  );
}
export default NavBar;
