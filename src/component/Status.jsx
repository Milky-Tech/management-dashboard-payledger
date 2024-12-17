import React from "react";

const StatusCard = ({ key, title, queries }) => {
  return (
    <div
      style={{
        backgroundColor: "#e3f2fd",
        padding: "16px",
        width: "300px",
        borderRadius: "8px",
        minHeight: "100px",
      }}
    >
      <p
        style={{
          fontSize: "18px",
          fontWeight: "600",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {title}
      </p>
      <p
        style={{
          color:
            title === "New"
              ? "red"
              : title === "In Progress"
              ? "green"
              : "gray",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {queries.length}
      </p>
    </div>
  );
};

function Status({ Query }) {
  return (
    <div style={styles.statusContainer}>
      {Object.entries(Query).map(([title, queries]) => (
        <StatusCard key={title} title={title} queries={queries} />
      ))}
    </div>
  );
}
const styles = {
  statusContainer: {
    display: "flex",
    gap: "24px",
    justifyContent: "space",
    padding: "32px",
    backgroundColor: "#fff",
    width: "85%",
    margin: "30px auto",
    marginTop: "40px",
    borderRadius: "30px",
  },
};

export default Status;
