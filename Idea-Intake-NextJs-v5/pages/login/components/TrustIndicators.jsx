import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustIndicators = () => {
  const indicators = [
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description: 'Bank-level encryption and security protocols'
    },
    {
      icon: 'Users',
      title: 'Trusted by 500+ Companies',
      description: 'Leading organizations worldwide use IdeaFlow'
    },
    {
      icon: 'Award',
      title: 'Industry Recognition',
      description: 'Winner of Innovation Management Award 2024'
    }
  ];

  return (
    <div className="hidden lg:block">
      <div className="max-w-md mx-auto space-y-8">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Trusted Innovation Platform
          </h3>
          <p className="text-sm text-muted-foreground">
            Empowering organizations to capture, evaluate, and implement breakthrough ideas
          </p>
        </div>

        <div className="space-y-6">
          {indicators.map((indicator, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name={indicator.icon} size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground mb-1">
                  {indicator.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {indicator.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">10K+</div>
            <div className="text-xs text-muted-foreground">Ideas Submitted</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">85%</div>
            <div className="text-xs text-muted-foreground">Implementation Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustIndicators;