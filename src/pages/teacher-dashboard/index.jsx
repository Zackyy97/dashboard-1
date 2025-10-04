import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import MetricsCard from './components/MetricsCard';
import ClassManagementTable from './components/ClassManagementTable';
import RecentActivity from './components/RecentActivity';
import ChatPanel from './components/ChatPanel';
import NotificationPanel from './components/NotificationPanel';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Mock user data
  useEffect(() => {
    const mockUser = {
      id: '1',
      name: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@university.edu',
      role: 'teacher',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    };
    setUser(mockUser);

    // Check for saved language preference
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Mock metrics data
  const metricsData = [
    {
      title: 'Total Classes',
      value: '12',
      icon: 'BookOpen',
      color: 'primary',
      trend: { type: 'up', value: '+2' },
      description: 'Active this semester'
    },
    {
      title: 'Active Students',
      value: '284',
      icon: 'Users',
      color: 'accent',
      trend: { type: 'up', value: '+15' },
      description: 'Enrolled across all classes'
    },
    {
      title: 'Pending Evaluations',
      value: '24',
      icon: 'ClipboardCheck',
      color: 'warning',
      description: 'Awaiting your review'
    },
    {
      title: 'Completion Rate',
      value: '92%',
      icon: 'TrendingUp',
      color: 'success',
      trend: { type: 'up', value: '+5%' },
      description: 'Assignment submissions'
    }
  ];

  // Mock classes data
  const classesData = [
    {
      id: '1',
      name: 'Advanced Data Structures',
      code: 'CS-401',
      studentCount: 45,
      groupLeaders: 3,
      lastActivity: '2025-01-09T10:30:00Z',
      status: 'active'
    },
    {
      id: '2',
      name: 'Machine Learning Fundamentals',
      code: 'CS-502',
      studentCount: 38,
      groupLeaders: 2,
      lastActivity: '2025-01-09T08:15:00Z',
      status: 'active'
    },
    {
      id: '3',
      name: 'Software Engineering',
      code: 'CS-301',
      studentCount: 52,
      groupLeaders: 4,
      lastActivity: '2025-01-08T16:45:00Z',
      status: 'active'
    },
    {
      id: '4',
      name: 'Database Systems',
      code: 'CS-350',
      studentCount: 41,
      groupLeaders: 3,
      lastActivity: '2025-01-08T14:20:00Z',
      status: 'inactive'
    },
    {
      id: '5',
      name: 'Web Development',
      code: 'CS-250',
      studentCount: 48,
      groupLeaders: 3,
      lastActivity: '2025-01-07T11:30:00Z',
      status: 'completed'
    }
  ];

  // Mock recent activity data
  const recentActivities = [
    {
      id: '1',
      type: 'evaluation',
      title: 'New evaluation completed',
      description: 'AI grading finished for Assignment 3 in Advanced Data Structures',
      timestamp: '2025-01-09T11:30:00Z',
      priority: 'normal',
      metadata: {
        className: 'CS-401',
        studentName: 'Alex Martinez'
      }
    },
    {
      id: '2',
      type: 'message',
      title: 'New message from group leader',
      description: 'Maria Rodriguez sent a message about project timeline',
      timestamp: '2025-01-09T10:45:00Z',
      priority: 'high',
      metadata: {
        className: 'CS-502'
      }
    },
    {
      id: '3',
      type: 'student_joined',
      title: 'New student enrolled',
      description: 'John Smith joined Machine Learning Fundamentals',
      timestamp: '2025-01-09T09:15:00Z',
      priority: 'normal',
      metadata: {
        className: 'CS-502',
        studentName: 'John Smith'
      }
    },
    {
      id: '4',
      type: 'assignment',
      title: 'Assignment submitted',
      description: '15 new submissions for Database Design Project',
      timestamp: '2025-01-09T08:30:00Z',
      priority: 'normal',
      metadata: {
        className: 'CS-350'
      }
    },
    {
      id: '5',
      type: 'grade',
      title: 'Grading completed',
      description: 'All submissions graded for Web Development Quiz 2',
      timestamp: '2025-01-08T17:20:00Z',
      priority: 'normal',
      metadata: {
        className: 'CS-250'
      }
    }
  ];

  // Mock recent chats data
  const recentChats = [
    {
      id: '1',
      leaderName: 'Maria Rodriguez',
      className: 'Machine Learning Fundamentals',
      lastMessage: 'The team is ready for the presentation next week. Should we schedule a practice session?',
      lastMessageTime: '2025-01-09T10:45:00Z',
      unreadCount: 2,
      status: 'online'
    },
    {
      id: '2',
      leaderName: 'David Chen',
      className: 'Advanced Data Structures',
      lastMessage: 'We completed the binary tree implementation. Could you review our approach?',
      lastMessageTime: '2025-01-09T09:20:00Z',
      unreadCount: 0,
      status: 'away'
    },
    {
      id: '3',
      leaderName: 'Emma Thompson',
      className: 'Software Engineering',
      lastMessage: 'The requirements document is ready for your feedback.',
      lastMessageTime: '2025-01-08T16:30:00Z',
      unreadCount: 1,
      status: 'offline'
    },
    {
      id: '4',
      leaderName: 'Ahmed Hassan',
      className: 'Database Systems',
      lastMessage: 'Thank you for the clarification on normalization rules.',
      lastMessageTime: '2025-01-08T14:15:00Z',
      unreadCount: 0,
      status: 'online'
    }
  ];

  // Mock notifications data
  const notifications = [
    {
      id: '1',
      type: 'evaluation',
      title: 'Evaluation Completed',
      message: 'AI grading completed for 25 submissions in Advanced Data Structures',
      timestamp: '2025-01-09T11:30:00Z',
      read: false,
      priority: 'normal',
      actionRequired: true,
      actionText: 'Review Results'
    },
    {
      id: '2',
      type: 'alert',
      title: 'Assignment Deadline Approaching',
      message: 'Database Design Project deadline is in 2 days - 8 students haven\'t submitted yet',
      timestamp: '2025-01-09T09:00:00Z',
      read: false,
      priority: 'high',
      actionRequired: true,
      actionText: 'Send Reminder'
    },
    {
      id: '3',
      type: 'message',
      title: 'New Chat Messages',
      message: 'You have 3 unread messages from group leaders',
      timestamp: '2025-01-09T08:45:00Z',
      read: false,
      priority: 'normal',
      actionRequired: false
    },
    {
      id: '4',
      type: 'system',
      title: 'System Update',
      message: 'New AI grading features are now available for your classes',
      timestamp: '2025-01-08T18:00:00Z',
      read: true,
      priority: 'normal',
      actionRequired: false
    },
    {
      id: '5',
      type: 'reminder',
      title: 'Weekly Report Due',
      message: 'Your weekly progress report is due tomorrow',
      timestamp: '2025-01-08T16:00:00Z',
      read: true,
      priority: 'normal',
      actionRequired: true,
      actionText: 'Generate Report'
    }
  ];

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/landing-page');
  };

  const handleViewClass = (classId) => {
    navigate(`/class-management?id=${classId}&action=view`);
  };

  const handleEditClass = (classId) => {
    navigate(`/class-management?id=${classId}&action=edit`);
  };

  const handleChatWithLeaders = (classId) => {
    navigate(`/messages?classId=${classId}`);
  };

  const handleStartChat = () => {
    navigate('/messages');
  };

  const handleMarkAsRead = (notificationId) => {
    // In a real app, this would update the notification status
    console.log('Marking notification as read:', notificationId);
  };

  const handleMarkAllAsRead = () => {
    // In a real app, this would mark all notifications as read
    console.log('Marking all notifications as read');
  };

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Loader2" size={32} className="text-primary animate-spin" />
          </div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Global Header */}
      <GlobalHeader user={user} onLogout={handleLogout} />
      {/* Sidebar */}
      <RoleBasedSidebar
        userRole={user?.role}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
      />
      {/* Main Content */}
      <main className={`
        pt-16 academic-transition
        ${user?.role === 'teacher' ? (sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-64') : ''}
      `}>
        <div className="p-6 space-y-6">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold mb-2">
                  Welcome back, {user?.name?.split(' ')?.[1]}!
                </h1>
                <p className="text-primary-foreground/90">
                  You have 24 pending evaluations and 3 new messages from group leaders.
                </p>
              </div>
              
              <div className="hidden md:flex items-center space-x-3">
                <Button variant="secondary" size="sm" onClick={() => navigate('/class-management')}>
                  <Icon name="Plus" size={16} className="mr-2" />
                  Create Class
                </Button>
                <Button variant="outline" size="sm" className="text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/10">
                  <Icon name="Download" size={16} className="mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metricsData?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                icon={metric?.icon}
                color={metric?.color}
                trend={metric?.trend}
                description={metric?.description}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column - Class Management */}
            <div className="xl:col-span-2 space-y-6">
              <ClassManagementTable
                classes={classesData}
                onViewClass={handleViewClass}
                onEditClass={handleEditClass}
                onChatWithLeaders={handleChatWithLeaders}
              />
              
              <RecentActivity activities={recentActivities} />
            </div>

            {/* Right Column - Chat & Notifications */}
            <div className="space-y-6">
              <ChatPanel
                recentChats={recentChats}
                onStartChat={handleStartChat}
              />
              
              <NotificationPanel
                notifications={notifications}
                onMarkAsRead={handleMarkAsRead}
                onMarkAllAsRead={handleMarkAllAsRead}
              />
            </div>
          </div>

          {/* Quick Actions Section */}
          <div className="bg-card rounded-lg border border-border academic-shadow p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2"
                onClick={() => navigate('/class-management')}
              >
                <Icon name="Plus" size={24} />
                <span className="text-sm">Create Class</span>
              </Button>
              
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2"
                onClick={() => navigate('/evaluations')}
              >
                <Icon name="ClipboardCheck" size={24} />
                <span className="text-sm">Grade Assignments</span>
              </Button>
              
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2"
                onClick={() => navigate('/messages')}
              >
                <Icon name="MessageSquare" size={24} />
                <span className="text-sm">Send Message</span>
              </Button>
              
              <Button
                variant="outline"
                className="h-20 flex-col space-y-2"
                onClick={() => navigate('/analytics')}
              >
                <Icon name="BarChart3" size={24} />
                <span className="text-sm">View Analytics</span>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;