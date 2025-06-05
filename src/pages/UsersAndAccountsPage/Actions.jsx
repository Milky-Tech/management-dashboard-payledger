import React from "react";

const Actions = ({ open, user, setOpen, setViewDetails, setUserDetails }) => {
  if (!open) return null;
  return (
    <>
      {user.account_type === "Admin" ? (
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
              padding: "4px 18px",
              borderBottom: "1px solid gray",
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
            Assign Role
          </p>
          <p
            style={{
              borderBottom: "1px solid gray",
              padding: "4px 18px",
              cursor: "pointer",
            }}
          >
            View Activity
          </p>
        </div>
      ) : (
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
            Suspend
          </p>
          <p
            style={{
              borderBottom: "1px solid gray",
              padding: "4px 18px",
              cursor: "pointer",
            }}
          >
            Activate
          </p>
          <p
            style={{
              padding: "4px 18px",
              cursor: "pointer",
            }}
          >
            Reset Password
          </p>
        </div>
      )}
    </>
  );
};

export default Actions;
