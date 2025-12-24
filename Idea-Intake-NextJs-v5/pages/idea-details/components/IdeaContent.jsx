import React from 'react';
import Icon from '../../../components/AppIcon';

const IdeaContent = ({ idea }) => {
  const contentSections = [
    {
      title: 'Core Concepts',
      content: idea?.coreConcepts,
      icon: 'BookOpen'
    },
    {
      title: 'Data Require',
      content: idea?.dataRequire,
      icon: 'Database'
    },
    {
      title: 'Area of Technical Exploration',
      content: idea?.areaOfTechincalExploration,
      icon: 'Code2'
    },
    {
      title: 'Expected Outcomes',
      content: idea?.expectedOutcomue,
      icon: 'CheckCircle'
    }
  ];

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
      <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
        <Icon name="FileText" size={20} className="mr-2" />
        Idea Details
      </h2>

      <div className="space-y-8">
        {contentSections.map((section, index) => (
          section.content && (
            <div key={index} className="border-l-4 border-primary/20 pl-6">
              <h3 className="text-lg font-medium text-foreground mb-3 flex items-center">
                <Icon name={section.icon} size={18} className="mr-2 text-primary" />
                {section.title}
              </h3>
              <div className="prose prose-sm max-w-none text-muted-foreground">
                <p className="leading-relaxed whitespace-pre-wrap">{section.content}</p>
              </div>
            </div>
          )
        ))}

        {/* Timeline Information  */}
        {(idea?.startTime || idea?.completeTime) && (
          <div className="border-l-4 border-primary/20 pl-6">
            <h3 className="text-lg font-medium text-foreground mb-3 flex items-center">
              <Icon name="Clock" size={18} className="mr-2 text-primary" />
              Timeline
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {idea.startTime && (
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm font-medium text-foreground mb-1">Expected Start Date</p>
                  <p className="text-sm text-muted-foreground">{formatDateWithComma(idea?.startTime)}</p>
                </div>
              )}
              {idea.completeTime && (
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm font-medium text-foreground mb-1">Expected End Date</p>
                  <p className="text-sm text-muted-foreground">{formatDateWithComma(idea.completeTime)}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Service Line and Partners */}
        {(idea.serviceLine || idea.partnerNames) && (
          <div className="border-l-4 border-primary/20 pl-6">
            <h3 className="text-lg font-medium text-foreground mb-3 flex items-center">
              <Icon name="Users" size={18} className="mr-2 text-primary" />
              Collaboration Details
            </h3>
            <div className="space-y-4">
              {idea.serviceLine && (
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Service Line</p>
                  <p className="text-sm text-muted-foreground">{idea.serviceLine}</p>
                </div>
              )}
              {idea.partnerNames && (
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Partner Names</p>
                  <p className="text-sm text-muted-foreground">{idea.partnerNames}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IdeaContent;