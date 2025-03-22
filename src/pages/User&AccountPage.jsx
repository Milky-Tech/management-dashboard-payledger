import React, { useState } from "react";
import { useUsers } from "../context/UsersContext";

// Modal component for user actions (view, suspend, reactivate)
const ActionModal = ({ user, actionType, onClose, onConfirm }) => {
  const actionMessages = {
    suspend: `Are you sure you want to suspend ${user.username}?`,
    reactivate: `Are you sure you want to reactivate ${user.username}?`,
    view: `Details for ${user.username}`,
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "8px",
          width: "80%",
          maxWidth: "500px",
        }}
      >
        <h3>{actionType === "view" ? actionMessages.view : "Confirmation"}</h3>

        {actionType === "view" ? (
          <>
            <p>
              <strong>User ID:</strong> {user.user_id}
            </p>
            <p>
              <strong>Username:</strong> {user.username}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Account Status:</strong> {user.account_status}
            </p>
            <p>
              <strong>KYC Status:</strong> {user.kyc_status}
            </p>
            <p>
              <strong>Wallet Balance:</strong> {user.wallet_balance}{" "}
              {user.currency}
            </p>
            <p>
              <strong>Last Login:</strong> {user.last_login}
            </p>
          </>
        ) : (
          <p>{actionMessages[actionType]}</p>
        )}

        <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
          <button
            onClick={onClose}
            style={{
              backgroundColor: "#e53e3e",
              color: "white",
              padding: "8px 15px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            style={{
              backgroundColor: actionType === "view" ? "#303AF7" : "#38a169",
              color: "white",
              padding: "8px 15px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            {actionType === "view" ? "Close" : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
};

const UsersPage = () => {
  const { users } = useUsers();
  const [filter, setFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionType, setActionType] = useState(null);

  // Filter users based on account status (Active, Suspended)
  const filteredUsers = users.filter(
    (user) => filter === "All" || user.account_status === filter
  );

  const handleSuspend = (user) => {
    setSelectedUser(user);
    setActionType("suspend");
  };

  const handleReactivate = (user) => {
    setSelectedUser(user);
    setActionType("reactivate");
  };

  const handleView = (user) => {
    setSelectedUser(user);
    setActionType("view");
  };

  const handleActionConfirm = () => {
    if (actionType === "suspend") {
      alert(`User ${selectedUser.username} has been suspended.`);
    } else if (actionType === "reactivate") {
      alert(`User ${selectedUser.username} has been reactivated.`);
      // Implement API call to reactivate user here
    }
  };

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
        {["All", "Active", "Suspended"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={{
              padding: "8px 15px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              backgroundColor: filter === status ? "#303AF7" : "#e2e8f0",
              color: filter === status ? "white" : "black",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#303AF7")}
            onMouseOut={(e) =>
              (e.target.style.backgroundColor =
                filter === status ? "#303AF7" : "#e2e8f0")
            }
          >
            {status}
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
              <th style={{ padding: "10px" }}>Username</th>
              <th style={{ padding: "10px" }}>Email</th>
              <th style={{ padding: "10px" }}>Account Status</th>
              <th style={{ padding: "10px" }}>KYC Status</th>
              <th style={{ padding: "10px" }}>Wallet Balance</th>
              <th style={{ padding: "10px" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr
                  key={user.user_id}
                  style={{
                    borderBottom: "1px solid #e2e8f0",
                    fontSize: "0.8em",
                  }}
                >
                  <td style={{ padding: "10px" }}>{user.user_id}</td>
                  <td style={{ padding: "10px" }}>{user.username}</td>
                  <td style={{ padding: "10px" }}>
                    {user.email.split("").slice(0, 3).join("")}..
                    {user.email.slice(-12)}
                  </td>
                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        padding: "5px 10px",
                        borderRadius: "5px",
                        fontWeight: "bold",
                        color:
                          user.account_status === "Active"
                            ? "#38a169"
                            : "#e53e3e",
                        backgroundColor:
                          user.account_status === "Active"
                            ? "#c6f6d5"
                            : "#fed7d7",
                      }}
                    >
                      {user.account_status}
                    </span>
                  </td>
                  <td style={{ padding: "10px" }}>{user.kyc_status}</td>
                  <td style={{ padding: "10px" }}>
                    {user.wallet_balance} {user.currency}
                  </td>
                  <td style={{ padding: "10px", display: "flex", gap: "10px" }}>
                    <button
                      style={{
                        padding: "5px 10px",
                        backgroundColor: "#303AF7",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                      onClick={() => handleView(user)}
                    >
                      View
                    </button>
                    {user.account_status === "Active" && (
                      <button
                        style={{
                          padding: "5px 10px",
                          backgroundColor: "#e53e3e",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                        onClick={() => handleSuspend(user)}
                      >
                        Suspend
                      </button>
                    )}
                    {user.account_status === "Suspended" && (
                      <button
                        style={{
                          padding: "5px 10px",
                          backgroundColor: "#38a169",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                        }}
                        onClick={() => handleReactivate(user)}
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
                  colSpan="7"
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

      {selectedUser && (
        <ActionModal
          user={selectedUser}
          actionType={actionType}
          onClose={() => setSelectedUser(null)}
          onConfirm={handleActionConfirm}
        />
      )}
    </div>
  );
};

export default UsersPage;
