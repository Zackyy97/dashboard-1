import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ClassDetailsTab = ({ classData, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    semester: '',
    subject: '',
    maxStudents: '',
    groupSize: '',
    autoAssignGroups: false,
    allowSelfEnrollment: false,
    enableGitHubIntegration: false,
    evaluationMethod: 'manual'
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (classData) {
      setFormData({
        name: classData?.name || '',
        description: classData?.description || '',
        semester: classData?.semester || '',
        subject: classData?.subject || '',
        maxStudents: classData?.maxStudents || '',
        groupSize: classData?.groupSize || '',
        autoAssignGroups: classData?.autoAssignGroups || false,
        allowSelfEnrollment: classData?.allowSelfEnrollment || false,
        enableGitHubIntegration: classData?.enableGitHubIntegration || false,
        evaluationMethod: classData?.evaluationMethod || 'manual'
      });
    }
  }, [classData]);

  const semesterOptions = [
    { value: 'fall-2024', label: 'Fall 2024' },
    { value: 'spring-2025', label: 'Spring 2025' },
    { value: 'summer-2025', label: 'Summer 2025' },
    { value: 'fall-2025', label: 'Fall 2025' }
  ];

  const subjectOptions = [
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'physics', label: 'Physics' },
    { value: 'chemistry', label: 'Chemistry' },
    { value: 'biology', label: 'Biology' },
    { value: 'engineering', label: 'Engineering' }
  ];

  const evaluationOptions = [
    { value: 'manual', label: 'Manual Grading' },
    { value: 'ai-assisted', label: 'AI-Assisted Grading' },
    { value: 'automated', label: 'Fully Automated' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));
    setHasChanges(true);
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      onSave(formData);
      setHasChanges(false);
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving class details:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (classData) {
      setFormData({
        name: classData?.name || '',
        description: classData?.description || '',
        semester: classData?.semester || '',
        subject: classData?.subject || '',
        maxStudents: classData?.maxStudents || '',
        groupSize: classData?.groupSize || '',
        autoAssignGroups: classData?.autoAssignGroups || false,
        allowSelfEnrollment: classData?.allowSelfEnrollment || false,
        enableGitHubIntegration: classData?.enableGitHubIntegration || false,
        evaluationMethod: classData?.evaluationMethod || 'manual'
      });
    }
    setHasChanges(false);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Class Information</h3>
          <p className="text-sm text-muted-foreground">
            Configure basic class settings and enrollment options
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {hasChanges && (
            <span className="text-xs text-warning bg-warning/10 px-2 py-1 rounded-md">
              Unsaved changes
            </span>
          )}
          {!isEditing ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(true)}
            >
              <Icon name="Edit" size={16} className="mr-2" />
              Edit Details
            </Button>
          ) : (
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancel}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleSave}
                loading={isSaving}
                disabled={!hasChanges}
              >
                <Icon name="Save" size={16} className="mr-2" />
                Save Changes
              </Button>
            </div>
          )}
        </div>
      </div>
      {/* Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground">Basic Information</h4>
          
          <Input
            label="Class Name"
            name="name"
            value={formData?.name}
            onChange={handleInputChange}
            placeholder="Enter class name"
            disabled={!isEditing}
            required
          />

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Description</label>
            <textarea
              name="description"
              value={formData?.description}
              onChange={handleInputChange}
              placeholder="Enter class description"
              disabled={!isEditing}
              rows={3}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>

          <Select
            label="Semester"
            options={semesterOptions}
            value={formData?.semester}
            onChange={(value) => handleSelectChange('semester', value)}
            placeholder="Select semester"
            disabled={!isEditing}
            required
          />

          <Select
            label="Subject Area"
            options={subjectOptions}
            value={formData?.subject}
            onChange={(value) => handleSelectChange('subject', value)}
            placeholder="Select subject"
            disabled={!isEditing}
            required
          />
        </div>

        {/* Configuration */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground">Configuration</h4>
          
          <Input
            label="Maximum Students"
            name="maxStudents"
            type="number"
            value={formData?.maxStudents}
            onChange={handleInputChange}
            placeholder="Enter max students"
            disabled={!isEditing}
            min="1"
            max="200"
          />

          <Input
            label="Group Size"
            name="groupSize"
            type="number"
            value={formData?.groupSize}
            onChange={handleInputChange}
            placeholder="Students per group"
            disabled={!isEditing}
            min="2"
            max="10"
          />

          <Select
            label="Evaluation Method"
            options={evaluationOptions}
            value={formData?.evaluationMethod}
            onChange={(value) => handleSelectChange('evaluationMethod', value)}
            placeholder="Select evaluation method"
            disabled={!isEditing}
            description="Choose how assignments will be graded"
          />
        </div>
      </div>
      {/* Settings */}
      <div className="space-y-4">
        <h4 className="text-md font-medium text-foreground">Class Settings</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 p-4 border border-border rounded-lg">
            <input
              type="checkbox"
              name="autoAssignGroups"
              checked={formData?.autoAssignGroups}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
            />
            <div>
              <label className="text-sm font-medium text-foreground">Auto-assign Groups</label>
              <p className="text-xs text-muted-foreground">
                Automatically create groups when students enroll
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 border border-border rounded-lg">
            <input
              type="checkbox"
              name="allowSelfEnrollment"
              checked={formData?.allowSelfEnrollment}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
            />
            <div>
              <label className="text-sm font-medium text-foreground">Self-enrollment</label>
              <p className="text-xs text-muted-foreground">
                Allow students to join the class independently
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 border border-border rounded-lg">
            <input
              type="checkbox"
              name="enableGitHubIntegration"
              checked={formData?.enableGitHubIntegration}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
            />
            <div>
              <label className="text-sm font-medium text-foreground">GitHub Integration</label>
              <p className="text-xs text-muted-foreground">
                Enable code analysis and contribution tracking
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Class Statistics */}
      <div className="bg-muted/30 rounded-lg p-6">
        <h4 className="text-md font-medium text-foreground mb-4">Class Statistics</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-semibold text-primary">24</p>
            <p className="text-sm text-muted-foreground">Enrolled Students</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-semibold text-accent">6</p>
            <p className="text-sm text-muted-foreground">Active Groups</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-semibold text-warning">12</p>
            <p className="text-sm text-muted-foreground">Pending Evaluations</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-semibold text-success">85%</p>
            <p className="text-sm text-muted-foreground">Average Grade</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassDetailsTab;