import React, { useState, useEffect, useMemo } from 'react';
import { useQuery,gql } from '@apollo/client';

import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import FilterSidebar from './components/FilterSidebar';
import IdeasTable from './components/IdeasTable';
import ExportModal from './components/ExportModal';
import Pagination from './components/Pagination';

const BrowseIdeas = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [sortConfig, setSortConfig] = useState({ key: 'submissionDate', direction: 'desc' });
  const [filters, setFilters] = useState({
    search: '',
    businessAreas: [],
    status: '',
    priority: '',
    dateFrom: '',
    dateTo: ''
  });

  const GET_ALL_IDEAS = gql`
  query GetAllIdeas {
    ideas(filters: { ideaStatus : { ne: "draft" } } pagination: { limit: 1000 }) {
          documentId
          title
          name
          email
          businessArea
          ideaStatus
          priority
          createdAt
          ideaDescription
          problemStatement
          solution
          uniqueValueProposition
          serviceLine
          sponsorNames
        }
      }    
`;
  const { data, loading, error } = useQuery(GET_ALL_IDEAS, { fetchPolicy: 'network-only' });

  // Map GraphQL response: use documentId as id
  const ideas = useMemo(() => {
    if (!data || !data.ideas) return [];

    return data.ideas.map((item) => {
      const idea = item;
      return {
        ...idea,
        id: idea.documentId, // replace id with documentId
      };
    });
  }, [data]);

  console.log("total idea re", ideas.length);
  // Apply filters and sorting
  const filteredAndSortedIdeas = useMemo(() => {
    let filtered = ideas.filter((idea) => {
      const { search, businessAreas, status, priority, dateFrom, dateTo } = filters;

      // Search
      if (search) {
        const searchTerm = search.toLowerCase();
        const text = [
          idea.title,
          idea.name,
          idea.ideaDescription,
          idea.problemStatement,
          idea.solution,
          idea.email
        ].join(' ').toLowerCase();
        if (!text.includes(searchTerm)) return false;
      }

      // Filters
      if (businessAreas.length && !businessAreas.includes(idea.businessArea)) return false;
      if (status && idea.ideaStatus !== status) return false;
      if (priority && idea.priority !== priority) return false;

      // Date range
      const ideaDate = new Date(idea.createdAt);
      if (dateFrom && ideaDate < new Date(dateFrom)) return false;
      if (dateTo && ideaDate > new Date(dateTo)) return false;

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (sortConfig.key === 'submissionDate') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      } else if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [ideas, filters, sortConfig]);


  // Pagination
  const totalPages = Math.ceil(filteredAndSortedIdeas.length / itemsPerPage);
  const paginatedIdeas = filteredAndSortedIdeas.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

    console.log("Total ideas:", filteredAndSortedIdeas.length);
console.log("Current page:", currentPage, "Total pages:", totalPages);
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleFiltersChange = (newFilters) => setFilters(newFilters);
  const handleClearFilters = () =>
    setFilters({
      search: '',
      businessAreas: [],
      status: '',
      priority: '',
      dateFrom: '',
      dateTo: ''
    });

  const handleSort = (newSortConfig) => setSortConfig(newSortConfig);
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newCount) => {
    setItemsPerPage(newCount);
    setCurrentPage(1);
  };

  const handleExport = (exportConfig) => {
    const filename = `ideas-export-${new Date().toISOString().split('T')[0]}.${exportConfig.format}`;
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent('Exported ideas'));
    element.setAttribute('download', filename);
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (loading) return <div className="p-6">Loading ideas...</div>;
  if (error) return <div className="p-6 text-red-500">Error: {error.message}</div>;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="flex h-[calc(100vh-4rem)]">
          <FilterSidebar
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
            isOpen={isFilterOpen}
            onToggle={() => setIsFilterOpen(!isFilterOpen)}
          />

          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              <div className="p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground mb-2">Browse Ideas</h1>
                    <p className="text-muted-foreground">
                      Discover and explore innovative ideas from across the organization
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                    <Button
                      variant="outline"
                      onClick={() => setIsFilterOpen(true)}
                      iconName="Filter"
                      iconPosition="left"
                      className="lg:hidden"
                    >
                      Filters
                    </Button>
                    {/* <Button
                      variant="outline"
                      onClick={() => setIsExportModalOpen(true)}
                      iconName="Download"
                      iconPosition="left"
                    >
                      Export
                    </Button> */}
                  </div>
                </div>

                {/* Summary */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground">
                      {filteredAndSortedIdeas.length.toLocaleString()} ideas found
                    </span>
                    {(filters.search || filters.businessAreas.length || filters.status || filters.priority || filters.dateFrom || filters.dateTo) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleClearFilters}
                        iconName="X"
                        iconPosition="left"
                      >
                        Clear filters
                      </Button>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="ArrowUpDown" size={16} />
                    <span>
                      Sorted by {sortConfig.key} ({sortConfig.direction})
                    </span>
                  </div>
                </div>

                {/* Table */}
                <IdeasTable
                  ideas={paginatedIdeas}
                  sortConfig={sortConfig}
                  onSort={handleSort}
                  onExport={() => setIsExportModalOpen(true)}
                />
              </div>
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredAndSortedIdeas.length}
              itemsPerPage={itemsPerPage}
              onPageChange={handlePageChange}
              onItemsPerPageChange={handleItemsPerPageChange}
            />
          </div>
        </div>
      </div>

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExport}
        totalIdeas={filteredAndSortedIdeas.length}
      />
    </div>
  );
};

export default BrowseIdeas;
