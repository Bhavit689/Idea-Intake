import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterSidebar = ({ filters, onFiltersChange, onClearFilters, isOpen, onToggle }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const businessAreas = [
    { value: 'advisory-consulting', label: 'Advisory-Consulting' },
    { value: 'advisory-das', label: 'Advisory-DAS' },
    { value: 'audit', label: 'Audit' },
    { value: 'tax', label: 'Tax' },
    { value: 'bpg', label: 'BPG' },
    { value: 'ai-di', label: 'AI & DI' }
  ];

  const statusOptions = [
    { value: 'submitted', label: 'Submitted' },
    { value: 'under-review', label: 'Under Review' },
    { value: 'approved', label: 'Approved' },
    { value: 'in-poc', label: 'In POC' },
    { value: 'completed', label: 'Completed' },
    { value: 'withdraw', label: 'Withdraw' },
    { value: 'draft', label: 'Draft' }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' }
  ];

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleBusinessAreaChange = (area, checked) => {
    const currentAreas = localFilters.businessAreas || [];
    const updatedAreas = checked
      ? [...currentAreas, area]
      : currentAreas.filter(a => a !== area);
    handleFilterChange('businessAreas', updatedAreas);
  };

  const handleClearAll = () => {
    const clearedFilters = {
      search: '',
      businessAreas: [],
      status: '',
      priority: '',
      dateFrom: '',
      dateTo: ''
    };
    setLocalFilters(clearedFilters);
    onClearFilters();
  };

  const sidebarContent = (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <Input
          label="Search Ideas"
          type="search"
          placeholder="Search by title, description, or submitter..."
          value={localFilters.search || ''}
          onChange={(e) => handleFilterChange('search', e.target.value)}
        />
      </div>

      {/* Business Areas */}
      <div>
        <CheckboxGroup label="Business Areas">
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {businessAreas.map((area) => (
              <Checkbox
                key={area.value}
                label={area.label}
                checked={(localFilters.businessAreas || []).includes(area.value)}
                onChange={(e) => handleBusinessAreaChange(area.value, e.target.checked)}
              />
            ))}
          </div>
        </CheckboxGroup>
      </div>

      {/* Status Filter */}
      <div>
        <Select
          label="Status"
          placeholder="All statuses"
          options={statusOptions}
          value={localFilters.status || ''}
          onChange={(value) => handleFilterChange('status', value)}
          clearable
        />
      </div>

      {/* Priority Filter */}
      <div>
        <Select
          label="Priority"
          placeholder="All priorities"
          options={priorityOptions}
          value={localFilters.priority || ''}
          onChange={(value) => handleFilterChange('priority', value)}
          clearable
        />
      </div>

      {/* Date Range */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Date Range</label>
        <div className="space-y-2">
          <Input
            type="date"
            placeholder="From date"
            value={localFilters.dateFrom || ''}
            onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
          />
          <Input
            type="date"
            placeholder="To date"
            value={localFilters.dateTo || ''}
            onChange={(e) => handleFilterChange('dateTo', e.target.value)}
          />
        </div>
      </div>

      {/* Clear Filters */}
      <div className="pt-4 border-t border-border">
        <Button
          variant="outline"
          fullWidth
          onClick={handleClearAll}
          iconName="X"
          iconPosition="left"
        >
          Clear All Filters
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 bg-card border-r border-border p-6 h-full overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
        </div>
        {sidebarContent}
      </div>

      {/* Mobile/Tablet Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50" onClick={onToggle}>
          <div 
            className="absolute left-0 top-0 bottom-0 w-80 bg-card border-r border-border p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-foreground">Filters</h2>
              <Button variant="ghost" size="icon" onClick={onToggle}>
                <Icon name="X" size={20} />
              </Button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default FilterSidebar;