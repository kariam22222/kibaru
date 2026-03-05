import React, { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import NavigationBar from '../../components/ui/NavigationBar';
import FooterSection from '../landing-page/components/FooterSection';
import FundiCard from './components/FundiCard';
import Icon from '../../components/AppIcon';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { getFundis } from '../../utils/api';

const CATEGORIES = [
  { value: 'all', label: 'All Categories' },
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'electrical', label: 'Electrical Work' },
  { value: 'carpentry', label: 'Carpentry' },
  { value: 'painting', label: 'Painting & Decoration' },
  { value: 'masonry', label: 'Masonry & Construction' },
  { value: 'cleaning', label: 'Cleaning Services' },
  { value: 'gardening', label: 'Gardening & Landscaping' },
  { value: 'roofing', label: 'Roofing' },
  { value: 'tiling', label: 'Tiling & Flooring' },
];

const FindFundisPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user: CURRENT_USER } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Live data from DB
  const [fundis, setFundis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Parse state if navigated from dashboard search
  useEffect(() => {
    if (location.state?.searchParams) {
      if (location.state.searchParams.service) {
        setSelectedCategory(location.state.searchParams.service);
      }
      if (location.state.searchParams.location) {
        setSelectedLocation(location.state.searchParams.location);
      }
    }
  }, [location.state]);

  // Fetch fundis from backend
  useEffect(() => {
    const loadFundis = async () => {
      try {
        setLoading(true);
        const data = await getFundis();
        // Normalize API fields to what FundiCard expects
        const normalized = data.map((f) => ({
          id: f._id,
          name: f.fullName,
          category: f.serviceCategory || 'General',
          rating: f.rating || 0,
          reviews: f.reviews || 0,
          location: f.location || 'Kenya',
          price: '',
          image: f.profilePhoto || '',
          skills: [],
          verified: f.isApproved,
          bio: f.bio || '',
          yearsOfExperience: f.yearsOfExperience || 0,
        }));
        setFundis(normalized);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadFundis();
  }, []);

  // Derive unique locations from live data for the filter dropdown
  const LOCATIONS = useMemo(() => {
    const locs = [...new Set(fundis.map((f) => f.location).filter(Boolean))];
    return [
      { value: 'all', label: 'All Locations' },
      ...locs.map((l) => ({ value: l, label: l })),
    ];
  }, [fundis]);

  const filteredFundis = useMemo(() => {
    return fundis.filter((fundi) => {
      const matchQuery =
        fundi.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fundi.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fundi.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchCategory =
        selectedCategory === 'all' ||
        fundi.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchLocation =
        selectedLocation === 'all' || fundi.location === selectedLocation;
      const matchVerified = verifiedOnly ? fundi.verified : true;

      return matchQuery && matchCategory && matchLocation && matchVerified;
    });
  }, [fundis, searchQuery, selectedCategory, selectedLocation, verifiedOnly]);

  // Handle book now click - show auth prompt if not logged in
  const handleBook = (fundiId) => {
    if (!CURRENT_USER) {
      setShowAuthModal(true);
    } else {
      navigate(`/fundi/${fundiId}`);
    }
  };

  // Auth Prompt Modal Component
  const AuthPromptModal = () => {
    if (!showAuthModal) return null;
    
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <div className="bg-card border border-border rounded-2xl w-full max-w-md shadow-xl">
          <div className="p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Icon name="Lock" size={32} color="var(--color-primary)" />
            </div>
            <h2 className="font-heading font-bold text-xl text-foreground mb-2">
              Sign In Required
            </h2>
            <p className="text-muted-foreground mb-6">
              Please sign in or create an account to book services with our verified fundis.
            </p>
            <div className="flex flex-col gap-3">
              <Button
                variant="default"
                fullWidth
                onClick={() => navigate('/login')}
              >
                Log In
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={() => navigate('/registration')}
              >
                Sign Up
              </Button>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-muted-foreground hover:text-foreground text-sm mt-2"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NavigationBar currentUser={CURRENT_USER || null} jobNotifications={[]} />

      <AuthPromptModal />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-8 md:mb-10 text-center md:text-left">
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-3">
            Find the Right Fundi
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Browse verified artisans in your area. Filter by service, location, and rating to find
            the perfect professional for your home project.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-72 bg-card border border-border rounded-xl p-5 md:p-6 shrink-0 lg:sticky lg:top-24">
            <h2 className="font-heading font-semibold text-lg text-foreground mb-4 flex items-center gap-2">
              <Icon name="Filter" size={18} />
              Filters
            </h2>

            <div className="space-y-6">
              <div>
                <Input
                  label="Search"
                  type="text"
                  placeholder="Fundi name or skill..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div>
                <Select
                  label="Category"
                  options={CATEGORIES}
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                />
              </div>

              <div>
                <Select
                  label="Location"
                  options={LOCATIONS}
                  value={selectedLocation}
                  onChange={setSelectedLocation}
                />
              </div>

              <div className="pt-2 border-t border-border">
                <label className="flex items-center gap-3 cursor-pointer group p-2 rounded-md hover:bg-muted/50 transition-colors">
                  <div className="relative flex items-center justify-center w-5 h-5">
                    <input
                      type="checkbox"
                      className="peer appearance-none w-5 h-5 border-2 border-muted-foreground rounded bg-background checked:bg-primary checked:border-primary transition-all duration-200 cursor-pointer"
                      checked={verifiedOnly}
                      onChange={(e) => setVerifiedOnly(e.target.checked)}
                    />
                    <Icon
                      name="Check"
                      size={14}
                      color="white"
                      className="absolute opacity-0 peer-checked:opacity-100 transition-opacity duration-200 pointer-events-none"
                    />
                  </div>
                  <span className="text-sm font-medium text-foreground select-none">
                    Verified Fundis Only
                  </span>
                </label>
              </div>
            </div>
          </aside>

          {/* Grid Layout */}
          <div className="flex-1 w-full">
            <div className="flex justify-between items-center mb-6">
              <p className="text-muted-foreground">
                {loading ? (
                  'Loading fundis...'
                ) : (
                  <>
                    Showing{' '}
                    <span className="font-data font-bold text-foreground">{filteredFundis.length}</span>{' '}
                    fundis
                  </>
                )}
              </p>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-24 gap-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-muted-foreground">Loading verified fundis...</p>
              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <div className="bg-destructive/10 border border-destructive rounded-xl py-12 px-6 text-center">
                <Icon name="WifiOff" size={32} color="var(--color-destructive)" className="mx-auto mb-3" />
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  Could Not Load Fundis
                </h3>
                <p className="text-muted-foreground text-sm">{error}</p>
                <p className="text-muted-foreground text-xs mt-2">Make sure the backend server is running.</p>
              </div>
            )}

            {/* Fundis Grid */}
            {!loading && !error && filteredFundis.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredFundis.map((fundi) => (
                  <FundiCard
                    key={fundi.id}
                    fundi={fundi}
                    onBook={handleBook}
                    onViewProfile={(id) => navigate(`/fundi/${id}`)}
                  />
                ))}
              </div>
            )}

            {/* No Results State */}
            {!loading && !error && filteredFundis.length === 0 && (
              <div className="bg-card border border-border border-dashed rounded-xl py-20 px-6 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="SearchX" size={32} color="var(--color-muted-foreground)" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  {fundis.length === 0 ? 'No Fundis Yet' : 'No Fundis Found'}
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {fundis.length === 0
                    ? 'No approved fundis in the system yet. Be the first to register as an artisan!'
                    : "We couldn't find any fundis matching your current filters. Try changing the category or location."}
                </p>
                {fundis.length > 0 && (
                  <div className="mt-6">
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                        setSelectedLocation('all');
                        setVerifiedOnly(false);
                      }}
                      className="text-primary font-medium hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
};

export default FindFundisPage;
