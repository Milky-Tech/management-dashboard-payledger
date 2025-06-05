import React from "react";

const UserTicket = () => {
  const tickets = [
    {
      date: "4/14/25",
      id: "12345",
      category: "Billing",
      status: "In Progress",
      steps: [
        { action: "Created by User Via Chatbot", time: "11:30 AM" },
        { action: "Reassigned to Engineer", time: "11:30 AM" },
      ],
    },
    {
      date: "4/14/25",
      id: "12345",
      category: "Billing",
      status: "Resolved",
      steps: [
        { action: "Created by User Via Chatbot", time: "11:30 AM" },
        { action: "Reassigned to Engineer", time: "11:30 AM" },
        { action: "Resolved by Engineer", time: "11:30 AM" },
      ],
    },
  ];

  const styles = {
    conatiner: {
      padding: "0px",
      display: "flex",
      height: "180px",
    },
    column1: {
      width: "20%",
      display: "flex",
      flexDirection: "column",
      fontSize: "0.8rem",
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
    nodeno: {
      width: "1px",
      height: "1px",
      margin: "0px auto",
      borderRadius: "50%",
      backgroundColor: "#D9D9D9",
    },
  };
  return (
    <div
      className="scrollbar-hidden scrollbar-hide"
      style={{ overflow: "scroll" }}
    >
      {tickets.map((ticket) => (
        <div style={styles.conatiner}>
          <div style={styles.column1}>
            <span style={{ color: "#667085" }}>{ticket.date}</span>
            <span style={{ fontSize: "0.65rem" }}>
              <u>open ticket</u>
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
              {Array.from({ length: ticket.steps.length - 1 }).map(
                (_, index) => (
                  <span key={index} style={styles.nodeSmall}></span>
                )
              )}

              <span style={styles.nodeSmall}></span>
              <span style={styles.nodeno}></span>
            </div>
          </div>
          <div
            style={{
              gap: ticket.steps.length < 3 ? 25 : 15,
              width: "78%",
              display: "flex",
              fontSize: "0.8rem",
              flexDirection: "column",
              paddingLeft: "3px",
            }}
          >
            <span style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#667085" }}>
                {ticket.id} | {ticket.category}
              </span>
              <span
                style={{
                  background:
                    ticket.status === "In Progress" ? "#F9AD05" : "#14BA6D",
                  padding: "2px 4px",
                  borderRadius: "4px",
                  color: "white",
                }}
              >
                {ticket.status}
              </span>
            </span>
            {ticket.steps.map((step) => (
              <span style={{ display: "flex", flexDirection: "column" }}>
                <span>{step.action}</span>
                <span>{step.time}</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserTicket;
