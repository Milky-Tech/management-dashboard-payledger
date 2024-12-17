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
        width: title === "In Progress" ? "40%" : "30%x",
        borderRadius: "8px",
        minHeight: "400px",
        maxHeight: "400px",
        overflow: "auto",
        scrollbarColor: "#000",
        scrollBehavior: "smooth",
      }}
    >
      <h3
        style={{
          backgroundColor: "#07114F",
          color: "#fff",
          padding: "20px",
          borderRadius: "20px",
        }}
      >
        {title}
      </h3>
      <SortableContext
        items={queries.map((query) => query.queryNumber)}
        strategy={verticalListSortingStrategy}
      >
        {queries.map((query) => (
          <QueryCard
            key={query.queryNumber}
            id={query.queryNumber}
            message={query.message}
            queryCategory={query.queryCategory}
            date={query.date}
            columnType={title}
          />
        ))}
      </SortableContext>
    </div>
  );
};

export default QueryColumn;
