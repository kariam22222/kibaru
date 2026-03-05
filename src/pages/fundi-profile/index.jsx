import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import FooterSection from '../landing-page/components/FooterSection';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Image from '../../components/AppImage';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import AuthPromptModal from '../../components/ui/AuthPromptModal';
import ChatModal from '../../components/ui/ChatModal';
import { useAuth } from '../../contexts/AuthContext';
import { getFundiById, createJob } from '../../utils/api';

const FundiProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isBookingLoading, setIsBookingLoading] = useState(false);
  const [fundi, setFundi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Booking form state
  const [bookingData, setBookingData] = useState({
    title: '',
    description: '',
    preferredDate: '',
    estimatedCost: '',
    location: '',
  });
  const [bookingErrors, setBookingErrors] = useState({});

  useEffect(() => {
    const loadFundi = async () => {
      try {
        setLoading(true);
        const data = await getFundiById(id);
        setFundi(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (id) loadFundi();
  }, [id]);

  const handleBookClick = () => {
    if (!currentUser) {
      setShowAuthModal(true);
    } else {
      setShowBookingModal(true);
    }
  };

  const handleContactClick = () => {
    if (!currentUser) {
      setShowAuthModal(true);
    } else {
      setShowChatModal(true);
    }
  };

  const validateBookingForm = () => {
    const errors = {};
    if (!bookingData.title.trim()) {
      errors.title = 'Job title is required';
    }
    if (!bookingData.description.trim()) {
      errors.description = 'Please describe the work needed';
    }
    if (!bookingData.preferredDate) {
      errors.preferredDate = 'Please select a preferred date';
    }
    if (!bookingData.location.trim()) {
      errors.location = 'Location is required';
    }
    setBookingErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!validateBookingForm()) return;

    setIsBookingLoading(true);
    try {
      const jobData = {
        title: bookingData.title,
        description: bookingData.description,
        category: fundi.serviceCategory || fundi.category || 'General',
        preferredDate: bookingData.preferredDate,
        estimatedCost: bookingData.estimatedCost ? parseFloat(bookingData.estimatedCost) : 0,
        location: bookingData.location,
        artisanId: id, // Pre-assign the selected artisan
      };

      await createJob(jobData);
      setBookingSuccess(true);
      setTimeout(() => {
        setShowBookingModal(false);
        setBookingSuccess(false);
        navigate('/household-dashboard');
      }, 2000);
    } catch (err) {
      setBookingErrors({ submit: err.message || 'Failed to create booking. Please try again.' });
    } finally {
      setIsBookingLoading(false);
    }
  };

  const closeBookingModal = () => {
    setShowBookingModal(false);
    setBookingErrors({});
    setBookingData({
      title: '',
      description: '',
      preferredDate: '',
      estimatedCost: '',
      location: '',
    });
  };

  const closeModal = () => setShowAuthModal(false);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <NavigationBar currentUser={currentUser} jobNotifications={[]} />
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
        <FooterSection />
      </div>
    );
  }

  // Error / Not found state
  if (error || !fundi) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <NavigationBar currentUser={currentUser} jobNotifications={[]} />
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
            <Icon name="UserX" size={32} color="var(--color-muted-foreground)" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Fundi Not Found</h1>
          <p className="text-muted-foreground max-w-sm">
            {error || 'This fundi profile does not exist or has not been approved yet.'}
          </p>
          <Button variant="outline" onClick={() => navigate('/find-fundis')}>
            Back to Directory
          </Button>
        </div>
        <FooterSection />
      </div>
    );
  }

  // Normalise field names from backend (fullName, serviceCategory, etc.)
  const displayName = fundi.fullName || fundi.name || 'Unknown';
  const displayCategory = fundi.serviceCategory || fundi.category || 'Artisan';
  const displayBio = fundi.bio || 'No bio provided.';
  const displayRating = fundi.rating || 0;
  const displayReviews = fundi.reviews || 0;
  const displayLocation = fundi.location || 'Kenya';
  const displayPhoto = fundi.profilePhoto || fundi.image || '';
  const displayPastWork = fundi.pastWorkImages || fundi.pastWork || [];
  const displayYears = fundi.yearsOfExperience;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavigationBar currentUser={currentUser} jobNotifications={[]} />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Auth Modal */}
        {showAuthModal && (
          <AuthPromptModal
            onClose={closeModal}
            message="Please log in or register to book this fundi and manage your home projects."
          />
        )}

        {/* Booking Modal */}
        {showBookingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-card border border-border rounded-2xl w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto">
              {bookingSuccess ? (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                    <Icon name="CheckCircle" size={32} color="var(--color-success)" />
                  </div>
                  <h2 className="font-heading font-bold text-xl text-foreground mb-2">
                    Booking Request Sent!
                  </h2>
                  <p className="text-muted-foreground">
                    Your request has been sent to {displayName}. They will review and accept your job soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-heading font-bold text-xl text-foreground">
                      Book {displayName}
                    </h2>
                    <button
                      type="button"
                      onClick={closeBookingModal}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <Icon name="X" size={24} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <Input
                      label="Job Title"
                      placeholder="e.g., Fix leaking kitchen sink"
                      value={bookingData.title}
                      onChange={(e) => setBookingData({ ...bookingData, title: e.target.value })}
                      error={bookingErrors.title}
                      required
                    />

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Description</label>
                      <textarea
                        className="w-full min-h-[100px] px-4 py-2 rounded-lg border border-input bg-background text-foreground resize-y focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Describe the work you need done..."
                        value={bookingData.description}
                        onChange={(e) => setBookingData({ ...bookingData, description: e.target.value })}
                        required
                      />
                      {bookingErrors.description && (
                        <p className="text-sm text-destructive">{bookingErrors.description}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Preferred Date"
                        type="date"
                        value={bookingData.preferredDate}
                        onChange={(e) => setBookingData({ ...bookingData, preferredDate: e.target.value })}
                        error={bookingErrors.preferredDate}
                        required
                      />

                      <Input
                        label="Budget (KES)"
                        type="number"
                        placeholder="e.g., 5000"
                        value={bookingData.estimatedCost}
                        onChange={(e) => setBookingData({ ...bookingData, estimatedCost: e.target.value })}
                      />
                    </div>

                    <Input
                      label="Your Location"
                      placeholder="e.g., Machakos Town, near Total petrol station"
                      value={bookingData.location}
                      onChange={(e) => setBookingData({ ...bookingData, location: e.target.value })}
                      error={bookingErrors.location}
                      required
                    />

                    {bookingErrors.submit && (
                      <div className="bg-destructive/10 text-destructive p-3 rounded-lg text-sm">
                        {bookingErrors.submit}
                      </div>
                    )}

                    <div className="pt-4 flex gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        fullWidth
                        onClick={closeBookingModal}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        variant="default"
                        fullWidth
                        loading={isBookingLoading}
                      >
                        Send Request
                      </Button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Chat Modal */}
        {showChatModal && fundi && (
          <ChatModal
            isOpen={showChatModal}
            onClose={() => setShowChatModal(false)}
            currentUser={currentUser}
            otherUser={{
              _id: fundi._id || fundi.id,
              fullName: displayName,
              role: 'artisan'
            }}
          />
        )}

        {/* Profile Header */}
        <div className="bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-start mb-8 relative overflow-hidden">
          <div className="w-32 h-32 md:w-48 md:h-48 shrink-0 rounded-2xl overflow-hidden border-4 border-background shadow-lg">
            <Image src={displayPhoto} alt={displayName} className="w-full h-full object-cover" />
          </div>

          <div className="flex-1 w-full">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground">
                    {displayName}
                  </h1>
                  {fundi.isApproved && (
                    <div className="bg-success text-success-foreground p-1 rounded-full" title="Verified Fundi">
                      <Icon name="ShieldCheck" size={20} />
                    </div>
                  )}
                </div>
                <p className="text-primary font-medium text-lg capitalize">{displayCategory}</p>
                {displayYears !== undefined && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {displayYears} year{displayYears !== 1 ? 's' : ''} of experience
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Button variant="default" size="lg" onClick={handleBookClick} className="w-full md:w-auto">
                  Book Now
                </Button>
                <Button variant="outline" size="lg" onClick={handleContactClick} className="w-full md:w-auto">
                  Contact Fundi
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-muted-foreground mt-4">
              {displayRating > 0 && (
                <div className="flex items-center gap-2">
                  <Icon name="Star" size={20} className="text-warning fill-warning" />
                  <span className="font-bold text-foreground text-lg">{displayRating}</span>
                  <span>({displayReviews} reviews)</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Icon name="MapPin" size={20} />
                <span>{displayLocation}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            {/* About */}
            <section>
              <h2 className="font-heading font-bold text-2xl text-foreground mb-4">About Me</h2>
              <p className="text-muted-foreground leading-relaxed text-lg">{displayBio}</p>
            </section>

            {/* Past Work Gallery */}
            {displayPastWork && displayPastWork.length > 0 && (
              <section>
                <h2 className="font-heading font-bold text-2xl text-foreground mb-4">
                  Past Work Gallery
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {displayPastWork.map((img, idx) => (
                    <div key={idx} className="aspect-square rounded-xl overflow-hidden border border-border">
                      <Image
                        src={img}
                        alt={`Past work ${idx + 1}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-heading font-bold text-lg text-foreground mb-4">Are you a Fundi?</h3>
              <p className="text-muted-foreground mb-6 text-sm">
                Join Kibaru to get your own profile, manage your jobs, and connect with more households in your area.
              </p>
              <Button variant="outline" fullWidth onClick={() => navigate('/registration')}>
                Register as Fundi
              </Button>
            </div>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
};

export default FundiProfilePage;
