import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityNotice = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'University Authentication',
      description: 'Integrated with university security protocols'
    },
    {
      icon: 'Lock',
      title: 'Data Encryption',
      description: 'All data encrypted with industry-standard protocols'
    },
    {
      icon: 'Eye',
      title: 'Privacy Protected',
      description: 'Student data handled according to FERPA guidelines'
    }
  ];

  return (
    <div className="bg-muted/30 rounded-lg p-6 border border-border">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
          <Icon name="ShieldCheck" size={20} className="text-success" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Secure Access</h3>
          <p className="text-sm text-muted-foreground">University-grade security standards</p>
        </div>
      </div>
      <div className="space-y-3 mb-6">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center mt-0.5">
              <Icon name={feature?.icon} size={12} className="text-success" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground">{feature?.title}</h4>
              <p className="text-xs text-muted-foreground">{feature?.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-background rounded-md p-4 border border-border">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-foreground mb-1">System Requirements</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Modern web browser (Chrome, Firefox, Safari, Edge)</li>
              <li>• Stable internet connection for real-time features</li>
              <li>• University network access for full functionality</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Need help? Contact IT Support at{' '}
          <span className="text-primary">support@university.edu</span>
        </p>
      </div>
    </div>
  );
};

export default SecurityNotice;