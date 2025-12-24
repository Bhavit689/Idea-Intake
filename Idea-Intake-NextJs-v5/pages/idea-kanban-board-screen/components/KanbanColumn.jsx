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
        "bg-card border border-border rounded-lg min-w-[320px] flex-shrink-0 flex flex-col h-fit max-h-[75vh]",
        isDraggingOver && "ring-2 ring-primary/50 border-primary/50"
      )}
    >
      {/* Column Header */}
      <div className={cn("text-white text-center font-semibold text-base p-4 rounded-t-lg", statusColor)}>
        <div className="flex items-center justify-between">
          <span>{status}</span>
          <span className="bg-white/20 text-xs px-2 py-1 rounded-full">
            {ideaCount}
          </span>
        </div>
      </div>

      {/* Column Content */}
      <div className="p-4 overflow-y-auto flex-grow space-y-4">
        {children}
      </div>
    </div>
  );
});

KanbanColumn.displayName = 'KanbanColumn';

export default KanbanColumn;