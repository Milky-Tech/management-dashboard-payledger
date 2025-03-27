import React from "react";

import Card from "../../component/Card";
import { TransactionsTable } from "./TransactionsTable";
import { FraudAlertsTable } from "./FraudAlertsTable";
import { DisputeResolutionsTable } from "./DisputeResolutionsTable";
import { SystemHealthChart } from "./SystemHealthChart";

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
          gridTemplateColumns: "1fr 3fr",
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
              border: "0.5px gray solid",
            }}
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
          <svg
            width="12"
            height="12"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.625 16.5H15.375"
              stroke="#14BA6D"
              stroke-width="1.125"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M3.75 2.625L14.25 13.125"
              stroke="#14BA6D"
              stroke-width="1.125"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M3.75 10.3275V2.625H11.4525"
              stroke="#14BA6D"
              stroke-width="1.125"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
          <svg
            width="12"
            height="12"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.625 16.5H15.375"
              stroke="#14BA6D"
              stroke-width="1.125"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M3.75 2.625L14.25 13.125"
              stroke="#14BA6D"
              stroke-width="1.125"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M3.75 10.3275V2.625H11.4525"
              stroke="#14BA6D"
              stroke-width="1.125"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          +2% from yesterday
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
          <svg
            width="12"
            height="12"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.625 16.5H15.375"
              stroke="#14BA6D"
              stroke-width="1.125"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M3.75 2.625L14.25 13.125"
              stroke="#14BA6D"
              stroke-width="1.125"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M3.75 10.3275V2.625H11.4525"
              stroke="#14BA6D"
              stroke-width="1.125"
              stroke-miterlimit="10"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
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
