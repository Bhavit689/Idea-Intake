import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const IdeaHeader = ({ idea }) => {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'rejected':
        return 'bg-error/10 text-error border-error/20';
      case 'under review':
        return 'bg-primary/10 text-primary border-primary/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'bg-error/10 text-error border-error/20';
      case 'medium':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'low':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const formatDateWithComma = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date)) return ''; // Handle invalid date
    const day = date.toLocaleString('en-IN', { day: '2-digit' });
    const month = date.toLocaleString('en-IN', { month: 'short' });
    const year = date.toLocaleString('en-IN', { year: 'numeric' });

    return `${day} ${month}, ${year}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6 shadow-subtle">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="flex-1">
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground mb-4 leading-tight">
            {idea?.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
            <div className="flex items-center space-x-3">
              <Image
                src={'https://images.unsplash.com/photo-1494790108755-2616b9e0d3d3?w=40&h=40&fit=crop&crop=face'}
                alt={idea?.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium text-foreground">{idea?.name}</p>
                <p className="text-xs text-muted-foreground">{idea?.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Calendar" size={14} />
                <span>Submitted {formatDateWithComma(idea?.createdAt)}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Building2" size={14} />
                <span>{idea?.businessArea}</span>
              </div>
            </div>
          </div>

          <p className="text-base text-muted-foreground leading-relaxed mb-4">
            {idea?.ideaDescription /* {idea?.oneSentenceSummary} */}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
          <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${getStatusColor(idea?.ideaStatus)}`}>
            <Icon name="Circle" size={8} className="mr-1.5" />
            {idea?.ideaStatus}
          </div>

          <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${getPriorityColor(idea?.priority)}`}>
            <Icon name="Flag" size={12} className="mr-1.5" />
            {idea?.priority} Priority
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaHeader;