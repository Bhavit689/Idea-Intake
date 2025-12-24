import React from 'react';
import Icon from '../../../components/AppIcon';
import { cn } from '../../../utils/cn';

const priorityConfig = {
  High: { color: 'text-red-600', bgColor: 'bg-red-100', icon: 'AlertTriangle' },
  Medium: { color: 'text-yellow-600', bgColor: 'bg-yellow-100', icon: 'AlertCircle' },
  Low: { color: 'text-green-600', bgColor: 'bg-green-100', icon: 'Info' }
};

const IdeaCard = React.forwardRef(({ 
  idea, 
  status, 
  statusColor, 
  isExpanded, 
  onToggleExpand, 
  isDragging, 
  style,
  ...props 
}, ref) => {
  const priority = priorityConfig[idea.priority] || priorityConfig.Medium;

  return (
    <div
      ref={ref}
      {...props}
      style={style}
      onClick={onToggleExpand}
      className={cn(
        "bg-white border border-border rounded-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-md",
        isDragging && "shadow-lg rotate-2 transform"
      )}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center mb-2">
            <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
              {idea.id}
            </span>
            <div className={cn("ml-2 px-2 py-1 rounded-full text-xs font-medium", priority.bgColor, priority.color)}>
              <Icon name={priority.icon} size={12} className="inline mr-1" />
              {idea.priority}
            </div>
          </div>
          <h4 className="font-semibold text-foreground text-sm leading-tight line-clamp-2">
            {idea.title}
          </h4>
        </div>
        <Icon
          name={isExpanded ? "ChevronUp" : "ChevronDown"}
          size={16}
          className="text-muted-foreground ml-2 transition-transform duration-200"
        />
      </div>

      {/* Card Basic Info */}
      <div className="space-y-2 text-xs text-muted-foreground">
        <div className="flex items-center">
          <Icon name="User" size={12} className="mr-2" />
          <span className="font-medium">Submitted To:</span>
          <span className="ml-1 text-foreground">{idea.submittedTo}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Icon name="Calendar" size={12} className="mr-2" />
            <span>{idea.deliveryDate}</span>
          </div>
          <div className="flex items-center">
            <Icon name="Package" size={12} className="mr-1" />
            <span className="text-xs">{idea.delivery}</span>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border animate-slide-down">
          <div className="space-y-3 text-xs">
            <div>
              <div className="flex items-center mb-1">
                <Icon name="FileText" size={12} className="mr-2 text-muted-foreground" />
                <span className="font-medium text-foreground">Description:</span>
              </div>
              <p className="text-muted-foreground leading-relaxed pl-5">
                {idea.description}
              </p>
            </div>
            
            <div>
              <div className="flex items-center mb-1">
                <Icon name="Users" size={12} className="mr-2 text-muted-foreground" />
                <span className="font-medium text-foreground">Stakeholders:</span>
              </div>
              <div className="flex flex-wrap gap-1 pl-5">
                {idea.stakeholders?.map((stakeholder, index) => (
                  <span
                    key={index}
                    className="bg-secondary/10 text-secondary px-2 py-1 rounded text-xs"
                  >
                    {stakeholder}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center">
                <Icon name="Tag" size={12} className="mr-2 text-muted-foreground" />
                <span className="text-xs font-medium">Status: {status}</span>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-1 hover:bg-muted rounded transition-smooth">
                  <Icon name="MessageCircle" size={12} className="text-muted-foreground" />
                </button>
                <button className="p-1 hover:bg-muted rounded transition-smooth">
                  <Icon name="Share2" size={12} className="text-muted-foreground" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

IdeaCard.displayName = 'IdeaCard';

export default IdeaCard;