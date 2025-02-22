// src/components/QueryCard.jsx

import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Chat from "./Chat";

const QueryCard = ({ id, queryInfo, columnType }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  //Query data destructure
  const { username, uid, queryCategory, queryNumber, message, date } =
    queryInfo;
  const [messages, setMessages] = useState(message);
  //message destructure/modifications
  const msgLnt = messages.length - 1;
  const lastMsg = messages[msgLnt].text;
  const shortMsg = lastMsg.split(" ").slice(0, 30).join(" ");
  const shorterMsg = lastMsg.split(" ").slice(0, 10).join(" ");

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
      case "InProgress":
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
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          background: "rgba(0,0,0,.2)",
          borderRadius: "5px",
          padding: "2px 8px",
        }}
      >
        <h4>
          <strong>{queryCategory}</strong>
        </h4>
        <p style={{ fontSize: "0.6em" }}>
          <p style={{ marginBottom: "0px", fontSize: "0.8rem" }}>{username}</p>
          <>{uid}</>
        </p>
      </div>

      <div style={{ padding: "16px" }}>
        {columnType === "InProgress" ? (
          <i>{shortMsg}</i>
        ) : (
          <i> {shorterMsg}...</i>
        )}

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {columnType === "InProgress" ? (
            <p style={{ fontSize: "0.6em" }}>
              <p style={{ marginBottom: "0px", fontSize: "0.8rem" }}>
                Query: {queryNumber}
              </p>
              <>Opened: {date}</>
            </p>
          ) : (
            <p>
              <>Opened: {date}</>
            </p>
          )}
          {columnType === "InProgress" ? (
            <button
              onClick={toggleChat}
              style={{
                padding: "12px 24px",
                fontSize: "16px",
                cursor: "pointer",
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                outline: "none",
              }}
            >
              {isChatOpen ? "Close Chat" : "Open Chat"}
            </button>
          ) : (
            ""
          )}
        </div>
      </div>
      {isChatOpen && (
        <Chat
          onClose={toggleChat}
          messages={messages}
          setMessages={setMessages}
        />
      )}
    </div>
  );
};

export default QueryCard;
