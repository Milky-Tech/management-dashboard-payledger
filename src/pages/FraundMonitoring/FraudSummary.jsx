import { BackSquare, Danger, Glass, ShieldSlash } from "iconsax-react";
import React from "react";

const FraudSummary = () => {
  return (
    <div
      style={{
        display: "flex",
        margin: "10px auto",
        padding: "0px",
        justifyContent: "space-between",
      }}
    >
      {/* Flagged txns*/}

      <Card title={"Flagged Txns"} value={"100+"}>
        <ShieldSlash size="30" color="#889DB9" variant="Bold" />
      </Card>
      {/* Resolved Cases */}
      <Card title={"Resolved Cases"} value={"50+"}>
        <Glass size="30" color="#889DB9" variant="Bold" />
      </Card>
      {/* Pending Csses */}
      <Card title={"Pending Cases"} value={"10+"}>
        <BackSquare size="30" color="#889DB9" variant="Bold" />
      </Card>

      {/* High Risk users */}
      <Card title={"High Risk Users"} value={"20+"}>
        <Danger size="30" color="#889DB9" variant="Bold" />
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
export default FraudSummary;
