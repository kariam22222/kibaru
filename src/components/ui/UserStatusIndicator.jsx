import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Icon from '../AppIcon';

const UserStatusIndicator = ({ user, expanded = false }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const getVerificationStatus = () => {
    // Admins are always verified
    if (user?.role === 'admin') {
      return {
        label: 'Administrator',
        icon: 'ShieldCheck',
        className: 'verified',
      };
    }
    if (user?.verified || user?.isApproved) {
      return {
        label: 'Verified',
        icon: 'CheckCircle',
        className: 'verified',
      };
    }
    return {
      label: 'Pending Verification',
      icon: 'Clock',
      className: 'pending',
    };
  };

  const status = getVerificationStatus();

  const handleToggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    navigate('/login');
  };

  const handleProfileClick = () => {
    setIsDropdownOpen(false);
    if (user?.role === 'artisan') {
      navigate('/artisan-profile');
    } else if (user?.role === 'admin') {
      navigate('/admin-dashboard');
    } else {
      navigate('/household-dashboard');
    }
  };

  if (expanded) {
    return (
      <div className="w-full p-4 rounded-lg bg-card border border-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon name="User" size={24} color="var(--color-primary)" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-foreground">{user?.name}</p>
          <p className="text-sm text-muted-foreground font-caption">
            {user?.role === 'admin' ? 'Administrator' : user?.role === 'household' ? 'Household' : 'Artisan'}
          </p>
          </div>
        </div>
        <div className={`status-indicator ${status?.className} w-full justify-center`}>
          <Icon name={status?.icon} size={16} />
          <span>{status?.label}</span>
        </div>
        {user?.role === 'artisan' && user?.rating && (
          <div className="flex items-center gap-2 mt-3 justify-center">
            <Icon name="Star" size={16} color="var(--color-warning)" />
            <span className="font-medium text-data">{user?.rating?.toFixed(1)}</span>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="w-full mt-4 px-4 py-2 rounded-md bg-muted text-foreground font-medium hover:bg-muted/80 transition-colors"
        >
          Log Out
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={handleToggleDropdown}
        className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted transition-colors focus-ring"
        aria-label="User menu"
        aria-expanded={isDropdownOpen}
      >
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <Icon name="User" size={18} color="var(--color-primary)" />
        </div>
        <div className="hidden md:block text-left">
          <p className="text-sm font-medium text-foreground">{user?.name}</p>
          <p className="text-xs text-muted-foreground font-caption">
            {user?.role === 'admin' ? 'Administrator' : user?.role === 'household' ? 'Household' : 'Artisan'}
          </p>
        </div>
        <Icon name="ChevronDown" size={16} className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
      </button>
      {isDropdownOpen && (
        <>
          <div
            className="fixed inset-0 z-[40]"
            onClick={() => setIsDropdownOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-lg shadow-lg z-[50] animate-slide-down">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name="User" size={24} color="var(--color-primary)" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-popover-foreground">{user?.name}</p>
                  <p className="text-sm text-muted-foreground font-caption">{user?.email}</p>
                </div>
              </div>
              <div className={`status-indicator ${status?.className}`}>
                <Icon name={status?.icon} size={16} />
                <span>{status?.label}</span>
              </div>
              {user?.role === 'artisan' && user?.rating && (
                <div className="flex items-center gap-2 mt-2">
                  <Icon name="Star" size={16} color="var(--color-warning)" />
                  <span className="font-medium text-data">{user?.rating?.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">({user?.reviewCount} reviews)</span>
                </div>
              )}
            </div>
            <div className="p-2">
              <button
                onClick={handleProfileClick}
                className="w-full px-3 py-2 rounded-md text-left hover:bg-muted transition-colors flex items-center gap-2"
              >
                <Icon name="User" size={18} />
                <span>My Profile</span>
              </button>
              <button
                onClick={() => console.log('Settings clicked')}
                className="w-full px-3 py-2 rounded-md text-left hover:bg-muted transition-colors flex items-center gap-2"
              >
                <Icon name="Settings" size={18} />
                <span>Settings</span>
              </button>
              <button
                onClick={() => console.log('Help clicked')}
                className="w-full px-3 py-2 rounded-md text-left hover:bg-muted transition-colors flex items-center gap-2"
              >
                <Icon name="HelpCircle" size={18} />
                <span>Help & Support</span>
              </button>
            </div>
            <div className="p-2 border-t border-border">
              <button
                onClick={handleLogout}
                className="w-full px-3 py-2 rounded-md text-left hover:bg-destructive/10 text-destructive transition-colors flex items-center gap-2"
              >
                <Icon name="LogOut" size={18} />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default UserStatusIndicator;