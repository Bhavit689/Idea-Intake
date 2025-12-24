import React from 'react';

const FormSection = ({ title, description, children, isOptional = false, isExpanded = true, onToggle }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground flex items-center">
            {title}
            {isOptional && (
              <span className="ml-2 text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
                Optional
              </span>
            )}
          </h3>
          {description && (
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          )}
        </div>
        {isOptional && (
          <button
            type="button"
            onClick={onToggle}
            className="text-primary hover:text-primary/80 text-sm font-medium transition-smooth"
          >
            {isExpanded ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
      {isExpanded && (
        <div className="space-y-4">
          {children}
        </div>
      )}
    </div>
  );
};

export default FormSection;