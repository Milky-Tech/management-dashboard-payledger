import React from "react";

const Actions = ({ open, txn, setOpen, setViewDetails, setTxnDetails }) => {
  return (
    <>
      {" "}
      {open && txn.issueType === "Billing" && (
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
              gap: 2,
              cursor: "pointer",
            }}
            onClick={() => {
              setViewDetails(true);
              setTxnDetails(txn);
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
            Issue Refund
          </p>
        </div>
      )}
      {open && txn.issueType === "General" && (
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
              setTxnDetails(txn);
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
            Respond
          </p>
          <p
            style={{
              borderBottom: "1px solid gray",
              padding: "4px 18px",
              cursor: "pointer",
            }}
          >
            Add Note
          </p>
          <p
            style={{
              padding: "4px 18px",
              cursor: "pointer",
            }}
          >
            Close /Resolve
          </p>
        </div>
      )}
      {open && txn.issueType === "Technical" && (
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
              gap: 2,
              borderBottom: "1px solid gray",
              cursor: "pointer",
            }}
            onClick={() => {
              setViewDetails(true);
              setTxnDetails(txn);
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
            Assign Developer
          </p>
        </div>
      )}
      {open && txn.issueType === "Dispute" && (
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
              padding: "4px 10px",
              gap: 2,
              cursor: "pointer",
            }}
            onClick={() => {
              setViewDetails(true);
              setTxnDetails(txn);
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
            Approve / Reject Dispute
          </p>
          <p
            style={{
              padding: "4px 10px",
              cursor: "pointer",
            }}
          >
            View Linked Transaction
          </p>
        </div>
      )}
    </>
  );
};

export default Actions;
