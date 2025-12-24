import React from 'react';

const PriorityBadge = ({ priority }) => {
  const getPriorityConfig = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return {
          className: 'bg-error/10 text-error border-error/20',
          label: 'High'
        };
      case 'medium':
        return {
          className: 'bg-warning/10 text-warning border-warning/20',
          label: 'Medium'
        };
      case 'low':
        return {
          className: 'bg-success/10 text-success border-success/20',
          label: 'Low'
        };
      default:
        return {
          className: 'bg-muted text-muted-foreground border-border',
          label: priority
        };
    }
  };

  const config = getPriorityConfig(priority);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.className}`}>
      {config.label}
    </span>
  );
};

export default PriorityBadge;