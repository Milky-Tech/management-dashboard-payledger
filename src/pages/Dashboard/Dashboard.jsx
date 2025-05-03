import React, { useState } from "react";

import Card from "../../component/Card";
import { TransactionsTable } from "./TransactionsTable";
import { FraudAlertsTable } from "./FraudAlertsTable";
import { DisputeResolutionsTable } from "./DisputeResolutionsTable";
import { SystemHealthChart } from "./SystemHealthChart";
import { Transmit } from "iconsax-react";
import { TransactionDetailsModal } from "../../component/TransactionDetailsModal";

const Dashboard = () => {
  const [viewDetails, setViewDetails] = useState(false);
  const [txnDetails, setTxnDetails] = useState({});
  const statusColors = {
    Success: "green",
    Failed: "red",
    Pending: "orange",
  };
  return (
    <div
      style={{
        padding: "0px 24px",
        backgroundColor: "#f7f7f7",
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
          gridTemplateColumns: "1fr 3fr",
          gap: "24px",
          marginTop: "24px",
        }}
      >
        {/* System Health Chart */}
        <SystemHealthChart />

        {/* Transactions Table */}
        <TransactionsTable
          setTxnDetails={setTxnDetails}
          setViewDetails={setViewDetails}
        />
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
        <FraudAlertsTable
          setTxnDetails={setTxnDetails}
          setViewDetails={setViewDetails}
        />
        <DisputeResolutionsTable
          setTxnDetails={setTxnDetails}
          setViewDetails={setViewDetails}
        />
      </div>
      <TransactionDetailsModal
        open={viewDetails}
        setOpen={setViewDetails}
        txnDetails={txnDetails}
        statusColors={statusColors}
      />
    </div>
  );
};

const DashboardOverview = () => {
  return (
    <div
      style={{
        // display: "flex",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "10px",
        marginTop: "16px",
        // justifyContent: "space-between",
      }}
    >
      <Card title={"Total Transactions"}>
        <p
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "2px",
          }}
        >
          <span style={{ fontSize: "18px", fontWeight: "bold" }}>5,200</span>
          <select
            style={{
              width: "35%",
              borderRadius: "5px",
              color: "gray",
              fontSize: "12px",
              border: "0.5px gray solid",
            }}
            onFocus={(e) => (e.target.style.borderColor = "gray")}
          >
            <option>Today</option>
            <option>1 Week</option>
            <option>1 Month</option>
            <option>6 Months</option>
            <option>1 Year</option>
            <option>All time</option>
          </select>
        </p>
        <p style={{ fontSize: "12px", color: "#14BA6D" }}>
          <Transmit size={12} color="#14BA6D" />
          +2% from yesterday
        </p>
      </Card>
      <Card title={"Success vs. Failed Transactions"}>
        <p style={{ fontSize: "14px" }}>
          Success:{" "}
          <span style={{ fontSize: "18px", fontWeight: "bold" }}>{"92%"} </span>
          | Failed:{" "}
          <span style={{ fontSize: "18px", fontWeight: "bold" }}>{"8%"}</span>
        </p>
        <p style={{ fontSize: "12px", color: "#14BA6D" }}>
          <Transmit size={12} color="#14BA6D" /> +2% from yesterday
        </p>
      </Card>
      <Card title={"Active Users"}>
        <p>
          <span
            style={{
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            2,000
          </span>{" "}
          <span style={{ color: "#667085", fontSize: "12px" }}>
            active users
          </span>
        </p>
        <p style={{ fontSize: "12px", color: "#14BA6D" }}>
          <Transmit size={12} color="#14BA6D" />
          +5% from yesterday
        </p>
      </Card>
      <Card title={"Pending Support Tickets"} iconColor={"#100768"}>
        <p>
          <span
            style={{
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            45
          </span>{" "}
          <span style={{ color: "#667085", fontSize: "12px" }}>
            unresolved tickets
          </span>
        </p>
        <p>
          <span
            style={{
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            12
          </span>{" "}
          <span style={{ color: "#667085", fontSize: "12px" }}>
            flagged for fraud review
          </span>
        </p>
      </Card>
    </div>
  );
};

export default Dashboard;
