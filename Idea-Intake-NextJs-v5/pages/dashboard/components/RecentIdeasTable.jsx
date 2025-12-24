'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useQuery, gql } from '@apollo/client';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

const GET_IDEAS = gql`
  query GetIdeas {
    ideas(sort: "createdAt:desc", pagination: { limit: 10 }) {
      documentId
      title
      businessArea
      ideaStatus
      priority
      createdAt
      oneSentenceSummary
    }
  }
`;

const RecentIdeasTable = () => {
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [searchTerm, setSearchTerm] = useState('');
  const { data, loading, error } = useQuery(GET_IDEAS, { fetchPolicy: 'network-only' });

  if (error) {
    console.error('GraphQL Error:', error);
    return <p className="p-4 text-red-500">Error loading ideas: {error.message}</p>;
  }

  const ideas = useMemo(() => {
    if (!data?.ideas) return [];
    return data.ideas.map((item) => ({
      id: item.documentId,
      title: item.title,
      businessArea: item.businessArea,
      status: item.ideaStatus,
      priority: item.priority,
      submissionDate: item.createdAt,
      summary: item.oneSentenceSummary,
    }));
  }, [data]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const sortedIdeas = useMemo(() => {
    let sortableIdeas = [...ideas];
    if (sortConfig.key) {
      sortableIdeas.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableIdeas;
  }, [ideas, sortConfig]);

  const filteredIdeas = sortedIdeas.filter((idea) =>
    idea.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    idea.businessArea?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    idea.status?.toLowerCase().includes(searchTerm.toLowerCase())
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
    <div className="bg-card border border-border rounded-2xl shadow-sm">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base md:text-lg font-semibold text-foreground">My Recent Ideas</h3>
          <Link href="/browse-ideas">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>

        <div className="relative">
          <Icon
            name="Search"
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search ideas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-md border border-border bg-background text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {['title', 'businessArea', 'status', 'priority', 'submissionDate'].map((key) => (
                <th key={key} className="px-4 py-3 text-left whitespace-nowrap">
                  <button
                    onClick={() => handleSort(key)}
                    className="flex items-center space-x-1 font-medium text-foreground hover:text-primary"
                  >
                    <span>{key === 'submissionDate' ? 'Submitted' : key.charAt(0).toUpperCase() + key.slice(1)}</span>
                    {getSortIcon(key)}
                  </button>
                </th>
              ))}
              <th className="px-4 py-3 text-right text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredIdeas.map((idea) => (
              <tr key={idea.id} className="hover:bg-muted/20 transition">
                <td className="px-4 py-3">
                  <div>
                    <div className="font-medium text-foreground">{idea.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{idea.summary}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{idea.businessArea}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={idea.status} />
                </td>
                <td className="px-4 py-3">
                  <PriorityBadge priority={idea.priority} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {new Date(idea.submissionDate).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end space-x-2">
                    <Link href={`/idea-details?id=${idea.id}`}>
                      <Button variant="ghost" size="icon-sm">
                        <Icon name="Eye" size={16} />
                      </Button>
                    </Link>
                    {idea.status?.toLowerCase() === 'draft' && (
                      <Link href={`/submit-idea?edit=${idea.id}`}>
                        <Button variant="ghost" size="icon-sm">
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

        {filteredIdeas.length === 0 && (
          <div className="p-6 text-center">
            <Icon name="Search" size={40} className="mx-auto text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground">No ideas found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentIdeasTable;
