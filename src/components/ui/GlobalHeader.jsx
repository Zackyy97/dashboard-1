import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const GlobalHeader = ({ user = null, onLogout = () => {} }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState('en');

  const handleLogoClick = () => {
    if (user) {
      if (user?.role === 'teacher') {
        navigate('/teacher-dashboard');
      } else if (user?.role === 'student') {
        navigate('/student-dashboard');
      }
    } else {
      navigate('/landing-page');
    }
  };

  const handleLanguageToggle = () => {
    const newLang = language === 'en' ? 'es' : 'en';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const handleLogout = () => {
    onLogout();
    navigate('/landing-page');
  };

  const isAuthPage = location?.pathname?.includes('login');
  const isLandingPage = location?.pathname === '/landing-page';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border academic-shadow">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center">
          <button
            onClick={handleLogoClick}
            className="flex items-center space-x-3 academic-transition hover:opacity-80"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="GraduationCap" size={20} color="white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-semibold text-foreground">EduConnect</h1>
              <p className="text-xs text-muted-foreground -mt-1">Dashboard</p>
            </div>
          </button>
        </div>

        {/* Navigation Section */}
        <div className="flex items-center space-x-4">
          {/* Language Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLanguageToggle}
            className="hidden sm:flex"
          >
            <Icon name="Globe" size={16} className="mr-2" />
            {language === 'en' ? 'EN' : 'ES'}
          </Button>

          {/* Authenticated User Menu */}
          {user && (
            <>
              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative">
                <Icon name="Bell" size={20} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full"></span>
              </Button>

              {/* User Profile Dropdown */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center space-x-2"
                >
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} color="white" />
                  </div>
                  <span className="hidden md:block text-sm font-medium">
                    {user?.name || 'User'}
                  </span>
                  <Icon name="ChevronDown" size={16} />
                </Button>

                {/* Dropdown Menu */}
                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md academic-shadow-lg z-50">
                    <div className="py-1">
                      <div className="px-4 py-2 border-b border-border">
                        <p className="text-sm font-medium text-foreground">{user?.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                      </div>
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          navigate('/profile');
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-foreground hover:bg-muted academic-transition"
                      >
                        <Icon name="User" size={16} className="mr-3" />
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          navigate('/settings');
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-foreground hover:bg-muted academic-transition"
                      >
                        <Icon name="Settings" size={16} className="mr-3" />
                        Settings
                      </button>
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          navigate('/help');
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-foreground hover:bg-muted academic-transition"
                      >
                        <Icon name="HelpCircle" size={16} className="mr-3" />
                        Help
                      </button>
                      <div className="border-t border-border">
                        <button
                          onClick={handleLogout}
                          className="flex items-center w-full px-4 py-2 text-sm text-error hover:bg-muted academic-transition"
                        >
                          <Icon name="LogOut" size={16} className="mr-3" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Back Navigation for Auth Pages */}
          {isAuthPage && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/landing-page')}
              className="flex items-center"
            >
              <Icon name="ArrowLeft" size={16} className="mr-2" />
              Back
            </Button>
          )}

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sm:hidden"
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-card border-t border-border">
          <div className="px-4 py-2 space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLanguageToggle}
              className="w-full justify-start"
            >
              <Icon name="Globe" size={16} className="mr-3" />
              Language: {language === 'en' ? 'English' : 'Español'}
            </Button>
            
            {user && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsMenuOpen(false);
                    navigate('/profile');
                  }}
                  className="w-full justify-start"
                >
                  <Icon name="User" size={16} className="mr-3" />
                  Profile
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsMenuOpen(false);
                    navigate('/settings');
                  }}
                  className="w-full justify-start"
                >
                  <Icon name="Settings" size={16} className="mr-3" />
                  Settings
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="w-full justify-start text-error"
                >
                  <Icon name="LogOut" size={16} className="mr-3" />
                  Sign Out
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default GlobalHeader;