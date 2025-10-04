import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import ClassCard from './components/ClassCard';
import MessagePreview from './components/MessagePreview';
import NotificationPanel from './components/NotificationPanel';
import QuickActions from './components/QuickActions';
import RecentActivity from './components/RecentActivity';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [currentUser] = useState({
    id: 'student_001',
    name: 'Alex Martinez',
    email: 'alex.martinez@university.edu',
    role: 'student',
    matricule: 'STU2024001'
  });

  const [activeView, setActiveView] = useState('overview');
  const [language, setLanguage] = useState('en');

  // Mock data for enrolled classes
  const [enrolledClasses] = useState([
    {
      id: 'class_001',
      name: 'Advanced Web Development',
      subject: 'Computer Science',
      teacher: 'Dr. Sarah Johnson',
      groupMembers: 8,
      unreadMessages: 3,
      activeEvaluations: 2,
      pendingSubmissions: 1,
      lastActivity: '2 hours ago',
      status: 'evaluation'
    },
    {
      id: 'class_002',
      name: 'Database Systems',
      subject: 'Information Technology',
      teacher: 'Prof. Michael Chen',
      groupMembers: 6,
      unreadMessages: 0,
      activeEvaluations: 0,
      pendingSubmissions: 0,
      lastActivity: '1 day ago',
      status: 'active'
    },
    {
      id: 'class_003',
      name: 'Software Engineering',
      subject: 'Computer Science',
      teacher: 'Dr. Emily Rodriguez',
      groupMembers: 10,
      unreadMessages: 1,
      activeEvaluations: 1,
      pendingSubmissions: 2,
      lastActivity: '4 hours ago',
      status: 'active'
    },
    {
      id: 'class_004',
      name: 'Mobile App Development',
      subject: 'Computer Science',
      teacher: 'Prof. David Kim',
      groupMembers: 7,
      unreadMessages: 0,
      activeEvaluations: 0,
      pendingSubmissions: 0,
      lastActivity: '3 days ago',
      status: 'completed'
    },
    {
      id: 'class_005',
      name: 'Data Structures',
      subject: 'Mathematics',
      teacher: 'Dr. Lisa Wang',
      groupMembers: 9,
      unreadMessages: 2,
      activeEvaluations: 1,
      pendingSubmissions: 0,
      lastActivity: '6 hours ago',
      status: 'active'
    }
  ]);

  // Mock data for recent conversations
  const [recentConversations] = useState([
    {
      id: 'conv_001',
      teacherName: 'Dr. Sarah Johnson',
      teacherAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      className: 'Advanced Web Development',
      lastMessage: 'Please review the evaluation criteria for the upcoming group assessment. The deadline is approaching and I want to ensure everyone understands the requirements.',
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      unreadCount: 3,
      isOnline: true,
      priority: 'high'
    },
    {
      id: 'conv_002',
      teacherName: 'Dr. Emily Rodriguez',
      teacherAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      className: 'Software Engineering',
      lastMessage: 'Great work on the project documentation. I have some feedback on the technical specifications that we should discuss.',
      timestamp: new Date(Date.now() - 14400000), // 4 hours ago
      unreadCount: 1,
      isOnline: false,
      priority: 'medium'
    },
    {
      id: 'conv_003',
      teacherName: 'Dr. Lisa Wang',
      teacherAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      className: 'Data Structures',
      lastMessage: 'The algorithm implementation looks good. Can you explain your approach to the optimization problem during our next session?',
      timestamp: new Date(Date.now() - 21600000), // 6 hours ago
      unreadCount: 2,
      isOnline: true,
      priority: 'low'
    }
  ]);

  // Mock data for notifications
  const [notifications] = useState([
    {
      id: 'notif_001',
      type: 'evaluation',
      title: 'New Group Evaluation Available',
      message: 'Dr. Sarah Johnson has assigned a new peer evaluation for your Advanced Web Development group. Please complete by September 5th.',
      className: 'Advanced Web Development',
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      isRead: false,
      priority: 'high',
      actionRequired: true
    },
    {
      id: 'notif_002',
      type: 'deadline',
      title: 'Assignment Deadline Reminder',
      message: 'Your Software Engineering project documentation is due in 2 days. Make sure to submit all required components.',
      className: 'Software Engineering',
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      isRead: false,
      priority: 'high',
      actionRequired: true
    },
    {
      id: 'notif_003',
      type: 'grade',
      title: 'Grade Updated',
      message: 'Your Database Systems assignment has been graded. Check your progress dashboard for detailed feedback.',
      className: 'Database Systems',
      timestamp: new Date(Date.now() - 10800000), // 3 hours ago
      isRead: true,
      priority: 'medium',
      actionRequired: false
    },
    {
      id: 'notif_004',
      type: 'announcement',
      title: 'Class Schedule Update',
      message: 'The Mobile App Development class scheduled for September 3rd has been moved to September 4th at 2:00 PM.',
      className: 'Mobile App Development',
      timestamp: new Date(Date.now() - 18000000), // 5 hours ago
      isRead: true,
      priority: 'medium',
      actionRequired: false
    }
  ]);

  // Mock data for recent activities
  const [recentActivities] = useState([
    {
      id: 'activity_001',
      type: 'evaluation_assigned',
      title: 'New evaluation assigned',
      description: 'Peer evaluation for group project collaboration and contribution assessment.',
      className: 'Advanced Web Development',
      teacherName: 'Dr. Sarah Johnson',
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      actionRequired: true
    },
    {
      id: 'activity_002',
      type: 'message_received',
      title: 'Message received',
      description: 'Feedback on technical specifications and project documentation.',
      className: 'Software Engineering',
      teacherName: 'Dr. Emily Rodriguez',
      timestamp: new Date(Date.now() - 14400000), // 4 hours ago
      actionRequired: true
    },
    {
      id: 'activity_003',
      type: 'grade_updated',
      title: 'Grade updated',
      description: 'Database query optimization assignment graded with detailed feedback.',
      className: 'Database Systems',
      teacherName: 'Prof. Michael Chen',
      assignmentName: 'Query Optimization',
      timestamp: new Date(Date.now() - 10800000), // 3 hours ago
      actionRequired: false
    },
    {
      id: 'activity_004',
      type: 'assignment_submitted',
      title: 'Assignment submitted',
      description: 'Successfully submitted algorithm implementation with test cases.',
      className: 'Data Structures',
      assignmentName: 'Binary Tree Implementation',
      timestamp: new Date(Date.now() - 21600000), // 6 hours ago
      actionRequired: false
    },
    {
      id: 'activity_005',
      type: 'evaluation_completed',
      title: 'Evaluation completed',
      description: 'Completed peer evaluation for team collaboration assessment.',
      className: 'Mobile App Development',
      teacherName: 'Prof. David Kim',
      timestamp: new Date(Date.now() - 86400000), // 1 day ago
      actionRequired: false
    }
  ]);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'en';
    setLanguage(savedLanguage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/landing-page');
  };

  const handleViewMessages = (classId) => {
    console.log('Opening messages for class:', classId);
    // Navigate to class-specific messages
  };

  const handleViewEvaluations = (classId) => {
    console.log('Opening evaluations for class:', classId);
    // Navigate to class-specific evaluations
  };

  const handleViewMembers = (classId) => {
    console.log('Opening members for class:', classId);
    // Navigate to class member list
  };

  const handleOpenChat = (conversationId) => {
    console.log('Opening chat:', conversationId);
    // Navigate to specific chat interface
  };

  const handleMarkAsRead = (notificationId) => {
    console.log('Marking notification as read:', notificationId);
    // Update notification read status
  };

  const handleMarkAllAsRead = () => {
    console.log('Marking all notifications as read');
    // Update all notifications read status
  };

  const handleViewNotification = (notificationId) => {
    console.log('Viewing notification:', notificationId);
    // Navigate to notification details
  };

  const handleStartEvaluation = () => {
    console.log('Starting evaluation');
    // Navigate to evaluation interface
  };

  const handleCheckProgress = () => {
    console.log('Checking progress');
    // Navigate to progress dashboard
  };

  const handleViewSchedule = () => {
    console.log('Viewing schedule');
    // Navigate to class schedule
  };

  const handleViewActivity = (activityId) => {
    console.log('Viewing activity:', activityId);
    // Navigate to activity details
  };

  // Calculate summary statistics
  const totalUnreadMessages = recentConversations?.reduce((sum, conv) => sum + conv?.unreadCount, 0);
  const totalPendingEvaluations = enrolledClasses?.reduce((sum, cls) => sum + cls?.activeEvaluations, 0);
  const unreadNotifications = notifications?.filter(n => !n?.isRead)?.length;

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader user={currentUser} onLogout={handleLogout} />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-semibold text-foreground">
                  Welcome back, {currentUser?.name?.split(' ')?.[0]}!
                </h1>
                <p className="text-muted-foreground mt-1">
                  Here's what's happening in your classes today
                </p>
              </div>
              <div className="hidden md:flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Student ID</p>
                  <p className="text-sm font-medium text-foreground">{currentUser?.matricule}</p>
                </div>
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={24} color="white" />
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-card border border-border rounded-lg p-4 academic-shadow">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="BookOpen" size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-foreground">{enrolledClasses?.length}</p>
                    <p className="text-sm text-muted-foreground">Enrolled Classes</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-4 academic-shadow">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                    <Icon name="ClipboardCheck" size={20} className="text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-foreground">{totalPendingEvaluations}</p>
                    <p className="text-sm text-muted-foreground">Pending Evaluations</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-4 academic-shadow">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Icon name="MessageSquare" size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-semibold text-foreground">{totalUnreadMessages}</p>
                    <p className="text-sm text-muted-foreground">Unread Messages</p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-4 academic-shadow">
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
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Classes and Messages */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Actions */}
              <QuickActions
                onStartEvaluation={handleStartEvaluation}
                onViewMessages={() => handleViewMessages()}
                onCheckProgress={handleCheckProgress}
                onViewSchedule={handleViewSchedule}
                pendingEvaluations={totalPendingEvaluations}
                unreadMessages={totalUnreadMessages}
              />

              {/* Enrolled Classes */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-foreground">My Classes</h2>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => console.log('View all classes')}
                  >
                    <Icon name="Grid" size={16} className="mr-2" />
                    View All
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {enrolledClasses?.slice(0, 4)?.map((classData) => (
                    <ClassCard
                      key={classData?.id}
                      classData={classData}
                      onViewMessages={handleViewMessages}
                      onViewEvaluations={handleViewEvaluations}
                      onViewMembers={handleViewMembers}
                    />
                  ))}
                </div>

                {enrolledClasses?.length > 4 && (
                  <div className="mt-6 text-center">
                    <Button
                      variant="ghost"
                      onClick={() => console.log('Load more classes')}
                    >
                      <Icon name="Plus" size={16} className="mr-2" />
                      Show {enrolledClasses?.length - 4} more classes
                    </Button>
                  </div>
                )}
              </div>

              {/* Recent Messages */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-foreground">Recent Messages</h2>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => console.log('View all messages')}
                  >
                    <Icon name="MessageSquare" size={16} className="mr-2" />
                    View All
                  </Button>
                </div>

                <div className="space-y-4">
                  {recentConversations?.map((conversation) => (
                    <MessagePreview
                      key={conversation?.id}
                      conversation={conversation}
                      onOpenChat={handleOpenChat}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Notifications and Activity */}
            <div className="space-y-8">
              {/* Notifications */}
              <NotificationPanel
                notifications={notifications}
                onMarkAsRead={handleMarkAsRead}
                onMarkAllAsRead={handleMarkAllAsRead}
                onViewNotification={handleViewNotification}
              />

              {/* Recent Activity */}
              <RecentActivity
                activities={recentActivities}
                onViewActivity={handleViewActivity}
              />
            </div>
          </div>

          {/* Mobile-specific sections */}
          <div className="lg:hidden mt-8 space-y-6">
            {/* Mobile Quick Access */}
            <div className="bg-card border border-border rounded-lg p-4 academic-shadow">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Access</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => console.log('Mobile: View all classes')}
                  className="w-full"
                >
                  <Icon name="BookOpen" size={16} className="mr-2" />
                  All Classes
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => console.log('Mobile: View all messages')}
                  className="w-full"
                >
                  <Icon name="MessageSquare" size={16} className="mr-2" />
                  Messages
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => console.log('Mobile: View evaluations')}
                  className="w-full"
                >
                  <Icon name="ClipboardCheck" size={16} className="mr-2" />
                  Evaluations
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => console.log('Mobile: View progress')}
                  className="w-full"
                >
                  <Icon name="TrendingUp" size={16} className="mr-2" />
                  Progress
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;