import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StudentLoginHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between mb-8">
      {/* Logo Section */}
      <button
        onClick={() => navigate('/landing-page')}
        className="flex items-center space-x-3 academic-transition hover:opacity-80"
      >
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <Icon name="GraduationCap" size={24} color="white" />
        </div>
        <div className="text-left">
          <h1 className="text-xl font-semibold text-foreground">EduConnect</h1>
          <p className="text-xs text-muted-foreground -mt-1">Student Access</p>
        </div>
      </button>

      {/* Navigation Actions */}
      <div className="flex items-center space-x-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/landing-page')}
          className="flex items-center"
        >
          <Icon name="ArrowLeft" size={16} className="mr-2" />
          <span className="hidden sm:inline">Back to Home</span>
          <span className="sm:hidden">Back</span>
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/teacher-login')}
          className="flex items-center"
        >
          <Icon name="Users" size={16} className="mr-2" />
          <span className="hidden sm:inline">Teacher Portal</span>
          <span className="sm:hidden">Teacher</span>
        </Button>
      </div>
    </div>
  );
};

export default StudentLoginHeader;