import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const StudentLoginForm = ({ onAuthenticate = () => {} }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    matricule: '',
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
    
    if (!formData?.matricule) {
      newErrors.matricule = 'Matricule number is required';
    } else if (!/^[A-Z]{2}\d{6}$/?.test(formData?.matricule)) {
      newErrors.matricule = 'Matricule must be in format: AB123456 (2 letters + 6 digits)';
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
      
      // Mock authentication - check for demo credentials
      const validCredentials = [
        { matricule: 'ST123456', password: 'student123', name: 'Alex Martinez', groupLeader: true },
        { matricule: 'ST789012', password: 'student456', name: 'Emma Johnson', groupLeader: false },
        { matricule: 'ST345678', password: 'student789', name: 'Michael Chen', groupLeader: true }
      ];
      
      const user = validCredentials?.find(
        cred => cred?.matricule === formData?.matricule && cred?.password === formData?.password
      );
      
      if (!user) {
        setErrors({
          submit: 'Invalid matricule or password. Try: ST123456 / student123'
        });
        return;
      }
      
      const userData = {
        id: user?.matricule,
        name: user?.name,
        matricule: user?.matricule,
        role: 'student',
        isGroupLeader: user?.groupLeader
      };
      
      onAuthenticate(userData);
      navigate('/student-dashboard');
      
    } catch (error) {
      setErrors({
        submit: 'Authentication failed. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-card p-8 rounded-lg border border-border academic-shadow">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="BookOpen" size={32} className="text-primary" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Student Portal</h2>
        <p className="text-muted-foreground">
          Access your classes and group leadership dashboard
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Matricule Number"
          type="text"
          name="matricule"
          value={formData?.matricule}
          onChange={handleInputChange}
          placeholder="Enter your matricule (e.g., ST123456)"
          error={errors?.matricule}
          required
          disabled={isLoading}
          description="Your unique student identification number"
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
          {isLoading ? 'Signing In...' : 'Sign In to Student Portal'}
        </Button>
      </form>
      {/* Demo Credentials Info */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
        <h4 className="text-sm font-medium text-foreground mb-2">Demo Credentials:</h4>
        <div className="text-xs text-muted-foreground space-y-1">
          <p>• ST123456 / student123 (Group Leader)</p>
          <p>• ST789012 / student456 (Regular Student)</p>
          <p>• ST345678 / student789 (Group Leader)</p>
        </div>
      </div>
      {/* Alternative Options */}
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
            University Email
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            disabled={isLoading}
            className="w-full"
          >
            <Icon name="Shield" size={16} className="mr-2" />
            Campus ID
          </Button>
        </div>
      </div>
      {/* Role Switch */}
      <div className="mt-6 pt-6 border-t border-border text-center">
        <p className="text-sm text-muted-foreground mb-2">
          Are you a teacher?
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/teacher-login')}
          disabled={isLoading}
        >
          Switch to Teacher Portal
        </Button>
      </div>
    </div>
  );
};

export default StudentLoginForm;