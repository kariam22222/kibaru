import React, { memo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ type, onAction }) => {
  const configs = {
    activeJobs: {
      icon: 'Briefcase',
      title: 'No Active Jobs',
      description: 'You don\'t have any active job requests at the moment. Start by finding a skilled fundi for your next project.',
      actionLabel: 'Find Fundis',
      actionIcon: 'Search'
    },
    pastJobs: {
      icon: 'History',
      title: 'No Past Jobs',
      description: 'Your completed jobs will appear here. Once you complete your first job, you can rate and review the artisan.',
      actionLabel: 'Browse Services',
      actionIcon: 'Search'
    }
  };

  const config = configs?.[type] || configs?.activeJobs;

  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-16 px-4 text-center">
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-muted flex items-center justify-center mb-4 md:mb-6">
        <Icon name={config?.icon} size={32} color="var(--color-muted-foreground)" />
      </div>
      <h3 className="font-heading font-semibold text-lg md:text-xl text-foreground mb-2">
        {config?.title}
      </h3>
      <p className="text-sm md:text-base text-muted-foreground font-caption max-w-md mb-6">
        {config?.description}
      </p>
      {onAction && (
        <Button
          variant="default"
          size="lg"
          iconName={config?.actionIcon}
          iconPosition="left"
          onClick={onAction}
        >
          {config?.actionLabel}
        </Button>
      )}
    </div>
  );
};

export default memo(EmptyState);