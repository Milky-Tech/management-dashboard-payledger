import React from "react";

const Actions = ({ open, user, setOpen, setViewDetails, setUserDetails }) => {
  console.log(user);
  if (!open) return null;
  return (
    <>
      <div
        style={{
          position: "absolute",
          right: "0",
          minWidth: "170px",
          background: "#F7F7F7",
          height: open ? "" : "0px",
          overflow: "hidden",
          transition: "height 0.3s ease-in-out",
          zIndex: 1000,
          fontSize: "13px",
        }}
        onMouseOut={() => setOpen(false)}
        onMouseOver={() => setOpen(true)}
      >
        <p
          style={{
            borderBottom: "1px solid gray",
            padding: "4px 18px",
            gap: 2,
            cursor: "pointer",
          }}
          onClick={() => {
            setViewDetails(true);
            setUserDetails(user);
          }}
        >
          View Details
        </p>
        <p
          style={{
            borderBottom: "1px solid gray",
            padding: "4px 18px",
            cursor: "pointer",
          }}
        >
          Mark as Safe
        </p>
        <p
          style={{
            borderBottom: "1px solid gray",
            padding: "4px 18px",
            cursor: "pointer",
          }}
        >
          Flag as Fraud
        </p>
        <p
          style={{
            padding: "4px 18px",
            cursor: "pointer",
          }}
        >
          Convert to Dispute
        </p>
      </div>
    </>
  );
};

export default Actions;
