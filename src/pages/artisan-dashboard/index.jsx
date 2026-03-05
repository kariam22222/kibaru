import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import NavigationBar from '../../components/ui/NavigationBar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ChatModal from '../../components/ui/ChatModal';
import { getMyAssignments, getAvailableJobs, acceptJob, startJob, completeJob } from '../../utils/api';
import { getConversations } from '../../utils/api';

const ArtisanDashboard = () => {
  const navigate = useNavigate();
  const { user: CURRENT_USER } = useAuth();
  
  const [activeJobs, setActiveJobs] = useState([]);
  const [availableJobs, setAvailableJobs] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('assignments'); // 'assignments', 'available', 'messages'
  const [showChatModal, setShowChatModal] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch jobs and conversations separately to handle errors independently
      let assignments = [];
      let available = [];
      let convos = [];

      try {
        assignments = await getMyAssignments();
      } catch (err) {
        console.error('Failed to load assignments:', err);
        setError('Failed to load your jobs');
      }

      try {
        available = await getAvailableJobs();
      } catch (err) {
        console.error('Failed to load available jobs:', err);
      }

      try {
        const convoData = await getConversations();
        convos = convoData.conversations || [];
      } catch (err) {
        console.error('Failed to load conversations:', err);
        // Don't set error for conversations, just log it
      }

      setActiveJobs(assignments || []);
      setAvailableJobs(available || []);
      setConversations(convos || []);
    } catch (err) {
      console.error('Failed to load data:', err);
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (CURRENT_USER) {
      loadData();
    } else {
      setLoading(false);
    }
  }, [CURRENT_USER, loadData]);

  const handleAcceptJob = useCallback(async (jobId) => {
    try {
      await acceptJob(jobId);
      await loadData();
      alert('Job accepted successfully');
    } catch (err) {
      alert(err.message || 'Failed to accept job');
    }
  }, [loadData]);

  const handleStartJob = useCallback(async (jobId) => {
    try {
      await startJob(jobId);
      await loadData();
      alert('Job started successfully');
    } catch (err) {
      alert(err.message || 'Failed to start job');
    }
  }, [loadData]);

  const handleCompleteJob = useCallback(async (jobId) => {
    try {
      await completeJob(jobId, {});
      await loadData();
      alert('Job marked as complete');
    } catch (err) {
      alert(err.message || 'Failed to complete job');
    }
  }, [loadData]);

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
              You need to be logged in to access your artisan dashboard.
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

  // Redirect non-artisans to their appropriate dashboard
  if (CURRENT_USER.role === 'admin') {
    navigate('/admin-dashboard');
    return null;
  }
  if (CURRENT_USER.role === 'household') {
    navigate('/household-dashboard');
    return null;
  }

  const stats = {
    activeJobs: activeJobs.length,
    completedJobs: 0, // TODO: fetch from backend
    totalEarnings: 0, // TODO: calculate from backend
    rating: CURRENT_USER?.rating || 0,
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar currentUser={CURRENT_USER} jobNotifications={[]} />

      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
        {/* Header */}
        <div className="mb-6 md:mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground mb-2">
              Welcome back, {CURRENT_USER?.fullName?.split(' ')[0] || 'Artisan'}!
            </h1>
            <p className="text-sm md:text-base text-muted-foreground font-caption">
              Manage your services and connect with households
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              iconName="Edit"
              onClick={() => navigate('/artisan-profile')}
            >
              Edit Profile
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-lg flex items-center gap-3">
            <Icon name="AlertCircle" size={18} />
            {error}
            <button onClick={loadData} className="ml-auto text-primary hover:underline">
              Retry
            </button>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 md:mb-8">
          <div className="bg-card border border-border rounded-lg p-4 md:p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon name="Briefcase" size={20} color="var(--color-primary)" />
              </div>
              <p className="text-sm text-muted-foreground">Active Jobs</p>
            </div>
            <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.activeJobs}</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 md:p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Icon name="CheckCircle" size={20} color="var(--color-success)" />
              </div>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
            <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.completedJobs}</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 md:p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <Icon name="DollarSign" size={20} color="var(--color-warning)" />
              </div>
              <p className="text-sm text-muted-foreground">Earnings</p>
            </div>
            <p className="text-2xl md:text-3xl font-bold text-foreground">KSh {stats.totalEarnings}</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 md:p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Icon name="Star" size={20} color="var(--color-secondary)" />
              </div>
              <p className="text-sm text-muted-foreground">Rating</p>
            </div>
            <p className="text-2xl md:text-3xl font-bold text-foreground">{stats.rating.toFixed(1)}</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6 border-b border-border overflow-x-auto">
          <button
            onClick={() => setActiveTab('assignments')}
            className={`pb-3 px-1 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'assignments'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            My Assignments ({activeJobs.length})
          </button>
          <button
            onClick={() => setActiveTab('available')}
            className={`pb-3 px-1 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'available'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Available Jobs ({availableJobs.length})
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`pb-3 px-1 font-medium transition-colors whitespace-nowrap ${
              activeTab === 'messages'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Messages ({conversations.length})
            {conversations.some(c => c.unreadCount > 0) && (
              <span className="ml-2 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                {conversations.filter(c => c.unreadCount > 0).length}
              </span>
            )}
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-10 h-10 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {activeTab === 'assignments' ? (
              activeJobs.length > 0 ? (
                activeJobs.map((job) => (
                  <div key={job._id} className="bg-card border border-border rounded-lg p-4 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg text-foreground">{job.title}</h3>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            job.status === 'in_progress' 
                              ? 'bg-primary/10 text-primary' 
                              : 'bg-warning/10 text-warning'
                          }`}>
                            {job.status === 'artisan_assigned' ? 'Assigned' : 'In Progress'}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm mb-3">{job.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Icon name="MapPin" size={14} />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Icon name="Calendar" size={14} />
                            {job.preferredDate ? new Date(job.preferredDate).toLocaleDateString() : 'Anytime'}
                          </span>
                          <span className="flex items-center gap-1">
                            <Icon name="DollarSign" size={14} />
                            KSh {job.estimatedCost || 'Negotiable'}
                          </span>
                        </div>
                        {job.householdId && (
                          <div className="mt-3 pt-3 border-t border-border">
                            <p className="text-sm text-muted-foreground">
                              Client: <span className="text-foreground font-medium">{job.householdId.fullName}</span>
                            </p>
                            {job.householdId.phoneNumber && (
                              <a 
                                href={`tel:${job.householdId.phoneNumber}`}
                                className="text-sm text-primary hover:underline flex items-center gap-1 mt-1"
                              >
                                <Icon name="Phone" size={14} />
                                {job.householdId.phoneNumber}
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col gap-2">
                        {job.status === 'artisan_assigned' && (
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleStartJob(job._id)}
                          >
                            Start Job
                          </Button>
                        )}
                        {job.status === 'in_progress' && (
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleCompleteJob(job._id)}
                          >
                            Mark Complete
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-card border border-border rounded-lg">
                  <Icon name="Briefcase" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                  <h3 className="font-semibold text-lg text-foreground mb-2">No Active Jobs</h3>
                  <p className="text-muted-foreground mb-4">Check available jobs to get started</p>
                  <Button variant="outline" onClick={() => setActiveTab('available')}>
                    View Available Jobs
                  </Button>
                </div>
              )
            ) : activeTab === 'available' ? (
              availableJobs.length > 0 ? (
                availableJobs.map((job) => (
                  <div key={job._id} className="bg-card border border-border rounded-lg p-4 md:p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-foreground mb-2">{job.title}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{job.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Icon name="MapPin" size={14} />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Icon name="Calendar" size={14} />
                            {job.preferredDate ? new Date(job.preferredDate).toLocaleDateString() : 'Anytime'}
                          </span>
                          <span className="flex items-center gap-1">
                            <Icon name="DollarSign" size={14} />
                            KSh {job.estimatedCost || 'Negotiable'}
                          </span>
                        </div>
                        {job.householdId && (
                          <p className="mt-3 text-sm text-muted-foreground">
                            Posted by: <span className="text-foreground">{job.householdId.fullName}</span>
                          </p>
                        )}
                      </div>
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleAcceptJob(job._id)}
                      >
                        Accept Job
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-card border border-border rounded-lg">
                  <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                  <h3 className="font-semibold text-lg text-foreground mb-2">No Available Jobs</h3>
                  <p className="text-muted-foreground">Check back later for new job postings</p>
                </div>
              )
            ) : activeTab === 'messages' ? (
              // Messages Tab
              <div className="space-y-3">
                {showChatModal && selectedConversation && (
                  <ChatModal
                    isOpen={showChatModal}
                    onClose={() => {
                      setShowChatModal(false);
                      setSelectedConversation(null);
                      loadData();
                    }}
                    currentUser={CURRENT_USER}
                    otherUser={selectedConversation.user}
                  />
                )}
                
                {conversations.length > 0 ? (
                  conversations.map((conv) => (
                    <div
                      key={conv.user._id}
                      onClick={() => {
                        setSelectedConversation(conv);
                        setShowChatModal(true);
                      }}
                      className="bg-card border border-border rounded-lg p-4 cursor-pointer hover:border-primary transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Icon name="User" size={24} color="var(--color-primary)" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-foreground truncate">
                              {conv.user.fullName}
                            </h3>
                            <span className="text-xs text-muted-foreground">
                              {new Date(conv.lastMessage.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {conv.lastMessage.sender._id === CURRENT_USER.id ? 'You: ' : ''}
                            {conv.lastMessage.content}
                          </p>
                        </div>
                        {conv.unreadCount > 0 && (
                          <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full shrink-0">
                            {conv.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 bg-card border border-border rounded-lg">
                    <Icon name="MessageCircle" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                    <h3 className="font-semibold text-lg text-foreground mb-2">No Messages Yet</h3>
                    <p className="text-muted-foreground">Messages from households will appear here</p>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        )}
      </main>

      <footer className="bg-card border-t border-border mt-12 md:mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground font-caption text-center md:text-left">
              &copy; {new Date().getFullYear()} Kibaru. Connecting artisans with households in Machakos County.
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
    </div>
  );
};

export default ArtisanDashboard;
