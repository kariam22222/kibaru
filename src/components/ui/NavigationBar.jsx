import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Icon from '../AppIcon';
import Button from './Button';
import UserStatusIndicator from './UserStatusIndicator';
import JobStatusNotification from './JobStatusNotification';
import SearchQuickAccess from './SearchQuickAccess';

const NavigationBar = ({ jobNotifications = [] }) => {
  const { user: currentUser } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location?.pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navigationItems = [
    {
      label: 'Home',
      path: currentUser ? '/household-dashboard' : '/landing-page',
      icon: 'Home',
      roles: ['household', 'artisan', 'guest'],
    },
    {
      label: 'Find Fundis',
      path: '/find-fundis',
      icon: 'Search',
      roles: ['household', 'guest'],
    },
    {
      label: 'My Jobs',
      path: '/my-jobs',
      icon: 'Briefcase',
      roles: ['household'],
      hasNotifications: jobNotifications?.length > 0,
      notificationCount: jobNotifications?.length,
    },
    {
      label: 'My Services',
      path: '/my-services',
      icon: 'Wrench',
      roles: ['artisan'],
    },
    {
      label: 'Admin Panel',
      path: '/admin-dashboard',
      icon: 'Shield',
      roles: ['admin'],
    },
  ];

  const filteredNavItems = navigationItems?.filter(item => {
    if (!currentUser) return item?.roles?.includes('guest');
    return item?.roles?.includes(currentUser?.role);
  });

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <nav className="nav-container">
        <div className="nav-content">
          <Link to="/landing-page" className="nav-logo">
            <div className="nav-logo-icon">
              <Icon name="Hammer" size={24} color="#FFFFFF" />
            </div>
            <span className="font-heading font-semibold text-xl">Kibaru</span>
          </Link>

          <div className="nav-menu">
            {filteredNavItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`nav-item ${isActivePath(item?.path) ? 'active' : ''}`}
              >
                <div className="flex items-center gap-2 relative">
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.label}</span>
                  {item?.hasNotifications && item?.notificationCount > 0 && (
                    <span className="notification-badge">{item?.notificationCount}</span>
                  )}
                </div>
              </Link>
            ))}
          </div>

          <div className="nav-actions">
            {currentUser && <SearchQuickAccess />}
            
            {currentUser ? (
              <UserStatusIndicator user={currentUser} />
            ) : (
              <div className="hidden lg:flex items-center gap-3">
                <Link to="/registration">
                  <Button variant="outline" size="default">
                    Sign Up
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="default" size="default">
                    Log In
                  </Button>
                </Link>
              </div>
            )}

            <button
              onClick={handleMobileMenuToggle}
              className="mobile-menu-button"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
            </button>
          </div>
        </div>
      </nav>
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay animate-fade-in">
          <div className="mobile-menu-content">
            <div className="flex flex-col gap-2 mb-8">
              {filteredNavItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`mobile-nav-item ${isActivePath(item?.path) ? 'active' : ''}`}
                >
                  <div className="flex items-center gap-3 relative">
                    <Icon name={item?.icon} size={24} />
                    <span>{item?.label}</span>
                    {item?.hasNotifications && item?.notificationCount > 0 && (
                      <span className="notification-badge">{item?.notificationCount}</span>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {!currentUser && (
              <div className="flex flex-col gap-3 mt-auto mb-8">
                <Link to="/registration" className="w-full">
                  <Button variant="outline" size="lg" fullWidth>
                    Sign Up
                  </Button>
                </Link>
                <Link to="/login" className="w-full">
                  <Button variant="default" size="lg" fullWidth>
                    Log In
                  </Button>
                </Link>
              </div>
            )}

            {currentUser && (
              <div className="mt-auto mb-8">
                <UserStatusIndicator user={currentUser} expanded />
              </div>
            )}
          </div>
        </div>
      )}
      {currentUser && jobNotifications?.length > 0 && (
        <JobStatusNotification notifications={jobNotifications} />
      )}
    </>
  );
};

export default NavigationBar;