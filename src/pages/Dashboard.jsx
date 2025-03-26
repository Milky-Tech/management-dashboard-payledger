import React from "react";
import { FaWallet, FaArrowUp, FaUsers } from "react-icons/fa";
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
        Welcome back, Admin Payledger 👋{" "}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 18V15"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M10.0693 2.81997L3.13929 8.36997C2.35929 8.98997 1.85929 10.3 2.02929 11.28L3.35929 19.24C3.59929 20.66 4.95929 21.81 6.39929 21.81H17.5993C19.0293 21.81 20.3993 20.65 20.6393 19.24L21.9693 11.28C22.1293 10.3 21.6293 8.98997 20.8593 8.36997L13.9293 2.82997C12.8593 1.96997 11.1293 1.96997 10.0693 2.81997Z"
            stroke="white"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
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
      <Card title={"Success vs. Failed Transactions"} iconColor={"#100768"}>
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
      <Card title={"Active Users"} iconColor={"#F79E1B"}>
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
      <Card title={"Pending Support Tickets"} iconColor={"#100768"}></Card>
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
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_2559_9984)">
          <path
            d="M95.3068 19.437C97.4893 16.9113 97.2266 13.0662 94.4937 11.1495C87.8191 6.46832 80.2397 3.18783 72.2134 1.53372C64.1871 -0.120378 55.9283 -0.103899 47.9467 1.55691C44.6787 2.23691 42.9171 5.66486 43.9232 8.84762L48.2868 22.6519C49.2929 25.8347 52.6927 27.5397 56.0048 27.1252C59.6059 26.6745 63.2703 26.8144 66.8514 27.5525C70.4324 28.2905 73.8535 29.6107 76.983 31.4485C79.8615 33.1387 83.6583 32.9169 85.8408 30.3913L95.3068 19.437Z"
            fill="#FF0000"
          />
          <path
            d="M39.6722 10.3907C38.4024 7.30373 34.8521 5.80402 31.9089 7.37871C26.0453 10.5159 20.7329 14.6155 16.1995 19.5193C10.2952 25.9059 5.85432 33.5029 3.18605 41.7811C0.517775 50.0593 -0.313694 58.8197 0.749558 67.4521C1.81281 76.0845 4.74522 84.3813 9.34252 91.7646C13.9398 99.148 20.0915 105.44 27.369 110.203C34.6465 114.966 42.875 118.085 51.4811 119.344C60.0873 120.602 68.8642 119.968 77.2006 117.488C83.6015 115.583 89.6245 112.625 95.027 108.747C97.7387 106.801 97.9594 102.953 95.7494 100.451L86.1643 89.6011C83.9544 87.0994 80.1553 86.9191 77.2955 88.6407C74.8983 90.0838 72.3217 91.223 69.6244 92.0256C64.9891 93.4048 60.1089 93.7569 55.3237 93.0574C50.5385 92.3579 45.9633 90.6235 41.9168 87.9752C37.8704 85.3269 34.4499 81.8282 31.8937 77.7229C29.3375 73.6176 27.707 69.0044 27.1158 64.2046C26.5246 59.4048 26.9869 54.5338 28.4706 49.9309C29.9542 45.328 32.4234 41.1039 35.7063 37.5528C37.6167 35.4864 39.7759 33.6768 42.1287 32.1623C44.9354 30.3556 46.4498 26.8667 45.1799 23.7797L39.6722 10.3907Z"
            fill="#14BA6D"
          />
          <path
            d="M98.1723 98.1737C100.533 100.534 104.387 100.552 106.497 97.9653C110.175 93.458 113.182 88.4298 115.417 83.0355C118.424 75.7759 119.971 67.9952 119.971 60.1375C119.971 52.2798 118.424 44.4991 115.417 37.2395C113.182 31.8451 110.175 26.817 106.497 22.3097C104.387 19.7234 100.533 19.741 98.1723 22.1013L87.9351 32.3385C85.5748 34.6988 85.6295 38.5017 87.5245 41.2496C88.8512 43.1734 89.9748 45.2363 90.8734 47.4057C92.5453 51.4422 93.4059 55.7684 93.4059 60.1375C93.4059 64.5065 92.5453 68.8328 90.8734 72.8693C89.9748 75.0387 88.8512 77.1015 87.5245 79.0254C85.6295 81.7733 85.5748 85.5762 87.9351 87.9365L98.1723 98.1737Z"
            fill="#F79E1B"
          />
        </g>
        <defs>
          <clipPath id="clip0_2559_9984">
            <rect width="120" height="120" fill="white" />
          </clipPath>
        </defs>
      </svg>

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
