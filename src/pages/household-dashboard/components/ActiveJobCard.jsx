import React, { memo } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveJobCard = ({ job, onContactArtisan, onPayNow, onViewDetails }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'pending':
        return {
          label: 'Pending Response',
          icon: 'Clock',
          color: 'var(--color-warning)',
          bgClass: 'bg-warning/10',
          textClass: 'text-warning'
        };
      case 'artisan_assigned':
        return {
          label: 'Artisan Assigned',
          icon: 'UserCheck',
          color: 'var(--color-success)',
          bgClass: 'bg-success/10',
          textClass: 'text-success'
        };
      case 'in_progress':
        return {
          label: 'In Progress',
          icon: 'Loader',
          color: 'var(--color-primary)',
          bgClass: 'bg-primary/10',
          textClass: 'text-primary'
        };
      case 'completed':
        return {
          label: 'Completed',
          icon: 'CheckCircle',
          color: 'var(--color-success)',
          bgClass: 'bg-success/10',
          textClass: 'text-success'
        };
      default:
        return {
          label: 'Unknown',
          icon: 'AlertCircle',
          color: 'var(--color-muted-foreground)',
          bgClass: 'bg-muted',
          textClass: 'text-muted-foreground'
        };
    }
  };

  const statusConfig = getStatusConfig(job?.status);

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-shrink-0">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-muted">
            <Image
              src={job?.artisanImage}
              alt={job?.artisanImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-semibold text-lg text-foreground mb-1 line-clamp-1">
                {job?.title}
              </h3>
              <p className="text-sm text-muted-foreground font-caption">
                {job?.artisanName} • {job?.category}
              </p>
            </div>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${statusConfig?.bgClass} ${statusConfig?.textClass} flex-shrink-0`}>
              <Icon name={statusConfig?.icon} size={16} color={statusConfig?.color} />
              <span>{statusConfig?.label}</span>
            </div>
          </div>

          <p className="text-sm text-foreground mb-3 line-clamp-2">
            {job?.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name="Calendar" size={16} />
              <span className="font-caption">
                {new Date(job.preferredDate)?.toLocaleDateString('en-KE', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name="MapPin" size={16} />
              <span className="font-caption line-clamp-1">{job?.location}</span>
            </div>
            {job?.estimatedCost && (
              <div className="flex items-center gap-2 text-sm text-foreground font-medium">
                <Icon name="Banknote" size={16} />
                <span className="font-data">KSh {job?.estimatedCost?.toLocaleString()}</span>
              </div>
            )}
            {job?.artisanRating && (
              <div className="flex items-center gap-2 text-sm">
                <Icon name="Star" size={16} color="var(--color-warning)" />
                <span className="font-data font-medium">{job?.artisanRating?.toFixed(1)}</span>
                <span className="text-muted-foreground font-caption">({job?.artisanReviews} reviews)</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {job?.status === 'completed' && !job?.isPaid && (
              <Button
                variant="default"
                size="sm"
                iconName="CreditCard"
                iconPosition="left"
                onClick={() => onPayNow(job?.id)}
              >
                Pay with M-Pesa
              </Button>
            )}
            {(job?.status === 'artisan_assigned' || job?.status === 'in_progress') && (
              <Button
                variant="outline"
                size="sm"
                iconName="MessageCircle"
                iconPosition="left"
                onClick={() => onContactArtisan(job?.id)}
              >
                Contact Artisan
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              iconName="Eye"
              iconPosition="left"
              onClick={() => onViewDetails(job?.id)}
            >
              View Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ActiveJobCard);