import React from "react";
import { FaWallet, FaArrowUp, FaPeopleCarry, FaUsers } from "react-icons/fa";
import Card from "../component/Card";

const Dashboard = () => {
  return (
    <div
      style={{
        padding: "0px 24px",

        backgroundColor: "#f3f4f6",
      }}
    >
      {/* Header */}
      <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>
        Welcome back, Admin Payledger 👋
      </h1>
      <p style={{ color: "#6b7280" }}>
        Here is a quick overview of today’s activities
      </p>

      {/* Overview Stats */}
      <DashboardOverview />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "24px",
          marginTop: "24px",
        }}
      >
        {/* System Health Chart */}
        <SystemHealthChart />

        {/* Transactions Table */}
        <TransactionsTable />
      </div>

      {/* Fraud Alerts & Dispute Resolutions */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          marginTop: "24px",
        }}
      >
        <FraudAlertsTable />
        <DisputeResolutionsTable />
      </div>
    </div>
  );
};
const data = [
  {
    title: "",
    value: "5,200",
    change: "+2% from yesterday",
  },
  {
    title: "Success vs. Failed Transactions",
    value: "Success: 92% | Failed: 8%",
    change: "+3% from last week",
  },
  { title: "Active Users", value: "2,000", change: "+5% increase" },
  {
    title: "Pending Support Tickets",
    value: "45 unresolved, 12 flagged",
  },
];
const DashboardOverview = () => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "16px",
        marginTop: "16px",
      }}
    >
      <Card
        title={"Total Transactions"}
        iconName={FaWallet}
        iconColor={"#100768"}
      >
        <p
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "2px",
          }}
        >
          <span style={{ fontSize: "28px", fontWeight: "bold" }}>5,200</span>
          <select
            style={{
              width: "35%",
              borderRadius: "5px",
              color: "gray",
              border: "0.5px gray solid",
            }}
          >
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
            <option>Last 6 Months</option>
            <option>This Year</option>
            <option>All time</option>
          </select>
        </p>
        <p style={{ fontSize: "14px", color: "green" }}>+2% from yesterday</p>
      </Card>
      <Card
        title={"Success vs. Failed Transactions"}
        iconName={FaArrowUp}
        iconColor={"#100768"}
      ></Card>
      <Card
        title={"Total Transactions"}
        iconName={FaUsers}
        iconColor={"#F79E1B"}
      ></Card>
      <Card
        title={"Total Transactions"}
        iconName={FaWallet}
        iconColor={"#100768"}
      ></Card>
    </div>
  );
};

const SystemHealthChart = () => {
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "16px",
        borderRadius: "8px",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
        textAlign: "center",
      }}
    >
      <h3 style={{ fontWeight: "600" }}>System Health Status</h3>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: "16px",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            backgroundColor: "#10B981",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          75%
        </div>
      </div>
      <p style={{ color: "#6b7280", marginTop: "8px" }}>Operational</p>
    </div>
  );
};

const TransactionsTable = () => {
  const transactions = [
    {
      id: "#TXN12345",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Success",
      date: "2025-03-25 10:45 AM",
    },
    {
      id: "#TXN12346",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Failed",
      date: "2025-03-25 10:45 AM",
    },
    {
      id: "#TXN12347",
      user: "Username",
      email: "name@email.com",
      amount: "$250.00",
      status: "Pending",
      date: "2025-03-25 10:45 AM",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "16px",
        borderRadius: "8px",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h3 style={{ fontWeight: "600", marginBottom: "8px" }}>Transaction ID</h3>
      <table style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #E5E7EB" }}>
            <th style={{ padding: "8px" }}>Transaction ID</th>
            <th style={{ padding: "8px" }}>User</th>
            <th style={{ padding: "8px" }}>Amount</th>
            <th style={{ padding: "8px" }}>Status</th>
            <th style={{ padding: "8px" }}>Date/Time</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #E5E7EB" }}>
              <td style={{ padding: "8px" }}>{txn.id}</td>
              <td style={{ padding: "8px" }}>
                {txn.user} <br />
                <span style={{ fontSize: "12px", color: "#6b7280" }}>
                  {txn.email}
                </span>
              </td>
              <td style={{ padding: "8px" }}>{txn.amount}</td>
              <td
                style={{
                  padding: "8px",
                  color:
                    txn.status === "Success"
                      ? "green"
                      : txn.status === "Failed"
                      ? "red"
                      : "orange",
                }}
              >
                {txn.status}
              </td>
              <td style={{ padding: "8px" }}>{txn.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const FraudAlertsTable = () => {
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

const DisputeResolutionsTable = () => {
  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "16px",
        borderRadius: "8px",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
      }}
    >
      <h3 style={{ fontWeight: "600", marginBottom: "8px" }}>
        Dispute Resolutions
      </h3>
      <p>Sample dispute resolutions table...</p>
    </div>
  );
};

export default Dashboard;
