'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/AppIcon';
import Button from '@/components/ui/Button';
import { useQuery, gql } from '@apollo/client';

const GET_DRAFT_IDEAS = gql`
  query GetDraftIdeas {
    ideas(filters: { ideaStatus: { eq: "draft" } }, sort: "updatedAt:desc",
     pagination: { limit: 5 }) {        
          documentId
          title
          businessArea
          updatedAt
      } 
  }
`;

const QuickActionsPanel = () => {
  const { loading, error, data } = useQuery(GET_DRAFT_IDEAS);

  const drafts = data?.ideas || [];
  
  console.log('draft ins', drafts);
  const mockDrafts = [
    {
      id: 1,
      title: "Employee Wellness Program",
      lastModified: "2025-01-12",
      businessArea: "Human Resources"
    },
    {
      id: 2,
      title: "Digital Marketing Automation",
      lastModified: "2025-01-10",
      businessArea: "Marketing"
    }
  ];

  const mockNotifications = [
    {
      id: 1,
      type: "status_update",
      title: "Idea Status Updated",
      message: "Your idea 'AI-Powered Customer Service Chatbot' is now in review",
      timestamp: "2025-01-14T10:30:00Z",
      read: false
    },
    {
      id: 2,
      type: "approval",
      title: "Idea Approved",
      message: "Congratulations! Your idea 'Remote Work Productivity Dashboard' has been approved",
      timestamp: "2025-01-13T14:15:00Z",
      read: false
    },
    {
      id: 3,
      type: "comment",
      title: "New Comment",
      message: "Manish Dave commented on your idea 'Sustainable Packaging Initiative'",
      timestamp: "2025-01-12T09:45:00Z",
      read: true
    }
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'status_update':
        return 'Clock';
      case 'approval':
        return 'CheckCircle';
      case 'comment':
        return 'MessageCircle';
      default:
        return 'Bell';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now.getTime() - time.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Submit New Idea */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <Link href="/submit-idea">
          <Button variant="default" fullWidth iconName="Plus" iconPosition="left">
            Submit New Idea
          </Button>
        </Link>
      </div>

      {/* Saved Drafts */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Saved Drafts</h3>
          <span className="text-sm text-muted-foreground">{drafts.length}</span>
        </div>

        {drafts.length > 0 ? (
          <div className="space-y-3">
            {drafts.map((draft) => (
              <div key={draft.documentId} className="p-3 border border-border rounded-md hover:bg-muted/30 transition-smooth">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground truncate">{draft.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{draft.businessArea}</p>
                    <p className="text-xs text-muted-foreground">
                      Modified {new Date(draft.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Link href={`/submit-idea?edit=${draft.documentId}`}>
                    <Button variant="ghost" size="sm">
                      <Icon name="Edit" size={14} />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
            <Link href="/submit-idea?drafts=true">
              <Button variant="outline" size="sm" fullWidth>
                View All Drafts
              </Button>
            </Link>
          </div>
        ) : (
          <div className="text-center py-4">
            <Icon name="FileText" size={32} className="mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">No drafts saved</p>
          </div>
        )}
      </div>

      {/* Notifications */}
      {/* <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Recent Notifications</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {mockNotifications.filter(n => !n.read).length} unread
            </span>
            <Button variant="ghost" size="sm">
              <Icon name="Settings" size={14} />
            </Button>
          </div>
        </div>

        <div className="space-y-3 max-h-64 overflow-y-auto">
          {mockNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-3 border rounded-md transition-smooth ${
                notification.read
                  ? 'border-border bg-background'
                  : 'border-primary/20 bg-primary/5'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  notification.read ? 'bg-muted' : 'bg-primary/10'
                }`}>
                  <Icon
                    name={getNotificationIcon(notification.type)}
                    size={14}
                    className={notification.read ? 'text-muted-foreground' : 'text-primary'}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-foreground">{notification.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTimeAgo(notification.timestamp)}
                  </p>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                )}
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" size="sm" fullWidth className="mt-4">
          View All Notifications
        </Button>
      </div> */}
    </div>
  );
};

export default QuickActionsPanel;
