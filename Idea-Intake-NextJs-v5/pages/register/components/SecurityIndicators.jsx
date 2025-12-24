import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityIndicators = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description: 'SSL encryption and enterprise-grade security protocols'
    },
    {
      icon: 'Lock',
      title: 'Data Protection',
      description: 'Your information is protected with industry-standard encryption'
    },
    {
      icon: 'CheckCircle',
      title: 'Email Verification',
      description: 'Account verification ensures secure access to your workspace'
    },
    {
      icon: 'Users',
      title: 'Corporate Domain',
      description: 'Restricted to verified corporate email addresses only'
    }
  ];

  return (
    <div className="bg-muted/30 rounded-lg p-6 border border-border">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="ShieldCheck" size={20} className="text-success" />
        <h3 className="text-lg font-semibold text-foreground">Secure Registration</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {securityFeatures.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
              <Icon name={feature.icon} size={14} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground mb-1">
                {feature.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Globe" size={12} />
            <span>SOC 2 Compliant</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} />
            <span>GDPR Ready</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Lock" size={12} />
            <span>256-bit SSL</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityIndicators;