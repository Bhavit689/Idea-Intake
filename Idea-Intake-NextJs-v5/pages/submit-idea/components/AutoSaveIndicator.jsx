import React from 'react';
import Icon from '../../../components/AppIcon';

const AutoSaveIndicator = ({ status, lastSaved }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'saving':
        return {
          icon: 'Loader2',
          text: 'Saving...',
          className: 'text-primary animate-spin'
        };
      case 'saved':
        return {
          icon: 'Check',
          text: `Saved ${lastSaved}`,
          className: 'text-success'
        };
      case 'error':
        return {
          icon: 'AlertCircle',
          text: 'Save failed',
          className: 'text-destructive'
        };
      default:
        return {
          icon: 'Clock',
          text: 'Not saved',
          className: 'text-muted-foreground'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="flex items-center space-x-2 text-xs">
      <Icon 
        name={config.icon} 
        size={14} 
        className={config.className}
      />
      <span className={config.className}>{config.text}</span>
    </div>
  );
};

export default AutoSaveIndicator;