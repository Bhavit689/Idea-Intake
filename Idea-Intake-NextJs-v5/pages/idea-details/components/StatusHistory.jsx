import React from 'react';
import Icon from '../../../components/AppIcon';

const StatusHistory = ({ history }) => {
  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'submitted':
        return 'Plus';
      case 'under review':
        return 'Eye';
      case 'approved':
        return 'CheckCircle';
      case 'rejected':
        return 'XCircle';
      case 'pending':
        return 'Clock';
      default:
        return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'text-success bg-success/10';
      case 'pending':
        return 'text-warning bg-warning/10';
      case 'rejected':
        return 'text-error bg-error/10';
      case 'under review':
        return 'text-primary bg-primary/10';
      case 'submitted':
        return 'text-muted-foreground bg-muted';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6 shadow-subtle">
      <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
        <Icon name="History" size={20} className="mr-2" />
        Status History
      </h2>

      <div className="space-y-4">
        {history.map((entry, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(entry.status)}`}>
              <Icon name={getStatusIcon(entry.status)} size={14} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-medium text-foreground">
                  Status changed to <span className="capitalize">{entry.status}</span>
                </p>
                <p className="text-xs text-muted-foreground flex-shrink-0">
                  {entry.timestamp}
                </p>
              </div>
              
              {entry.comment && (
                <p className="text-sm text-muted-foreground mb-2">{entry.comment}</p>
              )}
              
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <span>by {entry.updatedBy}</span>
                {entry.role && (
                  <>
                    <span>•</span>
                    <span>{entry.role}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusHistory;