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
      height: "260px",
    },
    column1: {
      width: "20%",
      display: "flex",
      flexDirection: "column",
      fontSize: "0.75rem",
      gap: 5,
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
    nodeSmall2: {
      width: "10px",
      height: "10px",
      margin: "0px auto",
      borderRadius: "50%",
      backgroundColor: "#14BA6D",
    },
    nodeno: {
      width: "1px",
      height: "1px",
      margin: "0px auto",
      borderRadius: "50%",
      backgroundColor: "#D9D9D9",
    },
    column3: {
      width: "78%",
      display: "flex",
      fontSize: "0.8rem",
      flexDirection: "column",
      gap: 15,
      paddingLeft: "3px",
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
            <span style={{ color: "#667085" }}>{txn.date}</span>
            <span style={{ fontSize: "0.65rem" }}>
              <u>View Details</u>
            </span>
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
              <span style={styles.nodeSmall2}></span>
              <span style={styles.nodeno}></span>
              <span style={styles.nodeno}></span>
            </div>
          </div>
          <div style={styles.column3}>
            <span
              style={{
                display: "flex",
                color: "#667085",
                justifyContent: "space-between",
              }}
            >
              <span>{txn.id}</span>
            </span>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span>{txn.steps[0].action}</span>
              <span>{txn.steps[0].time}</span>
            </span>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span>{txn.steps[1].action}</span>
              <span>{txn.steps[1].time}</span>
            </span>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <span>{txn.steps[2].action}</span>{" "}
                <span
                  style={{
                    background:
                      txn.status === "Success" ? "#14BA6D" : "#FF0000",
                    padding: "2px 4px",
                    borderRadius: "4px",
                    color: "white",
                  }}
                >
                  {txn.status}
                </span>
              </span>
              <span>{txn.steps[2].time}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionHistory;
