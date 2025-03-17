import React, { useState } from "react";

const UsersPage = () => {
  // Sample users data
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      role: "Customer",
      status: "Active",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      role: "Agent",
      status: "Inactive",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike@example.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: 4,
      name: "Sarah Lee",
      email: "sarah@example.com",
      role: "Customer",
      status: "Suspended",
    },
  ]);

  const [filter, setFilter] = useState("All");

  // Filter users based on role
  const filteredUsers = users.filter(
    (user) => filter === "All" || user.role === filter
  );

  return (
    <div
      style={{ padding: "20px", backgroundColor: "#f7fafc", height: "100vh" }}
    >
      <h2
        style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "15px" }}
      >
        Users & Accounts
      </h2>

      {/* Filters */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        {["All", "Customer", "Agent", "Admin"].map((role) => (
          <button
            key={role}
            onClick={() => setFilter(role)}
            style={{
              padding: "8px 15px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              backgroundColor: filter === role ? "#3182ce" : "#e2e8f0",
              color: filter === role ? "white" : "black",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#2b6cb0")}
            onMouseOut={(e) =>
              (e.target.style.backgroundColor =
                filter === role ? "#3182ce" : "#e2e8f0")
            }
          >
            {role}
          </button>
        ))}
      </div>

      {/* Users Table */}
      <div
        style={{
          backgroundColor: "white",
          padding: "15px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                backgroundColor: "#2d3748",
                color: "white",
                textAlign: "left",
              }}
            >
              <th style={{ padding: "10px" }}>User ID</th>
              <th style={{ padding: "10px" }}>Name</th>
              <th style={{ padding: "10px" }}>Email</th>
              <th style={{ padding: "10px" }}>Role</th>
              <th style={{ padding: "10px" }}>Status</th>
              <th style={{ padding: "10px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                  <td style={{ padding: "10px" }}>#{user.id}</td>
                  <td style={{ padding: "10px" }}>{user.name}</td>
                  <td style={{ padding: "10px" }}>{user.email}</td>
                  <td style={{ padding: "10px" }}>{user.role}</td>
                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        padding: "5px 10px",
                        borderRadius: "5px",
                        fontWeight: "bold",
                        color:
                          user.status === "Active"
                            ? "#38a169"
                            : user.status === "Inactive"
                            ? "#dd6b20"
                            : "#e53e3e",
                        backgroundColor:
                          user.status === "Active"
                            ? "#c6f6d5"
                            : user.status === "Inactive"
                            ? "#fefcbf"
                            : "#fed7d7",
                      }}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td style={{ padding: "10px", display: "flex", gap: "10px" }}>
                    <button
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#3182ce",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                      onMouseOver={(e) =>
                        (e.target.style.backgroundColor = "#2b6cb0")
                      }
                      onMouseOut={(e) =>
                        (e.target.style.backgroundColor = "#3182ce")
                      }
                    >
                      View
                    </button>
                    {user.status === "Active" && (
                      <button
                        style={{
                          padding: "5px 10px",
                          backgroundColor: "#e53e3e",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                        onMouseOver={(e) =>
                          (e.target.style.backgroundColor = "#c53030")
                        }
                        onMouseOut={(e) =>
                          (e.target.style.backgroundColor = "#e53e3e")
                        }
                      >
                        Suspend
                      </button>
                    )}
                    {user.status === "Inactive" && (
                      <button
                        style={{
                          padding: "5px 10px",
                          backgroundColor: "#38a169",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                        onMouseOver={(e) =>
                          (e.target.style.backgroundColor = "#2f855a")
                        }
                        onMouseOut={(e) =>
                          (e.target.style.backgroundColor = "#38a169")
                        }
                      >
                        Activate
                      </button>
                    )}
                    {user.status === "Suspended" && (
                      <button
                        style={{
                          padding: "5px 10px",
                          backgroundColor: "#f56565",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                        onMouseOver={(e) =>
                          (e.target.style.backgroundColor = "#c53030")
                        }
                        onMouseOut={(e) =>
                          (e.target.style.backgroundColor = "#f56565")
                        }
                      >
                        Reactivate
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  style={{
                    textAlign: "center",
                    padding: "15px",
                    color: "#718096",
                  }}
                >
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
