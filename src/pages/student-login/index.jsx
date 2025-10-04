import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentLoginForm from './components/StudentLoginForm';
import StudentFeatureHighlight from './components/StudentFeatureHighlight';
import StudentLoginHeader from './components/StudentLoginHeader';
import Icon from '../../components/AppIcon';


const StudentLogin = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const handleAuthenticate = (userData) => {
    // Store user data in localStorage for demo purposes
    localStorage.setItem('currentUser', JSON.stringify(userData));
    localStorage.setItem('isAuthenticated', 'true');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden p-6 border-b border-border">
        <StudentLoginHeader />
      </div>

      <div className="min-h-screen lg:min-h-[calc(100vh-0px)] flex">
        {/* Left Panel - Feature Highlight */}
        <div className="hidden lg:flex lg:w-1/2 bg-primary text-primary-foreground p-12 flex-col justify-center">
          <div className="max-w-md mx-auto">
            <StudentFeatureHighlight />
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="flex-1 flex flex-col">
          {/* Desktop Header */}
          <div className="hidden lg:block p-6 border-b border-border">
            <StudentLoginHeader />
          </div>

          {/* Login Form Container */}
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="w-full max-w-md">
              {/* Mobile Feature Summary */}
              <div className="lg:hidden text-center mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="BookOpen" size={32} className="text-primary" />
                </div>
                <h2 className="text-2xl font-semibold text-foreground mb-2">
                  Student Portal
                </h2>
                <p className="text-muted-foreground mb-4">
                  Access your classes and group leadership tools
                </p>
                
                {/* Mobile Feature Pills */}
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                    Group Leadership
                  </span>
                  <span className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full">
                    Teacher Chat
                  </span>
                  <span className="px-3 py-1 bg-success/10 text-success text-xs rounded-full">
                    Progress Tracking
                  </span>
                </div>
              </div>

              {/* Login Form */}
              <StudentLoginForm onAuthenticate={handleAuthenticate} />

              {/* Footer */}
              <div className="mt-8 text-center">
                <p className="text-xs text-muted-foreground">
                  By signing in, you agree to our{' '}
                  <button className="text-primary hover:text-primary/80 academic-transition">
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button className="text-primary hover:text-primary/80 academic-transition">
                    Privacy Policy
                  </button>
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Academic Year 2024-2025 • Secure Student Access
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Feature Highlight */}
      <div className="lg:hidden bg-muted/30 p-6">
        <div className="max-w-md mx-auto">
          <h3 className="text-lg font-semibold text-foreground mb-4 text-center">
            Why Choose EduConnect?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="text-center p-4 bg-background rounded-lg border border-border">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Icon name="MessageSquare" size={20} className="text-primary" />
              </div>
              <h4 className="text-sm font-medium text-foreground mb-1">
                Direct Communication
              </h4>
              <p className="text-xs text-muted-foreground">
                Chat with teachers as group leader
              </p>
            </div>
            
            <div className="text-center p-4 bg-background rounded-lg border border-border">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Icon name="BarChart3" size={20} className="text-accent" />
              </div>
              <h4 className="text-sm font-medium text-foreground mb-1">
                Progress Tracking
              </h4>
              <p className="text-xs text-muted-foreground">
                Monitor your academic growth
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;