import React from 'react';
import Icon from '../../../components/AppIcon';

const SearchFilters = ({
  searchName,
  setSearchName,
  searchIdOrTitle,
  setSearchIdOrTitle,
  selectedPriority,
  setSelectedPriority,
  selectedStatus,
  setSelectedStatus,
  statuses
}) => {
  const clearAllFilters = () => {
    setSearchName("");
    setSearchIdOrTitle("");
    setSelectedPriority("");
    setSelectedStatus("");
  };

  const hasActiveFilters = searchName || searchIdOrTitle || selectedPriority || selectedStatus;

  return (
    <div className="bg-card border border-border rounded-md p-3 mb-4">
      <div className="flex items-center justify-between mb-1">
        {/* <div className="flex items-center">
          <Icon name="Search" size={14} className="text-muted-foreground mr-1" />
          <h3 className="text-sm font-medium text-foreground">Search & Filter</h3>
        </div> */}
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-xs text-primary hover:text-primary/80 transition-smooth flex items-center"
          >
            <Icon name="X" size={14} className="mr-1" />
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
        {/* Name Filter */}
        <div>
          <label className="block text-xs font-medium text-foreground mb-1">
            Search by Name
          </label>
          <div className="relative">
            <Icon 
              name="User" 
              size={14} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Submitted To..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 border border-border rounded-md bg-input text-xs text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
            />
          </div>
        </div>

        {/* ID/Title Filter */}
        <div>
          <label className="block text-xs font-medium text-foreground mb-1">
            Search by ID/Title
          </label>
          <div className="relative">
            <Icon 
              name="FileText" 
              size={14} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="ID or Title..."
              value={searchIdOrTitle}
              onChange={(e) => setSearchIdOrTitle(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 border border-border rounded-md bg-input text-xs text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
            />
          </div>
        </div>

        {/* Priority Filter */}
        <div>
          <label className="block text-xs font-medium text-foreground mb-1">
            Priority
          </label>
          <div className="relative">
            <Icon 
              name="AlertCircle" 
              size={14} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            />
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full pl-9 pr-8 py-1.5 border border-border rounded-md bg-input text-xs text-foreground focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth appearance-none"
            >
              <option value="">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <Icon 
              name="ChevronDown" 
              size={14} 
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-xs font-medium text-foreground mb-1">
            Status
          </label>
          <div className="relative">
            <Icon 
              name="Tag" 
              size={14} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full pl-9 pr-8 py-1.5 border border-border rounded-md bg-input text-xs text-foreground focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth appearance-none"
            >
              <option value="">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <Icon 
              name="ChevronDown" 
              size={14} 
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
