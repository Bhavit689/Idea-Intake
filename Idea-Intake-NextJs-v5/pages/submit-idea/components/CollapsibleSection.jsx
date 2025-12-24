import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const CollapsibleSection = ({ 
  title, 
  description, 
  children, 
  isExpanded = true, 
  onToggle,
  className = ""
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          {title && (
            <label className="block text-sm font-medium text-foreground">
              {title}
            </label>
          )}
          {description && (
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center space-x-1 text-primary hover:text-primary/80 text-sm font-medium transition-smooth ml-4"
        >
          <span>{isExpanded ? 'Collapse' : 'Expand'}</span>
          {isExpanded ? (
            <ChevronUp size={16} />
          ) : (
            <ChevronDown size={16} />
          )}
        </button>
      </div>
      
      {isExpanded && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </div>
  );
};

export default CollapsibleSection;