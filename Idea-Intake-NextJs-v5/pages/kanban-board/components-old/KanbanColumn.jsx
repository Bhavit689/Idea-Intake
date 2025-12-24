import React from 'react';
import { cn } from '../../../utils/cn';

const KanbanColumn = React.forwardRef(({
  children,
  status,
  statusColor,
  isDraggingOver,
  ideaCount,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      {...props}
      className={cn(
        "bg-card border border-border rounded-md min-w-[260px] flex-shrink-0 flex flex-col h-fit max-h-[70vh] font-sans text-sm",
        isDraggingOver && "ring-2 ring-primary/40 border-primary/40"
      )}
    >
      {/* Column Header */}
      <div className={cn(
        "text-white text-sm font-medium px-3 py-2 rounded-t-md",
        statusColor
      )}>
        <div className="flex items-center justify-between">
          <span className="truncate">{status}</span>
          <span className="bg-white/30 text-[10px] px-2 py-0.5 rounded-full">
            {ideaCount}
          </span>
        </div>
      </div>

      {/* Column Content */}
      <div className="p-2 overflow-y-auto flex-grow space-y-2">
        {children}
      </div>
    </div>
  );
});

KanbanColumn.displayName = 'KanbanColumn';

export default KanbanColumn;
