'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

const RecentIdeasTable = () => {
  const [sortConfig, setSortConfig] = useState({ key: 'submissionDate', direction: 'desc' });
  const [searchTerm, setSearchTerm] = useState('');

  const mockIdeas = [
    {
      id: 1,
      title: "AI-Powered Customer Service Chatbot",
      businessArea: "Customer Service",
      status: "In Review",
      priority: "High",
      submissionDate: "2025-01-10",
      summary: "Implement an AI chatbot to handle 80% of customer inquiries automatically"
    },
    {
      id: 2,
      title: "Remote Work Productivity Dashboard",
      businessArea: "Human Resources",
      status: "Approved",
      priority: "Medium",
      submissionDate: "2025-01-08",
      summary: "Create a comprehensive dashboard to track and improve remote work productivity"
    },
    {
      id: 3,
      title: "Sustainable Packaging Initiative",
      businessArea: "Operations",
      status: "Pending",
      priority: "High",
      submissionDate: "2025-01-05",
      summary: "Transition to eco-friendly packaging materials to reduce environmental impact"
    },
    {
      id: 4,
      title: "Mobile App for Field Sales",
      businessArea: "Sales",
      status: "Draft",
      priority: "Low",
      submissionDate: "2025-01-03",
      summary: "Develop a mobile application to streamline field sales processes"
    },
    {
      id: 5,
      title: "Automated Inventory Management",
      businessArea: "Operations",
      status: "Rejected",
      priority: "Medium",
      submissionDate: "2024-12-28",
      summary: "Implement automated systems to optimize inventory levels and reduce waste"
    }
  ];

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedIdeas = useMemo(() => {
    let sortableIdeas = [...mockIdeas];
    if (sortConfig.key) {
      sortableIdeas.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableIdeas;
  }, [sortConfig]);

  const filteredIdeas = sortedIdeas.filter((idea) =>
    idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    idea.businessArea.toLowerCase().includes(searchTerm.toLowerCase()) ||
    idea.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig.direction === 'asc'
      ? <Icon name="ArrowUp" size={14} className="text-primary" />
      : <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">My Recent Ideas</h3>
          <Link href="/browse-ideas">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </div>

        <div className="relative">
          <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search ideas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              {['title', 'businessArea', 'status', 'priority', 'submissionDate'].map((key) => (
                <th key={key} className="px-6 py-3 text-left">
                  <button
                    onClick={() => handleSort(key)}
                    className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                  >
                    <span>{key === 'submissionDate' ? 'Submitted' : key.charAt(0).toUpperCase() + key.slice(1)}</span>
                    {getSortIcon(key)}
                  </button>
                </th>
              ))}
              <th className="px-6 py-3 text-right text-sm font-medium text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredIdeas.map((idea) => (
              <tr key={idea.id} className="hover:bg-muted/30 transition-smooth">
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-foreground">{idea.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">{idea.summary}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">{idea.businessArea}</td>
                <td className="px-6 py-4">
                  <StatusBadge status={idea.status} />
                </td>
                <td className="px-6 py-4">
                  <PriorityBadge priority={idea.priority} />
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {new Date(idea.submissionDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end space-x-2">
                    <Link href={`/idea-details?id=${idea.id}`}>
                      <Button variant="ghost" size="sm">
                        <Icon name="Eye" size={16} />
                      </Button>
                    </Link>
                    {idea.status === 'Draft' && (
                      <Link href={`/submit-idea?edit=${idea.id}`}>
                        <Button variant="ghost" size="sm">
                          <Icon name="Edit" size={16} />
                        </Button>
                      </Link>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredIdeas.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No ideas found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default RecentIdeasTable;
