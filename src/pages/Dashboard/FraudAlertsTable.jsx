import React from "react";

export const FraudAlertsTable = () => {
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "16px",
        borderRadius: "8px",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h3 style={{ fontWeight: "600", marginBottom: "8px" }}>Fraud Alerts</h3>
      <table style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #E5E7EB" }}>
            <th style={{ padding: "8px" }}>TXN ID</th>
            <th style={{ padding: "8px" }}>User</th>
            <th style={{ padding: "8px" }}>Amount</th>
            <th style={{ padding: "8px" }}>Risk</th>
            <th style={{ padding: "8px" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
