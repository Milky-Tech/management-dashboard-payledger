import React from "react";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import QueryCard from "./QueryCard";

const QueryColumn = ({ title, queries }) => {
  return (
    <div
      style={{
        backgroundColor: "#e3f2fd",
        padding: "16px",
        width: title === "InProgress" ? "50%" : "25%",
        borderRadius: "8px",
        color: "blue",
      }}
    >
      <h3
        style={{
          backgroundColor: "#07114F",
          display: "flex",
          justifyContent: "center",
          color: "#fff",
          padding: "20px",
          borderRadius: "20px",
        }}
      >
        {title === "InProgress" ? "In Progress" : title}
      </h3>
      <hr />
      <SortableContext
        items={queries.map((query) => query.queryNumber)}
        strategy={verticalListSortingStrategy}
      >
        <div
          style={{
            width: "100%",
            borderRadius: "8px",
            minHeight: "400px",
            maxHeight: "400px",
            overflow: "auto",
          }}
        >
          {queries.map((query) => (
            <QueryCard
              key={query.queryNumber}
              id={query.queryNumber}
              queryInfo={query}
              columnType={title}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

export default QueryColumn;
