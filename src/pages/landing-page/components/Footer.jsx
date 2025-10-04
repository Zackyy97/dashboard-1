import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const supportLinks = [
    { label: 'Help Center', icon: 'HelpCircle' },
    { label: 'Documentation', icon: 'BookOpen' },
    { label: 'Contact Support', icon: 'MessageCircle' },
    { label: 'System Status', icon: 'Activity' }
  ];

  const universityInfo = [
    { label: 'Privacy Policy', icon: 'Shield' },
    { label: 'Terms of Service', icon: 'FileText' },
    { label: 'Academic Integrity', icon: 'Award' },
    { label: 'Accessibility', icon: 'Eye' }
  ];

  return (
    <footer className="bg-muted/30 border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="GraduationCap" size={24} color="white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">EduConnect</h3>
                <p className="text-sm text-muted-foreground">Educational Dashboard</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">
              Empowering educators and students with modern classroom management tools, 
              AI-powered evaluation systems, and seamless communication platforms.
            </p>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <Icon name="Mail" size={18} />
              </Button>
              <Button variant="ghost" size="icon">
                <Icon name="Phone" size={18} />
              </Button>
              <Button variant="ghost" size="icon">
                <Icon name="Globe" size={18} />
              </Button>
            </div>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-lg font-medium text-foreground mb-4">Support</h4>
            <div className="space-y-3">
              {supportLinks?.map((link, index) => (
                <button
                  key={index}
                  className="flex items-center space-x-2 text-muted-foreground hover:text-foreground academic-transition group"
                >
                  <Icon name={link?.icon} size={16} className="group-hover:text-primary academic-transition" />
                  <span className="text-sm">{link?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* University Info */}
          <div>
            <h4 className="text-lg font-medium text-foreground mb-4">University</h4>
            <div className="space-y-3">
              {universityInfo?.map((info, index) => (
                <button
                  key={index}
                  className="flex items-center space-x-2 text-muted-foreground hover:text-foreground academic-transition group"
                >
                  <Icon name={info?.icon} size={16} className="group-hover:text-primary academic-transition" />
                  <span className="text-sm">{info?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <p className="text-sm text-muted-foreground">
                © {currentYear} EduConnect. All rights reserved.
              </p>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span className="text-sm text-muted-foreground">Secure & Compliant</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-sm text-muted-foreground">System Operational</span>
              </div>
              <Button variant="ghost" size="sm">
                <Icon name="ExternalLink" size={14} className="mr-2" />
                Status Page
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;