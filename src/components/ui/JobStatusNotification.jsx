import React, { useState } from 'react';
import Icon from '../AppIcon';

const JobStatusNotification = ({ notifications = [] }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (notifications?.length === 0) return null;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return { icon: 'Clock', color: 'var(--color-warning)' };
      case 'accepted':
        return { icon: 'CheckCircle', color: 'var(--color-success)' };
      case 'in_progress':
        return { icon: 'Loader', color: 'var(--color-primary)' };
      case 'completed':
        return { icon: 'CheckCircle2', color: 'var(--color-success)' };
      case 'payment_pending':
        return { icon: 'CreditCard', color: 'var(--color-warning)' };
      default:
        return { icon: 'Bell', color: 'var(--color-foreground)' };
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending':
        return 'Pending Response';
      case 'accepted':
        return 'Accepted';
      case 'in_progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'payment_pending':
        return 'Payment Required';
      default:
        return 'Update';
    }
  };

  const urgentNotifications = notifications?.filter(n => 
    n?.status === 'payment_pending' || n?.status === 'pending'
  );

  const handleToggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] max-w-sm">
      <div className="relative">
        <button
          onClick={handleToggleExpanded}
          className="flex items-center gap-3 px-4 py-3 bg-card border border-border rounded-lg shadow-lg hover:shadow-xl transition-all focus-ring"
          aria-label="Job notifications"
          aria-expanded={isExpanded}
        >
          <div className="relative">
            <Icon name="Briefcase" size={24} color="var(--color-primary)" />
            {urgentNotifications?.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-medium flex items-center justify-center">
                {urgentNotifications?.length}
              </span>
            )}
          </div>
          <div className="text-left">
            <p className="font-medium text-foreground">Job Updates</p>
            <p className="text-sm text-muted-foreground font-caption">
              {notifications?.length} active {notifications?.length === 1 ? 'job' : 'jobs'}
            </p>
          </div>
          <Icon 
            name="ChevronUp" 
            size={20} 
            className={`transition-transform ${isExpanded ? '' : 'rotate-180'}`}
          />
        </button>

        {isExpanded && (
          <>
            <div
              className="fixed inset-0 z-[90]"
              onClick={() => setIsExpanded(false)}
            />
            <div className="absolute bottom-full right-0 mb-2 w-80 bg-popover border border-border rounded-lg shadow-xl z-[100] animate-slide-down max-h-96 overflow-y-auto">
              <div className="p-4 border-b border-border">
                <h3 className="font-heading font-semibold text-lg text-popover-foreground">Job Updates</h3>
                <p className="text-sm text-muted-foreground font-caption mt-1">
                  {notifications?.length} active {notifications?.length === 1 ? 'job' : 'jobs'}
                </p>
              </div>
              <div className="divide-y divide-border">
                {notifications?.map((notification) => {
                  const statusInfo = getStatusIcon(notification?.status);
                  return (
                    <div
                      key={notification?.id}
                      className="p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => console.log('Navigate to job:', notification?.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          <Icon name={statusInfo?.icon} size={20} color={statusInfo?.color} />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-popover-foreground">{notification?.title}</p>
                          <p className="text-sm text-muted-foreground font-caption mt-1">
                            {notification?.artisanName}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className={`status-indicator ${notification?.status === 'payment_pending' ? 'pending' : ''}`}>
                              {getStatusLabel(notification?.status)}
                            </span>
                            {notification?.amount && (
                              <span className="text-sm font-data text-foreground">
                                KSh {notification?.amount?.toLocaleString()}
                              </span>
                            )}
                          </div>
                          {notification?.timestamp && (
                            <p className="text-xs text-muted-foreground font-caption mt-2">
                              {new Date(notification.timestamp)?.toLocaleString('en-KE', {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="p-3 border-t border-border">
                <button
                  onClick={() => console.log('View all jobs')}
                  className="w-full px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                >
                  View All Jobs
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default JobStatusNotification;