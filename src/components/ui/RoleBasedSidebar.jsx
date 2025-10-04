import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const RoleBasedSidebar = ({ 
  userRole = 'teacher', 
  isCollapsed = false, 
  onToggleCollapse = () => {} 
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const teacherNavItems = [
    {
      label: 'Dashboard',
      path: '/teacher-dashboard',
      icon: 'LayoutDashboard',
      tooltip: 'Overview of all classes and activities'
    },
    {
      label: 'Class Management',
      path: '/class-management',
      icon: 'Users',
      tooltip: 'Manage students, groups, and assignments'
    },
    {
      label: 'Evaluations',
      path: '/evaluations',
      icon: 'ClipboardCheck',
      tooltip: 'Grade assignments and provide feedback'
    },
    {
      label: 'Analytics',
      path: '/analytics',
      icon: 'BarChart3',
      tooltip: 'View performance metrics and reports'
    },
    {
      label: 'Resources',
      path: '/resources',
      icon: 'BookOpen',
      tooltip: 'Course materials and teaching resources'
    }
  ];

  const studentNavItems = [
    {
      label: 'Dashboard',
      path: '/student-dashboard',
      icon: 'LayoutDashboard',
      tooltip: 'Your class overview and assignments'
    },
    {
      label: 'My Classes',
      path: '/my-classes',
      icon: 'BookOpen',
      tooltip: 'View enrolled classes and materials'
    },
    {
      label: 'Assignments',
      path: '/assignments',
      icon: 'FileText',
      tooltip: 'Current and completed assignments'
    },
    {
      label: 'Messages',
      path: '/messages',
      icon: 'MessageSquare',
      tooltip: 'Communication with teachers and peers'
    }
  ];

  const navItems = userRole === 'teacher' ? teacherNavItems : studentNavItems;

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  // Don't render sidebar for students or on mobile
  if (userRole !== 'teacher') {
    return null;
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`
        fixed left-0 top-16 bottom-0 z-40 bg-card border-r border-border academic-shadow
        transition-all duration-300 ease-in-out
        ${isCollapsed ? 'w-16' : 'w-64'}
        hidden lg:block
      `}>
        <div className="flex flex-col h-full">
          {/* Collapse Toggle */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {!isCollapsed && (
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Navigation
              </h2>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleCollapse}
              className="academic-transition hover:bg-muted"
            >
              <Icon 
                name={isCollapsed ? "ChevronRight" : "ChevronLeft"} 
                size={16} 
              />
            </Button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems?.map((item) => (
              <div key={item?.path} className="relative group">
                <Button
                  variant={isActivePath(item?.path) ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => handleNavigation(item?.path)}
                  className={`
                    w-full justify-start academic-transition
                    ${isActivePath(item?.path) 
                      ? 'bg-primary/10 text-primary border-primary/20' :'hover:bg-muted text-foreground'
                    }
                    ${isCollapsed ? 'px-2' : 'px-3'}
                  `}
                >
                  <Icon 
                    name={item?.icon} 
                    size={18} 
                    className={isCollapsed ? '' : 'mr-3'} 
                  />
                  {!isCollapsed && (
                    <span className="text-sm font-medium">{item?.label}</span>
                  )}
                </Button>

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="
                    absolute left-full top-0 ml-2 px-2 py-1 
                    bg-popover text-popover-foreground text-xs rounded-md
                    border border-border academic-shadow-lg
                    opacity-0 group-hover:opacity-100 transition-opacity
                    pointer-events-none z-50 whitespace-nowrap
                  ">
                    {item?.tooltip}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Bottom Section */}
          <div className="p-4 border-t border-border space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/settings')}
              className={`
                w-full justify-start academic-transition hover:bg-muted
                ${isCollapsed ? 'px-2' : 'px-3'}
              `}
            >
              <Icon 
                name="Settings" 
                size={18} 
                className={isCollapsed ? '' : 'mr-3'} 
              />
              {!isCollapsed && (
                <span className="text-sm font-medium">Settings</span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/help')}
              className={`
                w-full justify-start academic-transition hover:bg-muted
                ${isCollapsed ? 'px-2' : 'px-3'}
              `}
            >
              <Icon 
                name="HelpCircle" 
                size={18} 
                className={isCollapsed ? '' : 'mr-3'} 
              />
              {!isCollapsed && (
                <span className="text-sm font-medium">Help</span>
              )}
            </Button>
          </div>
        </div>
      </aside>
      {/* Mobile Drawer Overlay */}
      <div className={`
        fixed inset-0 z-50 lg:hidden
        ${isCollapsed ? 'pointer-events-none' : ''}
      `}>
        {/* Backdrop */}
        {!isCollapsed && (
          <div 
            className="absolute inset-0 bg-black/50 academic-transition"
            onClick={onToggleCollapse}
          />
        )}

        {/* Mobile Sidebar */}
        <aside className={`
          absolute left-0 top-0 bottom-0 w-64 bg-card border-r border-border academic-shadow-lg
          transform transition-transform duration-300 ease-in-out
          ${isCollapsed ? '-translate-x-full' : 'translate-x-0'}
        `}>
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="GraduationCap" size={20} color="white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-foreground">EduConnect</h1>
                  <p className="text-xs text-muted-foreground -mt-1">Teacher Portal</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleCollapse}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 p-4 space-y-2">
              {navItems?.map((item) => (
                <Button
                  key={item?.path}
                  variant={isActivePath(item?.path) ? "secondary" : "ghost"}
                  size="sm"
                  onClick={() => {
                    handleNavigation(item?.path);
                    onToggleCollapse();
                  }}
                  className={`
                    w-full justify-start academic-transition
                    ${isActivePath(item?.path) 
                      ? 'bg-primary/10 text-primary border-primary/20' :'hover:bg-muted text-foreground'
                    }
                  `}
                >
                  <Icon name={item?.icon} size={18} className="mr-3" />
                  <span className="text-sm font-medium">{item?.label}</span>
                </Button>
              ))}
            </nav>

            {/* Bottom Section */}
            <div className="p-4 border-t border-border space-y-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  navigate('/settings');
                  onToggleCollapse();
                }}
                className="w-full justify-start academic-transition hover:bg-muted"
              >
                <Icon name="Settings" size={18} className="mr-3" />
                <span className="text-sm font-medium">Settings</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  navigate('/help');
                  onToggleCollapse();
                }}
                className="w-full justify-start academic-transition hover:bg-muted"
              >
                <Icon name="HelpCircle" size={18} className="mr-3" />
                <span className="text-sm font-medium">Help</span>
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};

export default RoleBasedSidebar;