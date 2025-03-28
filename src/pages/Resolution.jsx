import React, { useState } from "react";

const HoverDropdown = () => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      {/* Hover Target */}
      <div
        style={{
          padding: "10px 20px",
          background: "#007bff",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        onMouseOver={() => setOpen(true)}
        onMouseOut={() => setOpen(false)}
      >
        Hover Me
      </div>

      {/* Dropdown Content */}
      <div
        style={{
          position: "absolute",
          top: "100%",
          left: "0",
          background: "white",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          borderRadius: "5px",
          padding: "10px",
          height: open ? "100px" : "0",
          overflow: "hidden",

          minWidth: "150px",
        }}
        className="dropdown-content"
      >
        <div style={{ padding: "8px 12px", cursor: "pointer" }}>Option 1</div>
        <div style={{ padding: "8px 12px", cursor: "pointer" }}>Option 2</div>
        <div style={{ padding: "8px 12px", cursor: "pointer" }}>Option 3</div>
      </div>

      {/* Hover Effect (CSS) */}
      <style>
        {`
          .dropdown-content {
            display: none;
          }

          div:hover .dropdown-content {
            display: block;
          }
        `}
      </style>
    </div>
  );
};

export default HoverDropdown;
