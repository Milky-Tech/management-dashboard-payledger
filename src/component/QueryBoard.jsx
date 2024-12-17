// src/components/QueryBoard.jsx

import React, { useState } from "react";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { useSensors, useSensor, PointerSensor } from "@dnd-kit/core";
import QueryColumn from "./Column";

const QueryBoard = ({ data }) => {
  const [columns, setColumns] = useState(data);

  // Sensors for pointer events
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

    // Find the source and destination categories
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

    // If dragging within the same category
    if (sourceCategory === destinationCategory) {
      const updatedQueries = arrayMove(
        columns[sourceCategory],
        columns[sourceCategory].findIndex(
          (query) => query.queryNumber === activeId
        ),
        columns[sourceCategory].findIndex(
          (query) => query.queryNumber === overId
        )
      );

      setColumns({
        ...columns,
        [sourceCategory]: updatedQueries,
      });
    } else {
      // Moving between different categories
      const sourceItems = [...columns[sourceCategory]];
      const destinationItems = [...columns[destinationCategory]];

      // Find the item being moved
      const [movedItem] = sourceItems.splice(
        sourceItems.findIndex((query) => query.queryNumber === activeId),
        1
      );

      // Add the moved item to the destination
      destinationItems.push(movedItem);

      setColumns({
        ...columns,
        [sourceCategory]: sourceItems,
        [destinationCategory]: destinationItems,
      });
    }
  };

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      sensors={sensors}
    >
      <div
        style={{
          display: "flex",
          gap: "24px",
          justifyContent: "center",
          padding: "52px",
          backgroundColor: "#2B3FB8",
          width: "90%",
          margin: "auto",
          borderRadius: "50px",
        }}
      >
        {Object.entries(columns).map(([title, queries]) => (
          <QueryColumn key={title} title={title} queries={queries} />
        ))}
      </div>
    </DndContext>
  );
};

export default QueryBoard;
