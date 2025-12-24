import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ActionButtons = ({ idea, currentUser, onStatusUpdate, onEdit, onShare }) => {
  const [isStatusUpdating, setIsStatusUpdating] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const statusOptions = [
    { value: 'pending', label: 'Pending Review' },
    { value: 'under review', label: 'Under Review' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'high', label: 'High Priority' }
  ];

  const handleStatusChange = async (newStatus) => {
    setIsStatusUpdating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    onStatusUpdate(newStatus);
    setIsStatusUpdating(false);
    setShowStatusDropdown(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    // Mock export functionality
    console.log('Exporting idea details...');
  };

  const isSubmitter = currentUser.id === idea.submitter.id;
  const isAdmin = currentUser.role === 'admin' || currentUser.role === 'Innovation Manager';

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
        <Icon name="Settings" size={20} className="mr-2" />
        Actions
      </h2>

      <div className="space-y-6">
        {/* Status Management - Admin Only */}
        {isAdmin && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Status Management</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <Select
                  label="Update Status"
                  options={statusOptions}
                  value={idea.status}
                  onChange={handleStatusChange}
                  disabled={isStatusUpdating}
                />
              </div>
              <div className="flex-1">
                <Select
                  label="Priority Level"
                  options={priorityOptions}
                  value={idea.priority}
                  onChange={(newPriority) => console.log('Priority updated:', newPriority)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Primary Actions */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Primary Actions</h3>
          <div className="flex flex-wrap gap-3">
            {isSubmitter && (
              <Button
                variant="default"
                onClick={onEdit}
                iconName="Edit"
                iconPosition="left"
                iconSize={16}
              >
                Edit Idea
              </Button>
            )}
            
            <Button
              variant="outline"
              onClick={onShare}
              iconName="Share"
              iconPosition="left"
              iconSize={16}
            >
              Share
            </Button>
            
            <Button
              variant="outline"
              onClick={handlePrint}
              iconName="Printer"
              iconPosition="left"
              iconSize={16}
            >
              Print
            </Button>
            
            <Button
              variant="outline"
              onClick={handleExport}
              iconName="Download"
              iconPosition="left"
              iconSize={16}
            >
              Export
            </Button>
          </div>
        </div>

        {/* Secondary Actions */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-foreground">Additional Actions</h3>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="ghost"
              iconName="Flag"
              iconPosition="left"
              iconSize={16}
            >
              Report Issue
            </Button>
            
            <Button
              variant="ghost"
              iconName="Bookmark"
              iconPosition="left"
              iconSize={16}
            >
              Save to Favorites
            </Button>
            
            <Button
              variant="ghost"
              iconName="Bell"
              iconPosition="left"
              iconSize={16}
            >
              Follow Updates
            </Button>
          </div>
        </div>

        {/* Danger Zone - Admin Only */}
        {isAdmin && (
          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-sm font-medium text-error">Danger Zone</h3>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="destructive"
                iconName="Archive"
                iconPosition="left"
                iconSize={16}
              >
                Archive Idea
              </Button>
              
              <Button
                variant="destructive"
                iconName="Trash2"
                iconPosition="left"
                iconSize={16}
              >
                Delete Idea
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActionButtons;