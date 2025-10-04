import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const AuthenticationContainer = ({ 
  role = 'teacher', 
  onAuthenticate = () => {} 
}) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock authentication success
      const userData = {
        id: '1',
        name: role === 'teacher' ? 'Dr. Sarah Johnson' : 'Alex Martinez',
        email: formData?.email,
        role: role
      };
      
      onAuthenticate(userData);
      
      // Navigate to appropriate dashboard
      if (role === 'teacher') {
        navigate('/teacher-dashboard');
      } else {
        navigate('/student-dashboard');
      }
      
    } catch (error) {
      setErrors({
        submit: 'Authentication failed. Please check your credentials.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const roleConfig = {
    teacher: {
      title: 'Teacher Portal',
      subtitle: 'Access your classes and manage student evaluations',
      icon: 'GraduationCap',
      features: [
        'Manage multiple classes and student groups',
        'AI-powered evaluation and grading tools',
        'Real-time communication with students',
        'Comprehensive analytics and reporting'
      ]
    },
    student: {
      title: 'Student Portal',
      subtitle: 'Connect with your teachers and track your progress',
      icon: 'BookOpen',
      features: [
        'View class assignments and materials',
        'Communicate with teachers and peers',
        'Track your academic progress',
        'Access group collaboration tools'
      ]
    }
  };

  const config = roleConfig?.[role];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Branding & Features */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary text-primary-foreground p-12 flex-col justify-center">
        <div className="max-w-md">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Icon name={config?.icon} size={28} color="white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">EduConnect</h1>
              <p className="text-primary-foreground/80 text-sm">Educational Dashboard</p>
            </div>
          </div>
          
          <h2 className="text-3xl font-semibold mb-4">{config?.title}</h2>
          <p className="text-primary-foreground/90 mb-8 text-lg leading-relaxed">
            {config?.subtitle}
          </p>
          
          <div className="space-y-4">
            {config?.features?.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center mt-0.5">
                  <Icon name="Check" size={12} color="white" />
                </div>
                <p className="text-primary-foreground/90 text-sm leading-relaxed">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Right Panel - Authentication Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Header */}
          <div className="lg:hidden text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Icon name={config?.icon} size={24} color="white" />
              </div>
              <h1 className="text-xl font-semibold text-foreground">EduConnect</h1>
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">{config?.title}</h2>
            <p className="text-muted-foreground">{config?.subtitle}</p>
          </div>

          {/* Authentication Form */}
          <div className="bg-card p-8 rounded-lg border border-border academic-shadow">
            <div className="hidden lg:block text-center mb-6">
              <h2 className="text-2xl font-semibold text-foreground mb-2">Welcome Back</h2>
              <p className="text-muted-foreground">
                Sign in to your {role} account to continue
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData?.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                error={errors?.email}
                required
                disabled={isLoading}
              />

              <Input
                label="Password"
                type="password"
                name="password"
                value={formData?.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                error={errors?.password}
                required
                disabled={isLoading}
              />

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData?.rememberMe}
                    onChange={handleInputChange}
                    disabled={isLoading}
                    className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm text-foreground">Remember me</span>
                </label>
                
                <button
                  type="button"
                  className="text-sm text-primary hover:text-primary/80 academic-transition"
                  disabled={isLoading}
                >
                  Forgot password?
                </button>
              </div>

              {errors?.submit && (
                <div className="p-3 bg-error/10 border border-error/20 rounded-md">
                  <p className="text-sm text-error">{errors?.submit}</p>
                </div>
              )}

              <Button
                type="submit"
                variant="default"
                size="lg"
                loading={isLoading}
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            {/* Alternative Login Options */}
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-center text-sm text-muted-foreground mb-4">
                Or continue with
              </p>
              
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={isLoading}
                  className="w-full"
                >
                  <Icon name="Mail" size={16} className="mr-2" />
                  Google
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  disabled={isLoading}
                  className="w-full"
                >
                  <Icon name="Shield" size={16} className="mr-2" />
                  SSO
                </Button>
              </div>
            </div>

            {/* Role Switch */}
            <div className="mt-6 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-2">
                {role === 'teacher' ? 'Are you a student?' : 'Are you a teacher?'}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(role === 'teacher' ? '/student-login' : '/teacher-login')}
                disabled={isLoading}
              >
                Switch to {role === 'teacher' ? 'Student' : 'Teacher'} Portal
              </Button>
            </div>
          </div>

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
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationContainer;