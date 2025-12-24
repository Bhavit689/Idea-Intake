'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

const IdeasTable = ({ ideas, sortConfig, onSort, onExport }) => {
  const [expandedRows, setExpandedRows] = useState(new Set());
  const router = useRouter();

  const handleSort = (column) => {
    let direction = 'asc';
    if (sortConfig.key === column && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    onSort({ key: column, direction });
  };

  const toggleRowExpansion = (ideaId) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(ideaId)) {
      newExpanded.delete(ideaId);
    } else {
      newExpanded.add(ideaId);
    }
    setExpandedRows(newExpanded);
  };

  const getSortIcon = (column) => {
    if (sortConfig.key !== column) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig.direction === 'asc'
      ? <Icon name="ArrowUp" size={14} className="text-primary" />
      : <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleViewDetails = (ideaId) => {
    router.push(`/idea-details?id=${ideaId}`);
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block">
        <div className="bg-muted/50 border-b border-border">
          <div className="grid grid-cols-12 gap-4 px-6 py-3 text-sm font-medium text-muted-foreground">
            <div className="col-span-1" />
            <div className="col-span-3 flex items-center space-x-1 cursor-pointer hover:text-foreground" onClick={() => handleSort('title')}>
              <span>Title</span>
              {getSortIcon('title')}
            </div>
            <div className="col-span-2 flex items-center space-x-1 cursor-pointer hover:text-foreground" onClick={() => handleSort('submitter')}>
              <span>Submitter</span>
              {getSortIcon('submitter')}
            </div>
            <div className="col-span-2 flex items-center space-x-1 cursor-pointer hover:text-foreground" onClick={() => handleSort('businessArea')}>
              <span>Business Area</span>
              {getSortIcon('businessArea')}
            </div>
            <div className="col-span-1 flex items-center space-x-1 cursor-pointer hover:text-foreground" onClick={() => handleSort('status')}>
              <span>Status</span>
              {getSortIcon('status')}
            </div>
            <div className="col-span-1 flex items-center space-x-1 cursor-pointer hover:text-foreground" onClick={() => handleSort('priority')}>
              <span>Priority</span>
              {getSortIcon('priority')}
            </div>
            <div className="col-span-2 flex items-center space-x-1 cursor-pointer hover:text-foreground" onClick={() => handleSort('submissionDate')}>
              <span>Submitted</span>
              {getSortIcon('submissionDate')}
            </div>
          </div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-border">
          {ideas.map((idea) => (
            <div key={idea.id}>
              <div className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-muted/30">
                <div className="col-span-1 flex items-center">
                  <Button variant="ghost" size="icon" onClick={() => toggleRowExpansion(idea.id)} className="w-6 h-6">
                    <Icon name={expandedRows.has(idea.id) ? "ChevronDown" : "ChevronRight"} size={14} />
                  </Button>
                </div>
                <div className="col-span-3">
                  <h3 className="font-medium text-foreground line-clamp-2">{idea.title}</h3>
                </div>
                <div className="col-span-2 flex items-center space-x-2">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs text-white font-medium">
                    {idea.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="text-sm text-foreground">{idea.name}</span>
                </div>
                <div className="col-span-2 text-sm text-muted-foreground capitalize">
                  {idea.businessArea.replace('-', ' ')}
                </div>
                <div className="col-span-1">
                  <StatusBadge status={idea.ideaStatus} />
                </div>
                <div className="col-span-1">
                  <PriorityBadge priority={idea.priority} />
                </div>
                <div className="col-span-2 text-sm text-muted-foreground">
                  {formatDate(idea.createdAt)}
                </div>
              </div>

              {expandedRows.has(idea.id) && (
                <div className="px-6 py-4 bg-muted/20 border-t border-border">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-1" />
                    <div className="col-span-8">
                      <p className="text-sm text-muted-foreground mb-3">
                        <strong>Idea Description:</strong> {idea.ideaDescription}
                      </p>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewDetails(idea.id)}
                          iconName="Eye"
                          iconPosition="left"
                        >
                          View Details
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="MessageCircle"
                          iconPosition="left"
                        >
                          Add Comment
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden divide-y divide-border">
        {ideas.map((idea) => (
          <div key={idea.id} className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-medium text-foreground line-clamp-2 flex-1 mr-2">
                {idea.title}
              </h3>
              <Button variant="ghost" size="icon" onClick={() => toggleRowExpansion(idea.id)} className="w-8 h-8">
                <Icon name={expandedRows.has(idea.id) ? "ChevronDown" : "ChevronRight"} size={16} />
              </Button>
            </div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                {idea.name.split(' ').map(n => n[0]).join('')}
              </div>
              <span className="text-sm text-muted-foreground">{idea.name}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground capitalize">
                {idea.businessArea.replace('-', ' ')}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatDate(idea.createdAt)}
              </span>
            </div>
            <div className="flex items-center space-x-2 mb-3">
              <StatusBadge status={idea.ideaStatus} />
              <PriorityBadge priority={idea.priority} />
            </div>

            {expandedRows.has(idea.id) && (
              <div className="pt-3 border-t border-border">
                <p className="text-sm text-muted-foreground mb-3">
                  <strong>Summary:</strong> {idea.ideaDescription}
                </p>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewDetails(idea.id)}
                    iconName="Eye"
                    iconPosition="left"
                  >
                    View
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="MessageCircle"
                    iconPosition="left"
                  >
                    Comment
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {ideas.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No ideas found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search criteria or filters
          </p>
          <Button variant="outline" onClick={onExport}>
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default IdeasTable;
