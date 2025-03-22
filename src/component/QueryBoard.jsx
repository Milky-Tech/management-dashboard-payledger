import React, { useState } from "react";
import { CSS } from "@dnd-kit/utilities";
import Chat from "./Chat";
import {
  DndContext,
  PointerSensor,
  closestCorners,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useQuery } from "../context/QueryContext";

const QueryBoard = () => {
  const { columns, setColumns } = useQuery();
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    let sourceCategory, destinationCategory;

    for (const [category, queries] of Object.entries(columns)) {
      if (queries.find((query) => query.queryNumber === activeId)) {
        sourceCategory = category;
      }
      if (
        category === overId ||
        queries.find((query) => query.queryNumber === overId)
      ) {
        destinationCategory = category;
      }
    }

    if (!sourceCategory || !destinationCategory) return;

    const sourceItems = [...columns[sourceCategory]];
    const destinationItems = [...columns[destinationCategory]];

    const [movedItem] = sourceItems.splice(
      sourceItems.findIndex((query) => query.queryNumber === activeId),
      1
    );

    destinationItems.push(movedItem);

    setColumns({
      ...columns,
      [sourceCategory]: sourceItems,
      [destinationCategory]: destinationItems,
    });
  };

  return (
    <DndContext
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
      sensors={sensors}
    >
      <div
        style={{
          display: "flex",
          gap: "15px",
          justifyContent: "center",
          padding: "10px",
          paddingBottom: "0px",
          backgroundColor: "#F2F3F9",
          width: "95%",
          margin: "auto",
        }}
      >
        {Object.entries(columns).map(([title, queries]) => (
          <Column key={title} title={title} queryInfo={queries} />
        ))}
      </div>
    </DndContext>
  );
};

const Column = ({ title, queryInfo }) => {
  const { setNodeRef } = useDroppable({ id: title });

  return (
    <SortableContext
      items={queryInfo.map((query) => query.queryNumber)}
      strategy={verticalListSortingStrategy}
    >
      <div
        ref={setNodeRef}
        style={{
          padding: "10px",
          width: title === "InProgress" ? "40%" : "30%",
          background: "#FFFFFF",
          minHeight: "100px",
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
          borderRadius: "8px",
          backgroundColor: "#fff",
        }}
      >
        <h3 style={{ textAlign: "center", color: "#100768" }}>
          {title} <span>({queryInfo.length})</span>
        </h3>
        <hr />
        <div style={{ overflow: "scroll", maxHeight: "80vh", height: "80vh" }}>
          {queryInfo.length > 0 ? (
            queryInfo.map((query) => (
              <Query
                key={query.queryNumber}
                id={query.queryNumber}
                queryInfo={query}
                columnType={title}
              />
            ))
          ) : (
            <p style={{ textAlign: "center", color: "#A0A0A0" }}>
              Drop queries here
            </p>
          )}
        </div>
      </div>
    </SortableContext>
  );
};

const Query = ({ queryInfo, id, columnType }) => {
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

  const getCardStyle = () => {
    switch (columnType) {
      case "New":
        return {
          backgroundColor: "#FFFFFF",
          borderLeft: "5px solid #4652FF", // Blue
        };
      case "InProgress":
        return {
          backgroundColor: "#fff9c4",
          borderLeft: "5px solid #F68627", // Orange
        };
      case "Closed":
        return {
          backgroundColor: "#e0f2f1",
          borderLeft: "5px solid #FF0000", // Red
        };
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
      style={{
        margin: "5px 0",
        borderRadius: "8px",
        padding: "10px",
        backgroundColor: "#FFFFFF",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
        transition,
        transform: CSS.Transform.toString(transform),
        ...getCardStyle(),
      }}
      {...attributes}
      {...listeners}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          backgroundColor: "#F2F3F9",
          borderRadius: "5px",
          padding: "8px",
        }}
      >
        <h4 style={{ color: "#100768" }}>
          <strong>{queryCategory}</strong>
        </h4>
        <p style={{ fontSize: "0.6em", color: "#4000FF" }}>
          <span>{username}</span>
          <br />
          <span>{uid}</span>
        </p>
      </div>

      <div style={{ padding: "16px" }}>
        {columnType === "InProgress" ? <i>{shortMsg}</i> : ""}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {columnType === "InProgress" ? (
            <p style={{ fontSize: "0.6em" }}>
              <p style={{ marginBottom: "0px", fontSize: "0.8rem" }}>
                Query: {queryNumber}
              </p>
              <>Opened: {date}</>
            </p>
          ) : (
            <p style={{ fontSize: "0.7rem" }}>Opened: {date}</p>
          )}
          {columnType === "InProgress" ? (
            <button
              onClick={toggleChat}
              style={{
                margin: "1px",
                padding: "8px 20px",
                fontSize: "16px",
                cursor: "pointer",
                backgroundImage: isChatOpen
                  ? "linear-gradient(to bottom, #FF4F5A, #C71B31)"
                  : "linear-gradient(to bottom, #4652FF, #170890)",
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

export default QueryBoard;
