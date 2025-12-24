import React from 'react';

const CharacterCounter = ({ current, max, className = "" }) => {
  const percentage = (current / max) * 100;
  const isNearLimit = percentage >= 80;
  const isOverLimit = current > max;

  return (
    <div className={`flex items-center justify-between text-xs ${className}`}>
      <div className={`transition-colors ${
        isOverLimit ? 'text-destructive' : isNearLimit ?'text-warning': 'text-muted-foreground'
      }`}>
        {current} / {max} characters
      </div>
      <div className="w-16 h-1 bg-border rounded-full overflow-hidden">
        <div
          className={`h-full transition-all ${
            isOverLimit ? 'bg-destructive' : isNearLimit ?'bg-warning': 'bg-primary'
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
};

export default CharacterCounter;