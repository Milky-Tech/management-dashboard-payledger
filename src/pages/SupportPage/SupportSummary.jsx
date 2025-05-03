import { Alarm, DirectNormal, TickCircle } from "iconsax-react";
import React from "react";

const SupportSummary = () => {
  return (
    <div
      style={{
        display: "flex",
        margin: "10px auto",
        padding: "0px",
        justifyContent: "space-between",
      }}
    >
      {/* Open Tickets*/}

      <Card1 title={"Open Tickets"} value={"200+"}>
        <DirectNormal size="30" color="#889DB9" variant="Bold" />
      </Card1>
      {/* Resolved Tickets */}
      <Card1 title={"Resolved Tickets"} value={"100+"}>
        <TickCircle size="30" color="#889DB9" variant="Bold" />
      </Card1>
      {/* Dispute Raised */}
      <Card1 title={"Dispute Raised"} value={"25+"}>
        <Alarm size="30" color="#889DB9" variant="Bold" />
      </Card1>
    </div>
  );
};

const Card1 = ({ title, value, children }) => {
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
export default SupportSummary;
