import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import RoleBasedSidebar from '../../components/ui/RoleBasedSidebar';
import BreadcrumbNavigation from './components/BreadcrumbNavigation';
import ClassDetailsTab from './components/ClassDetailsTab';
import StudentsTab from './components/StudentsTab';
import GroupsTab from './components/GroupsTab';
import GitHubIntegrationTab from './components/GitHubIntegrationTab';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ClassManagement = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('details');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [classData, setClassData] = useState(null);
  const [students, setStudents] = useState([]);
  const [groups, setGroups] = useState([]);
  const [repositories, setRepositories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock user data
  const currentUser = {
    id: '1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@university.edu',
    role: 'teacher'
  };

  // Mock class data
  const mockClassData = {
    id: 'cs-101-2024',
    name: 'Web Development Fundamentals',
    description: 'Introduction to modern web development using HTML, CSS, JavaScript, and React. Students will learn to build responsive web applications and work collaboratively on projects.',
    semester: 'fall-2024',
    subject: 'computer-science',
    maxStudents: 30,
    groupSize: 4,
    autoAssignGroups: true,
    allowSelfEnrollment: false,
    enableGitHubIntegration: true,
    evaluationMethod: 'ai-assisted',
    createdDate: '2024-08-15',
    enrolledStudents: 24,
    activeGroups: 6,
    pendingEvaluations: 12,
    averageGrade: 85
  };

  useEffect(() => {
    // Simulate loading class data
    const loadClassData = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setClassData(mockClassData);
        
        // Check for specific actions from URL params
        const action = searchParams?.get('action');
        if (action === 'create') {
          setActiveTab('details');
        }
      } catch (error) {
        console.error('Failed to load class data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadClassData();
  }, [searchParams]);

  const tabs = [
    {
      id: 'details',
      label: 'Class Details',
      icon: 'Settings',
      description: 'Basic class information and settings'
    },
    {
      id: 'students',
      label: 'Students',
      icon: 'Users',
      description: 'Manage student roster and enrollment',
      badge: classData?.enrolledStudents || 0
    },
    {
      id: 'groups',
      label: 'Groups',
      icon: 'UsersRound',
      description: 'Organize students into groups',
      badge: classData?.activeGroups || 0
    },
    {
      id: 'github',
      label: 'GitHub Integration',
      icon: 'Github',
      description: 'Connect repositories for code analysis'
    }
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const handleSaveClassDetails = (updatedData) => {
    setClassData(prev => ({ ...prev, ...updatedData }));
  };

  const handleImportStudents = () => {
    console.log('Importing students from Google Sheets...');
  };

  const handleAddStudent = (student) => {
    setStudents(prev => [...prev, student]);
  };

  const handleRemoveStudent = (studentId) => {
    setStudents(prev => prev?.filter(s => s?.id !== studentId));
  };

  const handleUpdateStudent = (studentId, updates) => {
    setStudents(prev => prev?.map(s => s?.id === studentId ? { ...s, ...updates } : s));
  };

  const handleUpdateGroups = (updatedGroups) => {
    setGroups(updatedGroups);
  };

  const handleAddRepository = (repository) => {
    setRepositories(prev => [...prev, repository]);
  };

  const handleRemoveRepository = (repoId) => {
    setRepositories(prev => prev?.filter(r => r?.id !== repoId));
  };

  const handleLogout = () => {
    console.log('Logging out...');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <GlobalHeader user={currentUser} onLogout={handleLogout} />
        <RoleBasedSidebar 
          userRole={currentUser?.role}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        <main className={`pt-16 transition-all duration-300 ${
          currentUser?.role === 'teacher' 
            ? `lg:pl-${isSidebarCollapsed ? '16' : '64'}` 
            : ''
        }`}>
          <div className="p-6">
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Icon name="Loader2" size={24} className="text-primary animate-spin" />
                </div>
                <p className="text-muted-foreground">Loading class management...</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader user={currentUser} onLogout={handleLogout} />
      <RoleBasedSidebar 
        userRole={currentUser?.role}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <main className={`pt-16 transition-all duration-300 ${
        currentUser?.role === 'teacher' 
          ? `lg:pl-${isSidebarCollapsed ? '16' : '64'}` 
          : ''
      }`}>
        <div className="p-6 space-y-6">
          {/* Breadcrumb Navigation */}
          <BreadcrumbNavigation classData={classData} />

          {/* Page Header */}
          <div className="bg-card border border-border rounded-lg p-6 academic-shadow">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Icon name="GraduationCap" size={32} className="text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-semibold text-foreground">
                    {classData?.name || 'Class Management'}
                  </h1>
                  <p className="text-muted-foreground mt-1">
                    {classData?.description || 'Configure class settings and manage students'}
                  </p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center">
                      <Icon name="Calendar" size={14} className="mr-1" />
                      {classData?.semester || 'Fall 2024'}
                    </span>
                    <span className="flex items-center">
                      <Icon name="Users" size={14} className="mr-1" />
                      {classData?.enrolledStudents || 0} students
                    </span>
                    <span className="flex items-center">
                      <Icon name="BookOpen" size={14} className="mr-1" />
                      {classData?.subject || 'Computer Science'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Icon name="Share" size={16} className="mr-2" />
                  Share Class
                </Button>
                <Button variant="outline" size="sm">
                  <Icon name="Download" size={16} className="mr-2" />
                  Export Data
                </Button>
                <Button variant="default" size="sm">
                  <Icon name="Settings" size={16} className="mr-2" />
                  Class Settings
                </Button>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-card border border-border rounded-lg academic-shadow">
            <div className="border-b border-border">
              <div className="flex space-x-1 p-1">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => handleTabChange(tab?.id)}
                    className={`
                      flex items-center space-x-2 px-4 py-3 rounded-md text-sm font-medium
                      academic-transition relative
                      ${activeTab === tab?.id
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }
                    `}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span className="hidden sm:block">{tab?.label}</span>
                    {tab?.badge !== undefined && (
                      <span className={`
                        inline-flex items-center justify-center px-2 py-1 text-xs font-medium rounded-full
                        ${activeTab === tab?.id
                          ? 'bg-primary-foreground/20 text-primary-foreground'
                          : 'bg-primary/10 text-primary'
                        }
                      `}>
                        {tab?.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'details' && (
                <ClassDetailsTab 
                  classData={classData}
                  onSave={handleSaveClassDetails}
                />
              )}
              
              {activeTab === 'students' && (
                <StudentsTab
                  students={students}
                  onImportStudents={handleImportStudents}
                  onAddStudent={handleAddStudent}
                  onRemoveStudent={handleRemoveStudent}
                  onUpdateStudent={handleUpdateStudent}
                />
              )}
              
              {activeTab === 'groups' && (
                <GroupsTab
                  groups={groups}
                  students={students}
                  onUpdateGroups={handleUpdateGroups}
                />
              )}
              
              {activeTab === 'github' && (
                <GitHubIntegrationTab
                  repositories={repositories}
                  onAddRepository={handleAddRepository}
                  onRemoveRepository={handleRemoveRepository}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClassManagement;