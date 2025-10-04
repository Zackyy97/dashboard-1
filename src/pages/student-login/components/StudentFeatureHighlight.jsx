import React from 'react';
import Icon from '../../../components/AppIcon';

const StudentFeatureHighlight = () => {
  const features = [
    {
      icon: 'MessageSquare',
      title: 'Direct Teacher Communication',
      description: 'Chat directly with your teachers as a group leader and relay important information to your team members.'
    },
    {
      icon: 'Users',
      title: 'Group Leadership Tools',
      description: 'Manage your group members, coordinate assignments, and facilitate collaborative learning experiences.'
    },
    {
      icon: 'ClipboardCheck',
      title: 'Evaluation Participation',
      description: 'Participate in AI-powered evaluations and receive detailed feedback on your academic performance.'
    },
    {
      icon: 'BarChart3',
      title: 'Progress Tracking',
      description: 'Monitor your academic progress, view grades, and track your development throughout the semester.'
    },
    {
      icon: 'FileText',
      title: 'Assignment Management',
      description: 'Access assignments, submit work, and collaborate with group members on projects and tasks.'
    },
    {
      icon: 'Calendar',
      title: 'Class Schedule',
      description: 'Stay updated with class schedules, important deadlines, and upcoming evaluation sessions.'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="GraduationCap" size={40} className="text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-primary-foreground mb-4">
          EduConnect Student Portal
        </h1>
        <p className="text-primary-foreground/90 text-lg leading-relaxed">
          Connect with your teachers, lead your group, and excel in your academic journey through our comprehensive student management platform.
        </p>
      </div>
      {/* Features Grid */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-primary-foreground mb-4">
          Student Portal Features
        </h2>
        
        <div className="space-y-4">
          {features?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Icon name={feature?.icon} size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="text-primary-foreground font-medium mb-1">
                  {feature?.title}
                </h3>
                <p className="text-primary-foreground/80 text-sm leading-relaxed">
                  {feature?.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Group Leadership Highlight */}
      <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <Icon name="Crown" size={16} color="white" />
          </div>
          <h3 className="text-primary-foreground font-semibold">
            Group Leadership Responsibilities
          </h3>
        </div>
        <div className="space-y-2 text-sm text-primary-foreground/90">
          <p>• Facilitate communication between teachers and group members</p>
          <p>• Coordinate group assignments and collaborative projects</p>
          <p>• Ensure all group members stay updated with class information</p>
          <p>• Participate in leadership evaluation and feedback sessions</p>
        </div>
      </div>
      {/* Academic Year Info */}
      <div className="text-center pt-6 border-t border-primary-foreground/20">
        <p className="text-primary-foreground/70 text-sm">
          Academic Year 2024-2025 • Semester 1
        </p>
        <p className="text-primary-foreground/70 text-xs mt-1">
          Secure access to your educational dashboard
        </p>
      </div>
    </div>
  );
};

export default StudentFeatureHighlight;