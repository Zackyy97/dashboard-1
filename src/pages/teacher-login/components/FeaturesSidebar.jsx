import React from 'react';
import Icon from '../../../components/AppIcon';

const FeaturesSidebar = () => {
  const features = [
    {
      icon: 'Users',
      title: 'Class Management',
      description: 'Create and manage multiple classes with ease. Organize students into groups and assign group leaders for better collaboration.'
    },
    {
      icon: 'MessageSquare',
      title: 'Direct Communication',
      description: 'Communicate directly with group leaders through integrated chat system. Streamline feedback and announcements.'
    },
    {
      icon: 'ClipboardCheck',
      title: 'AI-Powered Grading',
      description: 'Automated evaluation system using OpenAI integration. Save time with intelligent assessment and detailed feedback.'
    },
    {
      icon: 'BarChart3',
      title: 'Progress Analytics',
      description: 'Track student performance with comprehensive analytics. Generate detailed reports and export data to Excel.'
    },
    {
      icon: 'Github',
      title: 'GitHub Integration',
      description: 'Analyze code contributions and collaboration patterns. Monitor student engagement in programming projects.'
    },
    {
      icon: 'FileSpreadsheet',
      title: 'Google Sheets Import',
      description: 'Import student data seamlessly from Google Sheets. Bulk operations for efficient class roster management.'
    }
  ];

  const systemUpdates = [
    {
      date: '2025-08-28',
      title: 'Enhanced AI Grading System',
      description: 'Improved accuracy and detailed feedback generation for programming assignments.',
      type: 'feature'
    },
    {
      date: '2025-08-25',
      title: 'Security Update',
      description: 'Enhanced authentication protocols and data encryption for better security.',
      type: 'security'
    },
    {
      date: '2025-08-22',
      title: 'Performance Improvements',
      description: 'Faster loading times and improved responsiveness across all dashboard features.',
      type: 'improvement'
    }
  ];

  return (
    <div className="bg-primary text-primary-foreground p-8 rounded-lg academic-shadow-lg">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Icon name="GraduationCap" size={28} color="white" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold">EduConnect</h2>
            <p className="text-primary-foreground/80 text-sm">Teacher Dashboard</p>
          </div>
        </div>
        
        <h3 className="text-xl font-semibold mb-4">Powerful Teaching Tools</h3>
        <p className="text-primary-foreground/90 mb-6 leading-relaxed">
          Streamline your classroom management with our comprehensive suite of educational tools designed for modern university instruction.
        </p>
      </div>
      <div className="space-y-6 mb-8">
        <h4 className="text-lg font-medium text-primary-foreground/95">Key Features</h4>
        <div className="space-y-4">
          {features?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center mt-0.5 flex-shrink-0">
                <Icon name={feature?.icon} size={16} color="white" />
              </div>
              <div>
                <h5 className="font-medium text-primary-foreground mb-1">{feature?.title}</h5>
                <p className="text-primary-foreground/80 text-sm leading-relaxed">
                  {feature?.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/20 pt-6">
        <h4 className="text-lg font-medium text-primary-foreground/95 mb-4">Recent Updates</h4>
        <div className="space-y-3">
          {systemUpdates?.map((update, index) => (
            <div key={index} className="bg-white/10 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <h5 className="font-medium text-primary-foreground text-sm">{update?.title}</h5>
                <span className={`
                  px-2 py-1 rounded-full text-xs font-medium
                  ${update?.type === 'feature' ? 'bg-accent/20 text-accent-foreground' : ''}
                  ${update?.type === 'security' ? 'bg-error/20 text-error-foreground' : ''}
                  ${update?.type === 'improvement' ? 'bg-success/20 text-success-foreground' : ''}
                `}>
                  {update?.type}
                </span>
              </div>
              <p className="text-primary-foreground/80 text-xs leading-relaxed mb-1">
                {update?.description}
              </p>
              <p className="text-primary-foreground/60 text-xs">{update?.date}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 pt-6 border-t border-white/20">
        <div className="flex items-center space-x-2 text-primary-foreground/80">
          <Icon name="Shield" size={16} />
          <span className="text-sm">University-grade security</span>
        </div>
        <div className="flex items-center space-x-2 text-primary-foreground/80 mt-2">
          <Icon name="Lock" size={16} />
          <span className="text-sm">SSL encrypted connection</span>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSidebar;