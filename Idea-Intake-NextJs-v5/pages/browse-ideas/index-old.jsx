import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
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

  // Mock data for ideas
  const mockIdeas = [
    {
      id: 1,
      title: "AI-Powered Customer Service Chatbot",
      submitter: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      businessArea: "technology",
      status: "under-review",
      priority: "high",
      submissionDate: "2024-07-10T10:30:00Z",
      summary: "Implement an AI chatbot to handle 80% of customer inquiries automatically, reducing response time and operational costs.",
      problemStatement: `Our customer service team is overwhelmed with repetitive inquiries that could be automated.\nCustomers wait an average of 15 minutes for responses during peak hours.\nThis leads to decreased satisfaction and increased operational costs.`,
      solution: `Deploy a sophisticated AI chatbot using natural language processing to handle common inquiries.\nIntegrate with existing CRM systems for personalized responses.\nProvide seamless handoff to human agents for complex issues.`,
      valueProposition: "Reduce customer service costs by 40% while improving response times by 90%",
      serviceLine: "Customer Experience",
      partners: "Microsoft Azure AI, Zendesk"
    },
    {
      id: 2,
      title: "Remote Work Productivity Dashboard",
      submitter: "Michael Chen",
      email: "michael.chen@company.com",
      businessArea: "hr",
      status: "approved",
      priority: "medium",
      submissionDate: "2024-07-08T14:15:00Z",
      summary: "Create a comprehensive dashboard to track and improve remote work productivity across all departments.",
      problemStatement: `Managing remote team productivity is challenging without proper visibility.\nManagers lack insights into team performance and bottlenecks.\nEmployees need better tools to track their own productivity and goals.`,
      solution: `Develop a centralized dashboard showing key productivity metrics.\nIntegrate with existing tools like Slack, Jira, and Google Workspace.\nProvide actionable insights and recommendations for improvement.`,
      valueProposition: "Increase team productivity by 25% through better visibility and data-driven decisions",
      serviceLine: "Human Resources",
      partners: "Tableau, Microsoft Power BI"
    },
    {
      id: 3,
      title: "Sustainable Office Energy Management",
      submitter: "Emma Rodriguez",
      email: "emma.rodriguez@company.com",
      businessArea: "operations",
      status: "implemented",
      priority: "high",
      submissionDate: "2024-07-05T09:45:00Z",
      summary: "Implement IoT sensors and smart controls to optimize energy consumption across all office locations.",
      problemStatement: `Energy costs are rising significantly across all office locations.\nCurrent systems lack automation and real-time monitoring.\nWe need to meet corporate sustainability goals while reducing operational costs.`,
      solution: `Install IoT sensors for real-time energy monitoring.\nImplement smart HVAC and lighting controls.\nCreate automated systems that adjust based on occupancy and weather.`,
      valueProposition: "Reduce energy costs by 30% while achieving carbon neutrality goals",
      serviceLine: "Facilities Management",
      partners: "Honeywell, Siemens"
    },
    {
      id: 4,
      title: "Digital Marketing Attribution Platform",
      submitter: "David Kim",
      email: "david.kim@company.com",
      businessArea: "marketing",
      status: "submitted",
      priority: "medium",
      submissionDate: "2024-07-12T16:20:00Z",
      summary: "Build a unified platform to track customer journey across all digital touchpoints for better ROI measurement.",
      problemStatement: `Current marketing attribution is fragmented across multiple tools.\nDifficult to measure true ROI of marketing campaigns.\nLack of unified customer journey visibility affects budget allocation decisions.`,
      solution: `Create a centralized attribution platform integrating all marketing channels.\nImplement advanced analytics for customer journey mapping.\nProvide real-time ROI dashboards for campaign optimization.`,
      valueProposition: "Improve marketing ROI by 35% through better attribution and optimization",
      serviceLine: "Digital Marketing",
      partners: "Google Analytics, Adobe Analytics"
    },
    {
      id: 5,
      title: "Automated Financial Reporting System",
      submitter: "Lisa Thompson",
      email: "lisa.thompson@company.com",
      businessArea: "finance",
      status: "rejected",
      priority: "low",
      submissionDate: "2024-07-03T11:30:00Z",
      summary: "Automate monthly financial reporting processes to reduce manual work and improve accuracy.",
      problemStatement: `Monthly financial reporting takes 5 days of manual work.\nHigh risk of human errors in calculations and data entry.\nDelayed reporting affects business decision-making timelines.`,
      solution: `Implement automated data extraction from all financial systems.\nCreate standardized report templates with dynamic data population.\nSet up automated validation and exception handling.`,
      valueProposition: "Reduce reporting time by 80% while eliminating manual errors",
      serviceLine: "Financial Operations",
      partners: "SAP, Oracle"
    },
    {
      id: 6,
      title: "Employee Wellness Mobile App",
      submitter: "James Wilson",
      email: "james.wilson@company.com",
      businessArea: "hr",
      status: "on-hold",
      priority: "medium",
      submissionDate: "2024-07-01T13:45:00Z",
      summary: "Develop a mobile app to promote employee wellness through fitness tracking, mental health resources, and team challenges.",
      problemStatement: `Employee wellness programs have low engagement rates.\nLack of convenient access to wellness resources.\nDifficulty in tracking and measuring wellness program effectiveness.`,
      solution: `Create a mobile app with fitness tracking and wellness challenges.\nIntegrate mental health resources and counseling booking.\nImplement gamification to increase engagement and participation.`,
      valueProposition: "Increase wellness program participation by 60% and reduce healthcare costs",
      serviceLine: "Employee Benefits",
      partners: "Fitbit, Headspace"
    },
    {
      id: 7,
      title: "Supply Chain Optimization Algorithm",
      submitter: "Maria Garcia",
      email: "maria.garcia@company.com",
      businessArea: "operations",
      status: "under-review",
      priority: "critical",
      submissionDate: "2024-07-11T08:15:00Z",
      summary: "Implement machine learning algorithms to optimize supply chain logistics and reduce delivery times.",
      problemStatement: `Current supply chain processes are inefficient and costly.\nFrequent delays in product deliveries affect customer satisfaction.\nLack of predictive capabilities for demand forecasting.`,
      solution: `Deploy ML algorithms for demand prediction and route optimization.\nImplement real-time tracking and automated decision-making.\nCreate predictive maintenance for supply chain equipment.`,
      valueProposition: "Reduce supply chain costs by 20% and improve delivery times by 40%",
      serviceLine: "Supply Chain",
      partners: "AWS, Google Cloud AI"
    },
    {
      id: 8,
      title: "Customer Feedback Analysis Platform",
      submitter: "Robert Brown",
      email: "robert.brown@company.com",
      businessArea: "customer-service",
      status: "approved",
      priority: "high",
      submissionDate: "2024-07-09T15:30:00Z",
      summary: "Create an AI-powered platform to analyze customer feedback from all channels and provide actionable insights.",
      problemStatement: `Customer feedback is scattered across multiple channels.\nManual analysis is time-consuming and inconsistent.\nDifficult to identify trends and prioritize improvement areas.`,
      solution: `Implement NLP for automated sentiment analysis across all channels.\nCreate unified dashboard for feedback visualization.\nProvide automated alerts for critical issues and trending topics.`,
      valueProposition: "Improve customer satisfaction by 25% through faster issue resolution",
      serviceLine: "Customer Experience",
      partners: "IBM Watson, Salesforce"
    }
  ];

  // Filter and sort ideas
  const filteredAndSortedIdeas = useMemo(() => {
    let filtered = mockIdeas.filter(idea => {
      // Search filter
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        const searchableFields = [
          idea.title,
          idea.submitter,
          idea.summary,
          idea.problemStatement,
          idea.solution,
          idea.email
        ].join(' ').toLowerCase();
        
        if (!searchableFields.includes(searchTerm)) {
          return false;
        }
      }

      // Business area filter
      if (filters.businessAreas.length > 0 && !filters.businessAreas.includes(idea.businessArea)) {
        return false;
      }

      // Status filter
      if (filters.status && idea.status !== filters.status) {
        return false;
      }

      // Priority filter
      if (filters.priority && idea.priority !== filters.priority) {
        return false;
      }

      // Date range filter
      if (filters.dateFrom || filters.dateTo) {
        const ideaDate = new Date(idea.submissionDate);
        if (filters.dateFrom && ideaDate < new Date(filters.dateFrom)) {
          return false;
        }
        if (filters.dateTo && ideaDate > new Date(filters.dateTo)) {
          return false;
        }
      }

      return true;
    });

    // Sort ideas
    filtered.sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      // Handle date sorting
      if (sortConfig.key === 'submissionDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      // Handle string sorting
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return filtered;
  }, [filters, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedIdeas.length / itemsPerPage);
  const paginatedIdeas = filteredAndSortedIdeas.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      businessAreas: [],
      status: '',
      priority: '',
      dateFrom: '',
      dateTo: ''
    });
  };

  const handleSort = (newSortConfig) => {
    setSortConfig(newSortConfig);
  };

  const handleExport = (exportConfig) => {
    // Mock export functionality
    console.log('Exporting ideas with config:', exportConfig);
    
    // Simulate file download
    const filename = `ideas-export-${new Date().toISOString().split('T')[0]}.${exportConfig.format}`;
    
    // Create mock download
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent('Mock export data'));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-16">
        <div className="flex h-[calc(100vh-4rem)]">
          {/* Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
            isOpen={isFilterOpen}
            onToggle={() => setIsFilterOpen(!isFilterOpen)}
          />

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              <div className="p-6">
                {/* <Breadcrumb /> */}
                
                {/* Header */}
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
                    
                    <Button
                      variant="outline"
                      onClick={() => setIsExportModalOpen(true)}
                      iconName="Download"
                      iconPosition="left"
                    >
                      Export
                    </Button>
                  </div>
                </div>

                {/* Results Summary */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground">
                      {filteredAndSortedIdeas.length.toLocaleString()} ideas found
                    </span>
                    
                    {(filters.search || filters.businessAreas.length > 0 || filters.status || filters.priority || filters.dateFrom || filters.dateTo) && (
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

                {/* Ideas Table */}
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

      {/* Export Modal */}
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