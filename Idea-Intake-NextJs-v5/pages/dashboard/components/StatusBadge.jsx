import React from 'react';



const StatusBadge = ({ status }) => {
  const getStatusConfig = (status) => {
    switch (status.toLowerCase()) {
      case 'submitted':
        return {
          className: 'bg-primary/10 text-primary border-primary/20',
          label: 'Submitted'
        };
      case 'under_review':
        return {
          className: 'bg-warning/10 text-warning border-warning/20',
          label: 'Under Review'
        };
      case 'approved':
        return {
          className: 'bg-success/10 text-success border-success/20',
          label: 'Approved'
        };
      case 'in_poc':
        return {
          className: 'bg-secondary/10 text-secondary border-secondary/20',
          label: 'In POC'
        };
      case 'withdraw':
      case 'rejected':
        return {
          className: 'bg-error/10 text-error border-error/20',
          label: status.toLowerCase() === 'withdraw' ? 'Withdrawn' : 'Rejected'
        };
      case 'completed':
        return {
          className: 'bg-muted-foreground/10 text-muted-foreground border-muted-foreground/20',
          label: 'Completed'
        };
      case 'draft':
        return {
          className: 'bg-muted-foreground/5 text-muted-foreground border-muted-foreground/10',
          label: 'Draft'
        };
      default:
        return {
          className: 'bg-muted-foreground/10 text-muted-foreground border-muted-foreground/20',
          label: status
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.className}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;