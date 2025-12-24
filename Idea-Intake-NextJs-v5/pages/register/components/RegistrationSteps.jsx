import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationSteps = () => {
  const steps = [
    {
      number: 1,
      title: 'Create Account',
      description: 'Fill out the registration form with your corporate details',
      icon: 'UserPlus',
      status: 'current'
    },
    {
      number: 2,
      title: 'Verify Email',
      description: 'Check your email and click the verification link',
      icon: 'Mail',
      status: 'upcoming'
    },
    {
      number: 3,
      title: 'Start Innovating',
      description: 'Access your dashboard and submit your first idea',
      icon: 'Lightbulb',
      status: 'upcoming'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-subtle">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <Icon name="Route" size={20} className="text-primary" />
        <span>Getting Started</span>
      </h3>
      
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-start space-x-4">
            {/* Step Number/Icon */}
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
              step.status === 'current' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground'
            }`}>
              {step.status === 'current' ? (
                <Icon name={step.icon} size={16} />
              ) : (
                <span className="text-sm font-medium">{step.number}</span>
              )}
            </div>

            {/* Step Content */}
            <div className="flex-1 min-w-0">
              <h4 className={`text-sm font-medium mb-1 ${
                step.status === 'current' ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {step.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className="absolute left-[2.5rem] mt-10 w-px h-6 bg-border" />
            )}
          </div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Clock" size={12} />
          <span>Registration typically takes 2-3 minutes</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
          <Icon name="HelpCircle" size={12} />
          <span>Need help? Contact your IT administrator</span>
        </div>
      </div>
    </div>
  );
};

export default RegistrationSteps;