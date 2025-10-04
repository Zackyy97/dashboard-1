import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GlobalHeader from '../../components/ui/GlobalHeader';
import LoginForm from './components/LoginForm';
import FeaturesSidebar from './components/FeaturesSidebar';
import SecurityNotice from './components/SecurityNotice';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const TeacherLogin = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Mock credentials for demonstration
  const mockCredentials = {
    email: 'teacher@university.edu',
    password: 'teacher123'
  };

  const handleLogin = async (formData) => {
    setIsLoading(true);
    setLoginError('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Check mock credentials
      if (formData?.email === mockCredentials?.email && formData?.password === mockCredentials?.password) {
        // Simulate successful login
        const userData = {
          id: '1',
          name: 'Dr. Sarah Johnson',
          email: formData?.email,
          role: 'teacher',
          department: 'Computer Science',
          classes: 12,
          students: 245
        };
        
        // Store user data (in real app, this would be handled by auth context)
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('isAuthenticated', 'true');
        
        // Navigate to teacher dashboard
        navigate('/teacher-dashboard');
      } else {
        setLoginError(`Invalid credentials. Use: ${mockCredentials?.email} / ${mockCredentials?.password}`);
      }
    } catch (error) {
      setLoginError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLanding = () => {
    navigate('/landing-page');
  };

  return (
    <div className="min-h-screen bg-background">
      <GlobalHeader />
      <div className="pt-16 min-h-screen">
        {/* Main Content */}
        <div className="container mx-auto px-6 py-8">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
            <button 
              onClick={handleBackToLanding}
              className="hover:text-foreground academic-transition"
            >
              Home
            </button>
            <Icon name="ChevronRight" size={16} />
            <span className="text-foreground">Teacher Login</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Features Sidebar (Desktop) */}
            <div className="hidden lg:block">
              <FeaturesSidebar />
            </div>

            {/* Center Column - Login Form */}
            <div className="lg:col-span-1 flex flex-col justify-center">
              <div className="mb-8">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBackToLanding}
                  className="mb-4"
                >
                  <Icon name="ArrowLeft" size={16} className="mr-2" />
                  Back to Role Selection
                </Button>
              </div>

              {loginError && (
                <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Icon name="AlertCircle" size={16} className="text-error" />
                    <p className="text-sm text-error font-medium">Login Failed</p>
                  </div>
                  <p className="text-sm text-error mt-1">{loginError}</p>
                </div>
              )}

              <LoginForm onSubmit={handleLogin} isLoading={isLoading} />

              {/* Mobile Features Summary */}
              <div className="lg:hidden mt-8">
                <div className="bg-card p-6 rounded-lg border border-border academic-shadow">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Teacher Portal Features
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Icon name="Users" size={20} className="text-primary" />
                      </div>
                      <p className="text-sm font-medium text-foreground">Class Management</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Icon name="ClipboardCheck" size={20} className="text-accent" />
                      </div>
                      <p className="text-sm font-medium text-foreground">AI Grading</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Icon name="MessageSquare" size={20} className="text-secondary" />
                      </div>
                      <p className="text-sm font-medium text-foreground">Communication</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Icon name="BarChart3" size={20} className="text-success" />
                      </div>
                      <p className="text-sm font-medium text-foreground">Analytics</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Security Notice */}
            <div className="hidden lg:block">
              <SecurityNotice />
            </div>
          </div>

          {/* Mobile Security Notice */}
          <div className="lg:hidden mt-8">
            <SecurityNotice />
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-border bg-card mt-16">
          <div className="container mx-auto px-6 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Icon name="GraduationCap" size={20} color="white" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">EduConnect</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Empowering educators with intelligent classroom management tools.
                </p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">Support</h4>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Help Center</p>
                  <p className="text-sm text-muted-foreground">Contact Support</p>
                  <p className="text-sm text-muted-foreground">System Status</p>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">University</h4>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">IT Services</p>
                  <p className="text-sm text-muted-foreground">Privacy Policy</p>
                  <p className="text-sm text-muted-foreground">Terms of Use</p>
                </div>
              </div>
            </div>
            
            <div className="border-t border-border mt-8 pt-8 text-center">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} EduConnect. All rights reserved. | University Educational Technology
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default TeacherLogin;