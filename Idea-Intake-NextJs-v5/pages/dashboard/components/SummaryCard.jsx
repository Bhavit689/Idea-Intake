import React from 'react';
import Icon from '@/components/AppIcon'; // Adjust path as needed

const colorClasses = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  error: 'bg-error/10 text-error',
  muted: 'bg-muted/10 text-muted-foreground',
};

const SummaryCard = ({ title, value, icon, color = 'primary' }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-subtle w-full">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground">{title}</span>
          <span className="text-xl font-semibold text-foreground">{value}</span>
        </div>
        <div className={`w-10 h-10 rounded-md flex items-center justify-center ${colorClasses[color]}`}>
          <Icon name={icon} size={20} />
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
