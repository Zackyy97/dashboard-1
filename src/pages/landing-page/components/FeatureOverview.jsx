import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureOverview = () => {
  const features = [
    {
      icon: 'Users',
      title: 'Class Management',
      description: 'Create and manage multiple classes with intuitive group organization and student roster controls.'
    },
    {
      icon: 'Brain',
      title: 'AI-Powered Grading',
      description: 'Automated evaluation system with OpenAI integration for consistent and efficient student assessment.'
    },
    {
      icon: 'MessageSquare',
      title: 'Real-time Communication',
      description: 'Seamless chat system connecting teachers with group leaders for targeted classroom communication.'
    },
    {
      icon: 'BarChart3',
      title: 'Progress Analytics',
      description: 'Comprehensive tracking dashboard with performance insights and detailed progress reports.'
    },
    {
      icon: 'FileSpreadsheet',
      title: 'Data Integration',
      description: 'Google Sheets and GitHub API integration for streamlined data import and code analysis.'
    },
    {
      icon: 'Download',
      title: 'Export Reports',
      description: 'Generate and download Excel reports with detailed class performance and evaluation data.'
    }
  ];

  return (
    <div className="mb-16">
      <div className="text-center mb-12">
        <h3 className="text-2xl font-semibold text-foreground mb-4">
          Comprehensive Educational Tools
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Everything you need to manage modern university classrooms efficiently and effectively.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features?.map((feature, index) => (
          <div 
            key={index}
            className="bg-card p-6 rounded-xl border border-border academic-shadow hover:academic-shadow-lg academic-transition group"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 academic-transition">
                <Icon name={feature?.icon} size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="text-lg font-medium text-foreground mb-2">
                  {feature?.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature?.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureOverview;