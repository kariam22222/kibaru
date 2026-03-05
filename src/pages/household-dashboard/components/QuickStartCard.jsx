import React, { memo } from 'react';
import Icon from '../../../components/AppIcon';

const QuickStatsCard = ({ stats }) => {
  const statItems = [
    {
      label: 'Active Jobs',
      value: stats?.activeJobs,
      icon: 'Briefcase',
      color: 'var(--color-primary)',
      bgClass: 'bg-primary/10'
    },
    {
      label: 'Completed',
      value: stats?.completedJobs,
      icon: 'CheckCircle2',
      color: 'var(--color-success)',
      bgClass: 'bg-success/10'
    },
    {
      label: 'Total Spent',
      value: `KSh ${stats?.totalSpent?.toLocaleString()}`,
      icon: 'Banknote',
      color: 'var(--color-warning)',
      bgClass: 'bg-warning/10'
    },
    {
      label: 'Saved Fundis',
      value: stats?.savedArtisans,
      icon: 'Heart',
      color: 'var(--color-accent)',
      bgClass: 'bg-accent/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {statItems?.map((item, index) => (
        <div
          key={index}
          className="bg-card border border-border rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow"
        >
          <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${item?.bgClass} flex items-center justify-center mb-3`}>
            <Icon name={item?.icon} size={24} color={item?.color} />
          </div>
          <p className="text-xs md:text-sm text-muted-foreground font-caption mb-1">
            {item?.label}
          </p>
          <p className="text-xl md:text-2xl font-heading font-bold text-foreground font-data">
            {item?.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default memo(QuickStatsCard);