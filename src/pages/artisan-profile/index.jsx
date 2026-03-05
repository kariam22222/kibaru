import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import NavigationBar from '../../components/ui/NavigationBar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Star Rating Component
const StarRating = ({ rating, maxStars = 5, size = 20 }) => {
  return (
    <div className="flex items-center gap-1">
      {[...Array(maxStars)].map((_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={i < Math.floor(rating) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          className={i < Math.floor(rating) ? "text-warning" : "text-muted-foreground"}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      <span className="ml-2 font-medium text-foreground">{rating.toFixed(1)}</span>
    </div>
  );
};

// Review Card Component
const ReviewCard = ({ review }) => (
  <div className="bg-card border border-border rounded-lg p-4">
    <div className="flex items-start gap-3 mb-3">
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
        <Icon name="User" size={20} color="var(--color-primary)" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-foreground">{review.customerName}</p>
        <div className="flex items-center gap-2 mt-1">
          <StarRating rating={review.rating} size={14} />
          <span className="text-sm text-muted-foreground">
            {new Date(review.date).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
    <p className="text-muted-foreground text-sm">{review.comment}</p>
  </div>
);

// Message Modal Component
const MessageModal = ({ isOpen, onClose, artisanName }) => {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSend = () => {
    setSent(true);
    setTimeout(() => {
      onClose();
      setSent(false);
      setMessage('');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-2xl w-full max-w-md shadow-xl">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="font-heading font-bold text-xl text-foreground">
            Message {artisanName}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
            <Icon name="X" size={20} />
          </button>
        </div>
        {sent ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
              <Icon name="CheckCircle" size={32} color="var(--color-success)" />
            </div>
            <p className="text-foreground font-medium">Message Sent!</p>
            <p className="text-muted-foreground text-sm mt-1">
              The artisan will respond to you shortly.
            </p>
          </div>
        ) : (
          <div className="p-6">
            <textarea
              rows={5}
              placeholder="Describe your job requirements..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <div className="flex gap-3 mt-4">
              <Button variant="outline" fullWidth onClick={onClose}>
                Cancel
              </Button>
              <Button variant="default" fullWidth onClick={handleSend} disabled={!message.trim()}>
                Send Message
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Portfolio Gallery
const PortfolioGallery = ({ images }) => {
  if (!images || images.length === 0) {
    return (
      <div className="text-center py-8 bg-muted/50 rounded-lg">
        <Icon name="Image" size={40} color="var(--color-muted-foreground)" className="mx-auto mb-2" />
        <p className="text-muted-foreground text-sm">No portfolio images yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {images.map((img, idx) => (
        <div key={idx} className="aspect-square rounded-lg overflow-hidden bg-muted">
          <img src={img} alt={`Work ${idx + 1}`} className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
};

const ArtisanProfile = () => {
  const navigate = useNavigate();
  const { user: CURRENT_USER } = useAuth();
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [artisan, setArtisan] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock reviews data
  const reviews = [
    { customerName: "Jane Mwangi", rating: 5, comment: "Excellent work! Fixed my plumbing issue quickly and professionally.", date: "2024-03-01" },
    { customerName: "Peter Kamau", rating: 4, comment: "Good service, arrived on time. Would recommend.", date: "2024-02-20" },
    { customerName: "Grace Wanjiku", rating: 5, comment: "Very skilled artisan. Fair pricing too!", date: "2024-02-15" },
  ];

  // Calculate memberSince from user creation date
  const memberSince = artisan?.createdAt 
    ? new Date(artisan.createdAt).getFullYear() 
    : new Date().getFullYear();

  // Dynamic stats from user data
  const stats = {
    jobsCompleted: artisan?.jobsCompleted || 0,
    responseTime: artisan?.responseTime ? `${artisan.responseTime} min` : '15 min',
    completionRate: artisan?.completionRate || 98,
    memberSince: memberSince,
  };

  useEffect(() => {
    if (CURRENT_USER) {
      setArtisan(CURRENT_USER);
      setLoading(false);
    }
  }, [CURRENT_USER]);

  if (!CURRENT_USER) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationBar currentUser={null} jobNotifications={[]} />
        <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          <div className="bg-card border border-border rounded-2xl p-8 text-center max-w-md mx-auto">
            <Icon name="Lock" size={48} color="var(--color-primary)" className="mx-auto mb-4" />
            <h1 className="font-heading font-bold text-2xl text-foreground mb-2">Please Log In</h1>
            <button onClick={() => navigate('/login')} className="btn-primary mt-4">
              Go to Login
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (loading || !artisan) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
      </div>
    );
  }

  const isOwnProfile = CURRENT_USER?._id === artisan._id;
  const categoryLabel = artisan.serviceCategory?.charAt(0).toUpperCase() + artisan.serviceCategory?.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar currentUser={CURRENT_USER} jobNotifications={[]} />

      <MessageModal
        isOpen={showMessageModal}
        onClose={() => setShowMessageModal(false)}
        artisanName={artisan.fullName?.split(' ')[0] || 'Artisan'}
      />

      <main className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-6"
        >
          <Icon name="ArrowLeft" size={16} />
          Back
        </button>

        {/* Profile Header */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
              {artisan?.profilePhoto ? (
                <img
                  src={artisan.profilePhoto}
                  alt={artisan.fullName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Icon name="User" size={48} color="var(--color-primary)" />
              )}
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h1 className="font-heading font-bold text-2xl md:text-3xl text-foreground">
                    {artisan.fullName}
                  </h1>
                  <p className="text-primary font-medium mt-1">{categoryLabel || 'Service Provider'}</p>
                  <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Icon name="MapPin" size={14} />
                      {artisan.location || 'Machakos County'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Clock" size={14} />
                      {artisan.yearsOfExperience || '5'}+ years experience
                    </span>
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="flex items-center gap-2 bg-warning/10 px-4 py-2 rounded-lg">
                  <Icon name="Star" size={20} color="var(--color-warning)" />
                  <span className="font-bold text-foreground">{artisan.rating || '4.8'}</span>
                  <span className="text-muted-foreground">({artisan.reviews || reviews.length} reviews)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                {!isOwnProfile && (
                  <>
                    <Button
                      variant="default"
                      iconName="MessageCircle"
                      onClick={() => setShowMessageModal(true)}
                    >
                      Message
                    </Button>
                    <Button
                      variant="outline"
                      iconName="Phone"
                      onClick={() => window.open(`tel:${artisan.phoneNumber}`, '_self')}
                    >
                      Call
                    </Button>
                  </>
                )}
                {isOwnProfile && (
                  <Button
                    variant="outline"
                    iconName="Edit"
                    onClick={() => navigate('/artisan-dashboard')}
                  >
                    Manage Jobs
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* About Section */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                <Icon name="User" size={20} color="var(--color-primary)" />
                About
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {artisan.bio || `Professional ${categoryLabel || 'service provider'} with ${artisan.yearsOfExperience || '5'}+ years of experience serving households in ${artisan.location || 'Machakos County'}. Committed to delivering quality work and excellent customer service.`}
              </p>
            </div>

            {/* Rate Card */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                <Icon name="DollarSign" size={20} color="var(--color-primary)" />
                Rate Card
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">Hourly Rate</p>
                  <p className="text-2xl font-bold text-foreground">
                    KSh {artisan.hourlyRate || '500'}
                    <span className="text-sm font-normal text-muted-foreground">/hr</span>
                  </p>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">Daily Rate</p>
                  <p className="text-2xl font-bold text-foreground">
                    KSh {artisan.dailyRate || '3,000'}
                    <span className="text-sm font-normal text-muted-foreground">/day</span>
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                * Prices may vary based on job complexity. Contact for a quote.
              </p>
            </div>

            {/* Portfolio */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
                <Icon name="Image" size={20} color="var(--color-primary)" />
                Portfolio / Past Work
              </h2>
              <PortfolioGallery images={artisan.pastWorkImages} />
            </div>

            {/* Reviews */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg text-foreground flex items-center gap-2">
                  <Icon name="Star" size={20} color="var(--color-primary)" />
                  Customer Reviews
                </h2>
                <StarRating rating={artisan.rating || 4.8} />
              </div>
              <div className="space-y-4">
                {reviews.map((review, idx) => (
                  <ReviewCard key={idx} review={review} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Contact */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-lg text-foreground mb-4">Quick Stats</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Icon name="Briefcase" size={16} />
                    Jobs Completed
                  </span>
                  <span className="font-semibold text-foreground">{stats.jobsCompleted}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Icon name="Zap" size={16} />
                    Response Time
                  </span>
                  <span className="font-semibold text-foreground">{stats.responseTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Icon name="CheckCircle" size={16} />
                    Completion Rate
                  </span>
                  <span className="font-semibold text-foreground">{stats.completionRate}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Icon name="Calendar" size={16} />
                    Member Since
                  </span>
                  <span className="font-semibold text-foreground">{stats.memberSince}</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-semibold text-lg text-foreground mb-4">Contact Information</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name="Phone" size={18} color="var(--color-primary)" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium text-foreground">{artisan.phoneNumber || '+254 700 000 000'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name="Mail" size={18} color="var(--color-primary)" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground">{artisan.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name="MapPin" size={18} color="var(--color-primary)" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Service Area</p>
                    <p className="font-medium text-foreground">{artisan.location || 'Machakos County'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Availability Badge */}
            <div className={`${artisan.availableForWork ? 'bg-success/10 border-success/20' : 'bg-muted border-border'} border rounded-2xl p-6`}>
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${artisan.availableForWork ? 'bg-success animate-pulse' : 'bg-muted-foreground'}`} />
                <p className={`font-medium ${artisan.availableForWork ? 'text-success' : 'text-muted-foreground'}`}>
                  {artisan.availableForWork ? 'Available for Work' : 'Currently Unavailable'}
                </p>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Typically responds within {stats.responseTime}
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-card border-t border-border mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <p className="text-sm text-muted-foreground font-caption text-center">
            &copy; {new Date().getFullYear()} Kibaru. Connecting artisans with households.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default ArtisanProfile;
