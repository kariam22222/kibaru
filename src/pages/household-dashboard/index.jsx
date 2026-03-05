import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import NavigationBar from '../../components/ui/NavigationBar';
import SearchSection from './components/SearchSection';
import ActiveJobCard from './components/ActiveJobCard';
import PastJobCard from './components/PastJorbCard';
import EmptyState from './components/EmptyState';
import QuickStatsCard from './components/QuickStartCard';
import CreateJobModal from './components/CreateJobModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { getActiveJobs, getCompletedJobs, cancelJob, completeJob, payForJob } from '../../utils/api';

const HouseholdDashboard = () => {
  const navigate = useNavigate();
  const { user: CURRENT_USER } = useAuth();

  const [activeJobs, setActiveJobs] = useState([]);
  const [pastJobs, setPastJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [active, completed] = await Promise.all([
        getActiveJobs(),
        getCompletedJobs(),
      ]);
      setActiveJobs(active || []);
      setPastJobs(completed || []);
    } catch (err) {
      console.error('Failed to load jobs:', err);
      setError(err.message || 'Failed to load your jobs');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (CURRENT_USER) {
      loadJobs();
    } else {
      setLoading(false);
    }
  }, [CURRENT_USER, loadJobs]);

  const handleSearch = useCallback((searchParams) => {
    navigate('/find-fundis', { state: { searchParams } });
  }, [navigate]);

  // Show login prompt if not authenticated
  if (!CURRENT_USER) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationBar currentUser={null} jobNotifications={[]} />
        <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          <div className="bg-card border border-border rounded-2xl p-8 text-center max-w-md mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Icon name="Lock" size={32} color="var(--color-primary)" />
            </div>
            <h1 className="font-heading font-bold text-2xl text-foreground mb-2">
              Please Log In
            </h1>
            <p className="text-muted-foreground mb-6">
              You need to be logged in to access your household dashboard.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Go to Login
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Redirect admin users to admin dashboard
  if (CURRENT_USER.role === 'admin') {
    navigate('/admin-dashboard');
    return null;
  }

  // Redirect artisans to artisan dashboard - artisans can't post jobs
  if (CURRENT_USER.role === 'artisan') {
    navigate('/artisan-dashboard');
    return null;
  }

  const handleContactArtisan = useCallback((artisanPhone) => {
    if (artisanPhone) {
      window.open(`tel:${artisanPhone}`, '_self');
    } else {
      alert('Artisan contact information not available');
    }
  }, []);

  const handlePayNow = useCallback(async (jobId, amount) => {
    try {
      await payForJob(jobId, amount);
      await loadJobs();
      alert('Payment processed successfully');
    } catch (err) {
      alert(err.message || 'Failed to process payment');
    }
  }, [loadJobs]);

  const handleViewDetails = useCallback((jobId) => {
    console.log('View job details:', jobId);
  }, []);

  const handleCancelJob = useCallback(async (jobId) => {
    if (!window.confirm('Are you sure you want to cancel this job?')) return;
    try {
      await cancelJob(jobId);
      await loadJobs();
      alert('Job cancelled successfully');
    } catch (err) {
      alert(err.message || 'Failed to cancel job');
    }
  }, [loadJobs]);

  const handleRateJob = useCallback(async (jobId, rating, review) => {
    try {
      await completeJob(jobId, { rating, review });
      await loadJobs();
      alert('Job rated successfully');
    } catch (err) {
      alert(err.message || 'Failed to rate job');
    }
  }, [loadJobs]);

  const handleRebookArtisan = useCallback((artisanId) => {
    navigate(`/fundi/${artisanId}`);
  }, [navigate]);

  const handleViewReceipt = useCallback((jobId) => {
    alert(`Receipt for job ${jobId} - Feature coming soon`);
  }, []);

  const handleFindFundis = useCallback(() => {
    navigate('/find-fundis');
  }, [navigate]);

  const quickStats = {
    activeJobs: activeJobs.length,
    completedJobs: pastJobs.filter(j => j.status === 'completed').length,
    totalSpent: pastJobs
      .filter(j => j.status === 'completed' && j.isPaid)
      .reduce((sum, job) => sum + (job.paymentAmount || job.estimatedCost || 0), 0),
    savedArtisans: 0,
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar currentUser={CURRENT_USER} jobNotifications={[]} />
      
      <CreateJobModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={loadJobs}
      />

      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
        <div className="mb-6 md:mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground mb-2">
              Welcome back, {CURRENT_USER?.fullName?.split(' ')[0] || CURRENT_USER?.name?.split(' ')[0] || 'User'}!
            </h1>
            <p className="text-sm md:text-base text-muted-foreground font-caption">
              Manage your jobs and find skilled fundis for your home projects
            </p>
          </div>
          <Button
            variant="default"
            iconName="Plus"
            onClick={() => setShowCreateModal(true)}
          >
            Post New Job
          </Button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-lg flex items-center gap-3">
            <Icon name="AlertCircle" size={18} />
            {error}
            <button onClick={loadJobs} className="ml-auto text-primary hover:underline">
              Retry
            </button>
          </div>
        )}

        <div className="mb-6 md:mb-8">
          <QuickStatsCard stats={quickStats} />
        </div>

        <div className="mb-8 md:mb-12">
          <SearchSection onSearch={handleSearch} />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-10 h-10 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          </div>
        ) : (
          <div className="space-y-8 md:space-y-12">
            {/* Active Jobs Section */}
            <section>
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name="Briefcase" size={20} color="var(--color-primary)" />
                  </div>
                  <div>
                    <h2 className="font-heading font-semibold text-xl md:text-2xl text-foreground">
                      Active Jobs
                    </h2>
                    <p className="text-sm text-muted-foreground font-caption">
                      {activeJobs.length} {activeJobs.length === 1 ? 'job' : 'jobs'} in progress
                    </p>
                  </div>
                </div>
              </div>

              {activeJobs.length > 0 ? (
                <div className="space-y-4">
                  {activeJobs.map((job) => (
                    <ActiveJobCard
                      key={job._id}
                      job={job}
                      onContactArtisan={() => handleContactArtisan(job.artisanId?.phoneNumber)}
                      onPayNow={() => handlePayNow(job._id, job.estimatedCost)}
                      onViewDetails={() => handleViewDetails(job._id)}
                      onCancelJob={() => handleCancelJob(job._id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-card border border-border rounded-lg">
                  <EmptyState 
                    type="activeJobs" 
                    onAction={() => setShowCreateModal(true)} 
                  />
                </div>
              )}
            </section>

            {/* Past Jobs Section */}
            <section>
              <div className="flex items-center justify-between mb-4 md:mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-success/10 flex items-center justify-center">
                    <Icon name="History" size={20} color="var(--color-success)" />
                  </div>
                  <div>
                    <h2 className="font-heading font-semibold text-xl md:text-2xl text-foreground">
                      Past Jobs
                    </h2>
                    <p className="text-sm text-muted-foreground font-caption">
                      {pastJobs.length} completed {pastJobs.length === 1 ? 'job' : 'jobs'}
                    </p>
                  </div>
                </div>
              </div>

              {pastJobs.length > 0 ? (
                <div className="space-y-4">
                  {pastJobs.map((job) => (
                    <PastJobCard
                      key={job._id}
                      job={job}
                      onRateJob={(rating, review) => handleRateJob(job._id, rating, review)}
                      onRebookArtisan={() => handleRebookArtisan(job.artisanId?._id)}
                      onViewReceipt={() => handleViewReceipt(job._id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-card border border-border rounded-lg">
                  <EmptyState type="pastJobs" onAction={handleFindFundis} />
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <footer className="bg-card border-t border-border mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground font-caption text-center md:text-left">
              &copy; {new Date().getFullYear()} Kibaru. Connecting households with skilled fundis in Machakos County.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors font-caption">
                Help & Support
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors font-caption">
                Terms of Service
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors font-caption">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>);

};

export default HouseholdDashboard;