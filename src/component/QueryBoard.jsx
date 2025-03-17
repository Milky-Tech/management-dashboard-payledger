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

const QueryBoard = ({ columns, setColumns }) => {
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
          gap: "5px",
          justifyContent: "center",
          padding: "5px",
          backgroundColor: "#f2f3f9",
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
          padding: "5px",
          width: title === "InProgress" ? "40%" : "30%",
          background: "#f0f0f0",
          minHeight: "120px",
          color: "blue",
        }}
      >
        <h3 style={{ textAlign: "center", color: "black" }}>{title}</h3>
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
            <p style={{ textAlign: "center", color: "gray" }}>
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
  // const shorterMsg = lastMsg.split(" ").slice(0, 10).join(" ");

  const getCardStyle = () => {
    switch (columnType) {
      case "New":
        return {
          backgroundColor: "#ffffff",
          borderLeft: "5px solid #1976d2",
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
      style={{
        margin: "5px 0",
        borderRadius: "2px",
        padding: "5px",
        backgroundColor: "white",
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
            <p style={{ fontSize: "0.7rem" }}>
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

export default QueryBoard;
