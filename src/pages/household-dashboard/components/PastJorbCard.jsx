import React, { memo, useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PastJobCard = ({ job, onRateJob, onRebookArtisan, onViewReceipt }) => {
  const [showRatingForm, setShowRatingForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const handleSubmitRating = () => {
    if (rating > 0) {
      onRateJob(job?.id, rating, reviewText);
      setShowRatingForm(false);
      setRating(0);
      setReviewText('');
    }
  };

  const handleCancelRating = () => {
    setShowRatingForm(false);
    setRating(0);
    setHoveredRating(0);
    setReviewText('');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-success/10 text-success flex-shrink-0">
              <Icon name="CheckCircle2" size={16} color="var(--color-success)" />
              <span>Completed</span>
            </div>
          </div>

          <p className="text-sm text-foreground mb-3 line-clamp-2">
            {job?.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name="Calendar" size={16} />
              <span className="font-caption">
                Completed: {new Date(job.completedDate)?.toLocaleDateString('en-KE', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground font-medium">
              <Icon name="Banknote" size={16} />
              <span className="font-data">KSh {job?.totalCost?.toLocaleString()}</span>
            </div>
            {job?.paymentStatus === 'completed' && (
              <div className="flex items-center gap-2 text-sm text-success">
                <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                <span className="font-caption">Payment Completed</span>
              </div>
            )}
            {job?.userRating && (
              <div className="flex items-center gap-2 text-sm">
                <Icon name="Star" size={16} color="var(--color-warning)" />
                <span className="font-data font-medium">{job?.userRating?.toFixed(1)}</span>
                <span className="text-muted-foreground font-caption">Your Rating</span>
              </div>
            )}
          </div>

          {!showRatingForm && !job?.userRating && (
            <div className="flex flex-wrap gap-2">
              <Button
                variant="default"
                size="sm"
                iconName="Star"
                iconPosition="left"
                onClick={() => setShowRatingForm(true)}
              >
                Rate Service
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="RotateCcw"
                iconPosition="left"
                onClick={() => onRebookArtisan(job?.artisanId)}
              >
                Rebook Artisan
              </Button>
              {job?.receiptId && (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="FileText"
                  iconPosition="left"
                  onClick={() => onViewReceipt(job?.receiptId)}
                >
                  View Receipt
                </Button>
              )}
            </div>
          )}

          {showRatingForm && (
            <div className="mt-4 p-4 bg-muted/50 rounded-lg border border-border">
              <h4 className="font-heading font-semibold text-base text-foreground mb-3">
                Rate Your Experience
              </h4>
              <div className="flex items-center gap-2 mb-4">
                {[1, 2, 3, 4, 5]?.map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="touch-target p-1 hover:scale-110 transition-transform"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Icon
                      name={star <= (hoveredRating || rating) ? 'Star' : 'Star'}
                      size={32}
                      color={star <= (hoveredRating || rating) ? 'var(--color-warning)' : 'var(--color-muted-foreground)'}
                      className={star <= (hoveredRating || rating) ? 'fill-current' : ''}
                    />
                  </button>
                ))}
                {rating > 0 && (
                  <span className="ml-2 text-sm font-medium text-foreground font-data">
                    {rating}.0
                  </span>
                )}
              </div>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e?.target?.value)}
                placeholder="Share your experience with this artisan (optional)"
                className="w-full px-4 py-3 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                rows={3}
              />
              <div className="flex gap-2 mt-3">
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleSubmitRating}
                  disabled={rating === 0}
                >
                  Submit Rating
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancelRating}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {job?.userRating && job?.userReview && (
            <div className="mt-4 p-4 bg-muted/50 rounded-lg border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="Star" size={18} color="var(--color-warning)" className="fill-current" />
                <span className="font-data font-semibold text-foreground">{job?.userRating?.toFixed(1)}</span>
                <span className="text-sm text-muted-foreground font-caption">Your Review</span>
              </div>
              <p className="text-sm text-foreground">{job?.userReview}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default memo(PastJobCard);