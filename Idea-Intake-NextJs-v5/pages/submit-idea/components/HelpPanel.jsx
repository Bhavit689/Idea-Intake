import React from 'react';
import Icon from '../../../components/AppIcon';

const HelpPanel = () => {
  const guidelines = [
    {
      title: "Be Specific",
      description: "Clearly define the problem and your proposed solution",
      icon: "Target"
    },
    {
      title: "Show Impact",
      description: "Explain how your idea will benefit the organization",
      icon: "TrendingUp"
    },
    {
      title: "Consider Feasibility",
      description: "Think about resources, timeline, and implementation challenges",
      icon: "CheckCircle"
    },
    {
      title: "Provide Evidence",
      description: "Support your idea with data, research, or examples",
      icon: "BarChart3"
    }
  ];

  const examples = [
    {
      title: "Process Improvement",
      description: "Automating manual data entry to reduce errors and save 2 hours daily"
    },
    {
      title: "Customer Experience",
      description: "Mobile app feature to track order status in real-time"
    },
    {
      title: "Cost Reduction",
      description: "Switching to cloud-based storage to reduce infrastructure costs by 30%"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Submission Guidelines */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Lightbulb" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Submission Guidelines</h3>
        </div>
        <div className="space-y-4">
          {guidelines.map((guideline, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon name={guideline.icon} size={16} className="text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground">{guideline.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{guideline.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Good Examples */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Star" size={20} className="text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Good Examples</h3>
        </div>
        <div className="space-y-4">
          {examples.map((example, index) => (
            <div key={index} className="p-3 bg-muted rounded-lg">
              <h4 className="text-sm font-medium text-foreground mb-1">{example.title}</h4>
              <p className="text-sm text-muted-foreground">{example.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-success/10 border border-success/20 rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Info" size={20} className="text-success" />
          <h3 className="text-lg font-semibold text-success">Pro Tips</h3>
        </div>
        <ul className="space-y-2 text-sm text-success">
          <li className="flex items-start space-x-2">
            <Icon name="Check" size={14} className="mt-0.5 flex-shrink-0" />
            <span>Save drafts frequently - your progress is automatically saved</span>
          </li>
          <li className="flex items-start space-x-2">
            <Icon name="Check" size={14} className="mt-0.5 flex-shrink-0" />
            <span>Use the character counter to optimize your descriptions</span>
          </li>
          <li className="flex items-start space-x-2">
            <Icon name="Check" size={14} className="mt-0.5 flex-shrink-0" />
            <span>Attach relevant documents to support your idea</span>
          </li>
          <li className="flex items-start space-x-2">
            <Icon name="Check" size={14} className="mt-0.5 flex-shrink-0" />
            <span>Review all sections before submitting</span>
          </li>
        </ul>
      </div>

      {/* Contact Support */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="HelpCircle" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Need Help?</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          If you have questions about the submission process, contact our innovation team.
        </p>
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="Mail" size={14} className="text-muted-foreground" />
            <span className="text-foreground">innovation@company.com</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="Phone" size={14} className="text-muted-foreground" />
            <span className="text-foreground">+1 (555) 123-4567</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPanel;