import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const DashboardNavigation = ({ 
  userRole = 'teacher',
  className = ''
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('overview');

  const teacherTabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'LayoutDashboard',
      description: 'Class summary and recent activity'
    },
    {
      id: 'classes',
      label: 'My Classes',
      icon: 'Users',
      description: 'Manage all your classes'
    },
    {
      id: 'evaluations',
      label: 'Evaluations',
      icon: 'ClipboardCheck',
      description: 'Pending and completed evaluations'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: 'BarChart3',
      description: 'Performance insights and reports'
    }
  ];

  const studentTabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'LayoutDashboard',
      description: 'Your class summary and updates'
    },
    {
      id: 'assignments',
      label: 'Assignments',
      icon: 'FileText',
      description: 'Current and upcoming assignments'
    },
    {
      id: 'progress',
      label: 'Progress',
      icon: 'TrendingUp',
      description: 'Track your academic progress'
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: 'MessageSquare',
      description: 'Communication with teachers'
    }
  ];

  const tabs = userRole === 'teacher' ? teacherTabs : studentTabs;

  const quickActions = userRole === 'teacher' ? [
    {
      label: 'Create Class',
      icon: 'Plus',
      action: () => navigate('/class-management?action=create'),
      variant: 'default'
    },
    {
      label: 'Grade Assignments',
      icon: 'CheckSquare',
      action: () => navigate('/evaluations'),
      variant: 'outline'
    },
    {
      label: 'Send Message',
      icon: 'MessageCircle',
      action: () => navigate('/messages/compose'),
      variant: 'outline'
    }
  ] : [
    {
      label: 'View Assignments',
      icon: 'FileText',
      action: () => setActiveTab('assignments'),
      variant: 'default'
    },
    {
      label: 'Contact Teacher',
      icon: 'MessageCircle',
      action: () => setActiveTab('messages'),
      variant: 'outline'
    }
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <div className={`bg-card rounded-lg border border-border academic-shadow ${className}`}>
      {/* Navigation Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              {userRole === 'teacher' ? 'Teacher Dashboard' : 'Student Dashboard'}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {userRole === 'teacher' ?'Manage your classes and track student progress' :'Stay updated with your classes and assignments'
              }
            </p>
          </div>
          
          {/* Quick Actions */}
          <div className="hidden md:flex items-center space-x-2">
            {quickActions?.map((action, index) => (
              <Button
                key={index}
                variant={action?.variant}
                size="sm"
                onClick={action?.action}
                className="academic-transition"
              >
                <Icon name={action?.icon} size={16} className="mr-2" />
                {action?.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => handleTabChange(tab?.id)}
              className={`
                flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md
                text-sm font-medium academic-transition
                ${activeTab === tab?.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                }
              `}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="hidden sm:block">{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Tab Content Area */}
      <div className="p-6">
        {/* Active Tab Description */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {tabs?.find(tab => tab?.id === activeTab)?.description}
          </p>
        </div>

        {/* Content Based on Active Tab */}
        <div className="space-y-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Quick Stats Cards */}
              {userRole === 'teacher' ? (
                <>
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name="Users" size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-foreground">12</p>
                        <p className="text-sm text-muted-foreground">Active Classes</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Icon name="ClipboardCheck" size={20} className="text-accent" />
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-foreground">24</p>
                        <p className="text-sm text-muted-foreground">Pending Evaluations</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                        <Icon name="MessageSquare" size={20} className="text-warning" />
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-foreground">8</p>
                        <p className="text-sm text-muted-foreground">New Messages</p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name="BookOpen" size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-foreground">5</p>
                        <p className="text-sm text-muted-foreground">Enrolled Classes</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                        <Icon name="FileText" size={20} className="text-warning" />
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-foreground">3</p>
                        <p className="text-sm text-muted-foreground">Due Assignments</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                        <Icon name="TrendingUp" size={20} className="text-success" />
                      </div>
                      <div>
                        <p className="text-2xl font-semibold text-foreground">85%</p>
                        <p className="text-sm text-muted-foreground">Average Grade</p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Recent Activity Section */}
          <div className="bg-muted/30 rounded-lg p-4">
            <h3 className="text-lg font-medium text-foreground mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[1, 2, 3]?.map((item) => (
                <div key={item} className="flex items-center space-x-3 p-3 bg-background rounded-md">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="Activity" size={16} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      {userRole === 'teacher' 
                        ? `New evaluation submitted for Class ${item}` 
                        : `Assignment graded in Mathematics ${item}`
                      }
                    </p>
                    <p className="text-xs text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Quick Actions */}
        <div className="md:hidden mt-6 pt-6 border-t border-border">
          <h3 className="text-sm font-medium text-foreground mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            {quickActions?.map((action, index) => (
              <Button
                key={index}
                variant={action?.variant}
                size="sm"
                onClick={action?.action}
                className="academic-transition"
              >
                <Icon name={action?.icon} size={16} className="mr-2" />
                {action?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardNavigation;