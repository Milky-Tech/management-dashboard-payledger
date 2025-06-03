import React from "react";

const TransactionHistory = () => {
  const transactions = [
    {
      date: "4/14/25",
      id: "TXN12345",
      status: "Success",
      steps: [
        {
          action: "Payment of $50 was initiated using mastercard",
          time: "11:30 AM",
        },
        { action: "Payment Processed", time: "11:30 AM" },
        { action: "Payment Completed", time: "11:30 AM" },
      ],
    },
    {
      date: "4/13/25",
      id: "TXN12345",
      status: "Failed",
      steps: [
        {
          action: "Payment of $50 was initiated using mastercard",
          time: "11:30 AM",
        },
        { action: "Payment Processed", time: "11:30 AM" },
        { action: "Could not complete Transaction", time: "11:30 AM" },
      ],
    },
  ];

  const styles = {
    conatiner: {
      padding: "0px",
      display: "flex",
      height: "160px",
    },
    column1: {
      width: "20%",
      display: "flex",
      flexDirection: "column",
    },
    column2: {
      position: "relative",
      width: "1px",
      display: "flex",
      justifyContent: "center",
      backgroundColor: "#D9D9D9",
      margin: "2px 8px 2px 3px",
    },
    node: {
      width: "15px",
      height: "15px",
      margin: "0px",
      borderRadius: "50%",
      backgroundColor: "#667085",
    },
    nodeSmall: {
      width: "10px",
      height: "10px",
      margin: "0px auto",
      borderRadius: "50%",
      backgroundColor: "#D9D9D9",
    },
    nodeno: {
      width: "1px",
      height: "1px",
      margin: "0px auto",
      borderRadius: "50%",
      backgroundColor: "#D9D9D9",
    },
    column3: {
      width: "77%",
      display: "flex",
      flexDirection: "column",
      gap: 20,
    },
  };
  return (
    <div
      className="scrollbar-hidden scrollbar-hide"
      style={{ overflow: "scroll" }}
    >
      {transactions.map((txn) => (
        <div style={styles.conatiner}>
          <div style={styles.column1}>
            <span>{txn.date}</span>
            <span>View Details</span>
          </div>
          <div style={styles.column2}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                position: "absolute",
                zIndex: 999,
              }}
            >
              <span style={styles.node}></span>
              <span style={styles.nodeSmall}></span>
              <span style={styles.nodeSmall}></span>
              <span style={styles.nodeno}></span>
            </div>
          </div>
          <div style={styles.column3}>
            <span style={{ display: "flex", justifyContent: "space-between" }}>
              <span>
                {txn.id} | {"Billing"}
              </span>
              <span
                style={{
                  background: "#F9AD05",
                  padding: "2px 4px",
                  borderRadius: "4px",
                  color: "white",
                }}
              >
                In Progress
              </span>
            </span>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span>Created by user via {"ChatBot"}</span>
              <span>11:30 AM</span>
            </span>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span>Reassigned to engineer</span>
              <span>11:30 AM</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionHistory;
