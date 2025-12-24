import React from 'react';
import Icon from '../../../components/AppIcon';

const ValidationSummary = ({ errors, isVisible }) => {
  if (!isVisible || Object.keys(errors).length === 0) {
    return null;
  }

  const errorFields = Object.entries(errors).filter(([_, error]) => error);

  return (
    <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
      <div className="flex items-center space-x-2 mb-3">
        <Icon name="AlertCircle" size={20} className="text-destructive" />
        <h3 className="text-sm font-semibold text-destructive">
          Please fix the following errors:
        </h3>
      </div>
      <ul className="space-y-1">
        {errorFields.map(([field, error]) => (
          <li key={field} className="flex items-start space-x-2 text-sm text-destructive">
            <Icon name="X" size={14} className="mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ValidationSummary;