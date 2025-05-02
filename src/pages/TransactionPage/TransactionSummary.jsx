import { Activity, Card, CloseSquare, ConvertCard } from "iconsax-react";
import React from "react";

const TransactionSummary = () => {
  return (
    <div
      style={{
        display: "flex",
        margin: "10px auto",
        padding: "0px",
        justifyContent: "space-between",
      }}
    >
      {/* Total Transactions summary */}

      <Card1 title={"Total transactions"} value={"5000+"}>
        <Card size="30" color="#889DB9" variant="Bold" />
      </Card1>
      {/* Total Volume Summary */}
      <Card1 title={"Total volume"} value={2000}>
        <Activity size="30" color="#889DB9" variant="Bold" />
      </Card1>
      {/* Failed tnx */}
      <Card1 title={"Failed transactions"} value={"350+"}>
        <CloseSquare size="30" color="#889DB9" variant="Bold" />
      </Card1>

      {/* Refund issues */}
      <Card1 title={"Refund Issues"} value={"$500"}>
        <ConvertCard size="30" color="#889DB9" variant="Bold" />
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
export default TransactionSummary;
