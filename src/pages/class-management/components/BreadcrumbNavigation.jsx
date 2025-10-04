import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BreadcrumbNavigation = ({ className = '', classData = null }) => {
  const navigate = useNavigate();

  const breadcrumbItems = [
    {
      label: 'Dashboard',
      path: '/teacher-dashboard',
      icon: 'LayoutDashboard'
    },
    {
      label: 'Classes',
      path: '/teacher-dashboard',
      icon: 'Users'
    },
    {
      label: classData?.name || 'Class Management',
      path: '/class-management',
      icon: 'Settings',
      current: true
    }
  ];

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div className={`flex items-center justify-between ${className}`}>
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm">
        {breadcrumbItems?.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            {index > 0 && (
              <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
            )}
            <button
              onClick={() => !item?.current && handleNavigate(item?.path)}
              className={`flex items-center space-x-1 academic-transition ${
                item?.current
                  ? 'text-foreground font-medium cursor-default'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              disabled={item?.current}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
            </button>
          </div>
        ))}
      </nav>
      {/* Quick Actions */}
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/teacher-dashboard')}
        >
          <Icon name="ArrowLeft" size={16} className="mr-2" />
          Back to Dashboard
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => window.location?.reload()}
        >
          <Icon name="RefreshCw" size={16} />
        </Button>
      </div>
    </div>
  );
};

export default BreadcrumbNavigation;