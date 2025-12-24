import React from 'react';
import Icon from '../../../components/AppIcon';

const PriorityBadge = ({ priority }) => {
  const getPriorityConfig = (priority) => {
    switch (priority) {
      case 'low':
        return {
          label: 'Low',
          icon: 'ArrowDown',
          className: 'bg-green-100 text-green-800 border-green-200'
        };
      case 'medium':
        return {
          label: 'Medium',
          icon: 'Minus',
          className: 'bg-yellow-100 text-yellow-800 border-yellow-200'
        };
      case 'high':
        return {
          label: 'High',
          icon: 'ArrowUp',
          className: 'bg-orange-100 text-orange-800 border-orange-200'
        };
      case 'critical':
        return {
          label: 'Critical',
          icon: 'AlertTriangle',
          className: 'bg-red-100 text-red-800 border-red-200'
        };
      default:
        return {
          label: '',
          icon: 'HelpCircle',
          className: 'bg-gray-100 text-gray-800 border-gray-200'
        };
    }
  };

  const config = getPriorityConfig(priority);

  return (
    <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${config.className}`}>
      <Icon name={config.icon} size={12} />
      <span>{config.label}</span>
    </span>
  );
};




export default PriorityBadge;