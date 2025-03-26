import React from "react";

const Card = ({ title, iconName, iconColor, iconSize, children }) => {
  const cardStyle = {
    backgroundColor: "white",
    padding: "8px 10px",
    borderRadius: "8px",
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
  };
  const Icon = iconName;
  return (
    <div style={cardStyle}>
      <h3
        style={{
          fontWeight: "600",
          fontSize: "20px",
          display: "flex",
          alignItems: "center",
          gap: 5,
        }}
      >
        <span
          style={{
            background: "#F1F1F1",
            borderRadius: "4px",
            padding: "10px",
            display: "flex",
            alignItems: "center",
          }}
        >
          {" "}
          <Icon color={iconColor} size={"24px"} />
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
};

export default Card;
