import {
  People,
  ProfileDelete,
  SecurityUser,
  ShieldSlash,
} from "iconsax-react";
import React from "react";

const UsersSummary = () => {
  return (
    <div
      style={{
        display: "flex",
        margin: "10px auto",
        padding: "0px",
        justifyContent: "space-between",
      }}
    >
      {/* Total Users*/}

      <Card title={"Total Users"} value={"1000+"}>
        <People size="30" color="#889DB9" variant="Bold" />
      </Card>
      {/* Active Users */}
      <Card title={"Active Users"} value={"800+"}>
        <SecurityUser size="30" color="#889DB9" variant="Bold" />
      </Card>
      {/* Inactive Users */}
      <Card title={"Suspended Accts"} value={"50+"}>
        <ShieldSlash size="30" color="#889DB9" variant="Bold" />
      </Card>

      {/* Refund issues */}
      <Card title={"Inactive Accts"} value={"100+"}>
        <ProfileDelete size="30" color="#889DB9" variant="Bold" />
      </Card>
    </div>
  );
};

const Card = ({ title, value, children }) => {
  return (
    <div
      style={{
        display: "flex",
        margin: "10px auto",
        padding: "18px",
        backgroundColor: "white",
        borderRadius: "10px",
        width: "20%",
        gap: 10,
      }}
    >
      <div
        style={{
          background: "#EAEEF4",
          borderRadius: "100%",
          padding: "15px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <span style={{ fontSize: "0.9em" }}>{title}</span>
        <span style={{ fontSize: "2em", fontWeight: "bold", color: "#667085" }}>
          {value}
        </span>
      </div>
    </div>
  );
};
export default UsersSummary;
