import React from 'react';
import GlobalHeader from '../../components/ui/GlobalHeader';
import HeroSection from './components/HeroSection';
import RoleSelectionCard from './components/RoleSelectionCard';
import FeatureOverview from './components/FeatureOverview';
import Footer from './components/Footer';

const LandingPage = () => {
  const teacherFeatures = [
    "Create and manage multiple classes with ease",
    "AI-powered automated grading system",
    "Real-time communication with group leaders",
    "Comprehensive analytics and progress tracking",
    "Google Sheets and GitHub API integration",
    "Export detailed Excel reports"
  ];

  const studentFeatures = [
    "Access class materials and assignments",
    "Communicate directly with instructors",
    "Track academic progress and grades",
    "Collaborate with group members",
    "Receive real-time notifications",
    "View detailed performance analytics"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Global Header */}
      <GlobalHeader />
      
      {/* Main Content */}
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Hero Section */}
          <HeroSection />

          {/* Role Selection Cards */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-2xl font-semibold text-foreground mb-4">
                Choose Your Role
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Select your role to access the appropriate dashboard and tools designed for your educational needs.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Teacher Card */}
              <RoleSelectionCard
                role="EDUCATOR"
                title="Teacher Portal"
                description="Comprehensive classroom management tools for educators to create classes, manage students, and automate evaluations with AI-powered grading systems."
                features={teacherFeatures}
                icon="GraduationCap"
                buttonText="Access Teacher Portal"
                navigateTo="/teacher-login"
                isPrimary={true}
              />

              {/* Student Card */}
              <RoleSelectionCard
                role="STUDENT"
                title="Student Portal"
                description="Access your classes, assignments, and communicate with instructors through an intuitive student-focused dashboard interface."
                features={studentFeatures}
                icon="BookOpen"
                buttonText="Access Student Portal"
                navigateTo="/student-login"
                isPrimary={false}
              />
            </div>
          </div>

          {/* Feature Overview */}
          <FeatureOverview />

          {/* Call to Action Section */}
          <div className="text-center bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-12 border border-primary/10">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Ready to Transform Your Classroom?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of educators and students who are already using EduConnect to streamline their academic workflows and improve learning outcomes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span>Trusted by 500+ Universities</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span>99.9% Uptime Guarantee</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span>24/7 Support Available</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default LandingPage;