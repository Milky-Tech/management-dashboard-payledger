// src/components/QueryCard.jsx

import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Chat from "./Chat";

const QueryCard = ({ id, message, queryCategory, date, columnType }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  // Conditional styles based on the column type
  const getCardStyle = () => {
    switch (columnType) {
      case "New":
        return {
          backgroundColor: "#ffffff",
          borderLeft: "5px solid #1976d2",
          height: "100px",
          overflow: "hidden",
        };
      case "In Progress":
        return { backgroundColor: "#fff9c4", borderLeft: "5px solid #388e3c" };
      case "Closed":
        return { backgroundColor: "#e0f2f1", borderLeft: "5px solid #434343" };
      default:
        return { backgroundColor: "#f0f0f0" };
    }
  };
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  const shortened = message.split(" ").slice(0, 4).join(" ");

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={{
        padding: "16px",
        margin: "8px 0",
        borderRadius: "8px",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
        transition,
        transform: CSS.Transform.toString(transform),
        ...getCardStyle(),
      }}
    >
      <p>
        <strong>Category:</strong> {queryCategory}
      </p>
      {columnType === "In Progress" ? (
        <p>{message}</p>
      ) : (
        <p> {shortened} ...</p>
      )}
      <p style={{ fontSize: "0.8em", color: "#555" }}>{date}</p>
      {columnType === "In Progress" ? (
        <button onClick={toggleChat} style={styles.toggleButton}>
          {isChatOpen ? "Close Chat" : "Open Chat"}{" "}
        </button>
      ) : (
        ""
      )}
      {isChatOpen && <Chat onClose={toggleChat} lastMessage={message} />}
    </div>
  );
};

const styles = {
  toggleButton: {
    padding: "12px 24px",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    outline: "none",
  },
};

export default QueryCard;
