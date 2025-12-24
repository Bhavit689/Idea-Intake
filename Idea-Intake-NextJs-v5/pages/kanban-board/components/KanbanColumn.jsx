import React from "react";
import { Droppable } from "@hello-pangea/dnd";

const KanbanColumn = ({
  status,
  statusColor,
  ideaCount,
  children,
  isDraggingOver
}) => {
  return (
    <div className="w-72 flex-shrink-0 bg-muted rounded-lg p-2">
      <div className="flex justify-between items-center mb-2">
        <h3 className={`text-sm font-bold text-white px-2 py-1 rounded ${statusColor}`}>
          {status}
        </h3>
        <span className="text-xs text-muted-foreground">{ideaCount}</span>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`space-y-2 min-h-[50px] transition-all ${
              snapshot.isDraggingOver ? "bg-blue-100" : ""
            }`}
          >
            {children}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default KanbanColumn;
