import { ArrowSwapVertical, People, Ticket, Wallet3 } from "iconsax-react";
import React from "react";

const Card = ({ title, children }) => {
  const cardStyle = {
    backgroundColor: "white",
    padding: "0px 18px",
    borderRadius: "8px",
    border: "#EAEEF4",
  };

  return (
    <div style={cardStyle}>
      <h3
        style={{
          fontWeight: "400",
          fontSize: "16px",
          display: "flex",
          gap: 5,
          alignItems: "center",
          color: "#667085",
        }}
      >
        <span
          style={{
            background: "#EAEEF4",
            borderRadius: "50px",
            padding: "5px",
            display: "flex",
            alignItems: "center",
          }}
        >
          {title === "Total Transactions" && (
            <Wallet3 size="20" color="#889DB9" variant="Bold" />
          )}
          {title === "Success vs. Failed Transactions" ? (
            <ArrowSwapVertical size="20" color="#889DB9" />
          ) : (
            ""
          )}
          {title === "Active Users" ? (
            <People size="20" color="#889DB9" variant="Bold" />
          ) : (
            ""
          )}
          {title === "Pending Support Tickets" ? (
            <Ticket size="20" color="#889DB9" variant="Bold" />
          ) : (
            ""
          )}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
};

export default Card;
