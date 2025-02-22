import React, { useState } from "react";
import { CSS } from "@dnd-kit/utilities";
import Chat from "./Chat";

import { closestCorners, DndContext } from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

const Sampling = ({ data }) => {
  const { New, InProgress, Closed } = data;

  return (
    <DndContext
      collisionDetection={closestCorners}
      onDragEnd={(e) => {
        const { active, over } = e;
        if (!over) return;

        if (active.id === over.id) return;
      }}
    >
      <div
        style={{
          width: "100vw",
          display: "flex",
          justifyContent: "space-around",
          marginTop: "10px",
          minHeight: "400px",
          color: "blue",
        }}
      >
        <Column background={"blue"} title={"New"} queryInfo={New} />
        <Column
          background={"green"}
          title={"In Progress"}
          queryInfo={InProgress}
        />
        <Column background={"gray"} title={"Closed"} queryInfo={Closed} />
      </div>
    </DndContext>
  );
};

const Column = ({ background, title, queryInfo, toggleChat, isChatOpen }) => {
  return (
    <SortableContext
      items={queryInfo.map((query) => query.queryNumber)}
      strategy={verticalListSortingStrategy}
    >
      <div style={{ width: "30%", background: background, padding: "6px" }}>
        <h3 style={{ textAlign: "center", color: "white" }}>{title}</h3>
        <hr />
        {queryInfo.map((query) => (
          <Query
            toggleChat={toggleChat}
            title={title}
            id={query.queryNumber}
            isChatOpen={isChatOpen}
            queryInfo={query}
            key={query.queryNumber}
          />
        ))}
      </div>
    </SortableContext>
  );
};
const Query = ({ title, queryInfo, id }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  //Query data destructure
  const { username, uid, queryCategory, queryNumber, message, date } =
    queryInfo;

  //message destructure/modifications
  const msgLnt = message.length - 1;
  const lastMsg = message[msgLnt].text;
  const shortMsg = lastMsg.split(" ").slice(0, 30).join(" ");
  const shorterMsg = lastMsg.split(" ").slice(0, 10).join(" ");

  //Chat Toggle

  const [isChatOpen, setIsChatOpen] = useState(false);
  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  //Card Style
  const getCardStyle = () => {
    switch (title) {
      case "New":
        return {
          backgroundColor: "#ffffff",
          borderLeft: "5px solid #1976d2",
        };
      case "In Progress":
        return { backgroundColor: "#fff9c4", borderLeft: "5px solid #388e3c" };
      case "Closed":
        return { backgroundColor: "#e0f2f1", borderLeft: "5px solid #434343" };
      default:
        return { backgroundColor: "#f0f0f0" };
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={{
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
        {...attributes}
        {...listeners}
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
        {title === "In Progress" ? <p>{shortMsg}</p> : <p> {shorterMsg}...</p>}

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {title === "In Progress" ? (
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
          {title === "In Progress" ? (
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
      {isChatOpen && <Chat onClose={toggleChat} message={message} />}
    </div>
  );
};
export default Sampling;
