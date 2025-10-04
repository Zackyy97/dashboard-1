import React from 'react';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <div className="text-center mb-16">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mr-4">
            <Icon name="GraduationCap" size={32} color="white" />
          </div>
          <div className="text-left">
            <h1 className="text-4xl lg:text-5xl font-semibold text-foreground">
              EduConnect
            </h1>
            <p className="text-lg text-muted-foreground">Educational Dashboard</p>
          </div>
        </div>
        
        <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-6 leading-tight">
          Streamline University Classroom Management
        </h2>
        
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Empower educators with AI-powered grading, seamless communication tools, and comprehensive class management features designed for modern university environments.
        </p>
      </div>
    </div>
  );
};

export default HeroSection;