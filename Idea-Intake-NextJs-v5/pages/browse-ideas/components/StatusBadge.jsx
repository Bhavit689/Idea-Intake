import React from 'react';

const StatusBadge = ({ status }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'submitted':
        return {
          label: 'Submitted',
          className: 'bg-blue-100 text-blue-800 border-blue-200'
        };
      case 'under_review':
        return {
          label: 'Under Review',
          className: 'bg-yellow-100 text-yellow-800 border-yellow-200'
        };
      case 'approved':
        return {
          label: 'Approved',
          className: 'bg-green-100 text-green-800 border-green-200'
        };
      case 'rejected':
        return {
          label: 'Rejected',
          className: 'bg-red-100 text-red-800 border-red-200'
        };
      case 'completed':
        return {
          label: 'Completed',
          className: 'bg-purple-100 text-purple-800 border-purple-200'
        };
      case 'in_poc':
        return {
          label: 'In POC',
          className: 'bg-gray-100 text-gray-800 border-gray-200'
        }; 
      case 'draft':
        return {
          label: 'Draft',
          className: 'bg-gray-100 text-gray-800 border-gray-200'
        };          
      default:
        return {
          label: 'Unkonwn',
          className: 'bg-gray-100 text-gray-800 border-gray-200'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${config.className}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;