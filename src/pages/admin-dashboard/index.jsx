import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import { useAuth } from '../../contexts/AuthContext';
import { getAdminStats, getPendingFundis, approveFundi } from '../../utils/api';

const AdminDashboard = () => {
  const { user, token } = useAuth();
  const [stats, setStats] = useState(null);
  const [pendingFundis, setPendingFundis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvingId, setApprovingId] = useState(null);
  const [error, setError] = useState('');
  const [viewingDetailId, setViewingDetailId] = useState(null);

  const toggleDetail = (id) => {
    setViewingDetailId(viewingDetailId === id ? null : id);
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, pendingRes] = await Promise.all([
        getAdminStats(),
        getPendingFundis(),
      ]);
      setStats(statsRes);
      setPendingFundis(pendingRes);
    } catch (err) {
      setError(err.message || 'Failed to load admin data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user && user.role === 'admin' && token) {
      loadData();
    }
  }, [user, token, loadData]);

  const handleApprove = async (id) => {
    if (!window.confirm('Approve this artisan profile?')) return;
    setApprovingId(id);
    setError('');
    try {
      await approveFundi(id);
      alert('Artisan approved successfully.');
      // Remove from local list and refresh stats
      setPendingFundis((prev) => prev.filter((f) => f._id !== id));
      const updatedStats = await getAdminStats();
      setStats(updatedStats);
    } catch (err) {
      alert(err.message || 'Failed to approve artisan');
    } finally {
      setApprovingId(null);
    }
  };

  const renderContent = () => {
    if (!token || !user) {
      return (
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Icon name="Lock" size={32} color="var(--color-primary)" />
            </div>
            <h1 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-2">
              Admin access required
            </h1>
            <p className="text-muted-foreground mb-6">
              Please log in with a super admin account to review and approve new artisans.
            </p>
            <Link to="/login">
              <Button variant="default" iconName="LogIn">
                Log In to Admin Panel
              </Button>
            </Link>
          </div>
        </div>
      );
    }

    if (user.role !== 'admin') {
      return (
        <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-warning/10 mb-4">
              <Icon name="AlertTriangle" size={32} color="var(--color-warning)" />
            </div>
            <h1 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-2">
              You do not have admin permissions
            </h1>
            <p className="text-muted-foreground">
              This area is only available to super admin users who manage artisan approvals and platform metrics.
            </p>
          </div>
        </div>
      );
    }

    if (loading && !stats && !pendingFundis.length) {
      return (
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          <div className="flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          </div>
        </div>
      );
    }

    return (
      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
        <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground mb-2">
              Super Admin Panel
            </h1>
            <p className="text-sm md:text-base text-muted-foreground font-caption">
              Review new artisan registrations, approve trusted professionals, and monitor platform health.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            onClick={loadData}
            disabled={loading}
          >
            Refresh data
          </Button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-lg flex items-center gap-3">
            <Icon name="AlertCircle" size={18} />
            {error}
          </div>
        )}

        {/* Stats cards */}
        {stats && (
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-10">
            <div className="bg-card border border-border rounded-xl p-4 md:p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-caption text-muted-foreground mb-1">Household Accounts</p>
                <p className="text-2xl font-heading font-bold text-foreground">
                  {stats.totalHouseholds ?? 0}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Icon name="Users" size={20} color="var(--color-primary)" />
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-4 md:p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-caption text-muted-foreground mb-1">Approved Artisans</p>
                <p className="text-2xl font-heading font-bold text-foreground">
                  {stats.totalArtisans ?? 0}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                <Icon name="CheckCircle" size={20} color="var(--color-success)" />
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-4 md:p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-caption text-muted-foreground mb-1">Pending Artisans</p>
                <p className="text-2xl font-heading font-bold text-foreground">
                  {stats.pendingArtisans ?? pendingFundis.length}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center">
                <Icon name="Clock" size={20} color="var(--color-warning)" />
              </div>
            </div>
          </section>
        )}

        {/* Pending artisans list */}
        <section className="bg-card border border-border rounded-2xl p-4 md:p-6 lg:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4 md:mb-6">
            <div>
              <h2 className="font-heading font-semibold text-xl md:text-2xl text-foreground">
                Pending artisan approvals
              </h2>
              <p className="text-sm text-muted-foreground font-caption">
                Review ID details, location and service category before approving.
              </p>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-muted text-xs font-caption text-muted-foreground">
              <Icon name="ShieldCheck" size={14} className="mr-1" />
              {pendingFundis.length} awaiting review
            </span>
          </div>

          {pendingFundis.length === 0 ? (
            <div className="py-8 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
                <Icon name="Inbox" size={24} color="var(--color-muted-foreground)" />
              </div>
              <p className="font-heading font-medium text-foreground mb-1">
                No artisans waiting for approval
              </p>
              <p className="text-sm text-muted-foreground max-w-md">
                New artisan registrations will appear here for your review. You can always refresh to see the latest.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingFundis.map((fundi) => (
                <div
                  key={fundi._id}
                  className="border border-border rounded-xl p-4 md:p-5 flex flex-col gap-4 overflow-hidden transition-all duration-300 bg-card"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {fundi.profilePhoto ? (
                          <img src={fundi.profilePhoto} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <Icon name="User" size={20} color="var(--color-primary)" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-base md:text-lg text-foreground">
                          {fundi.fullName}
                        </h3>
                        <p className="text-xs md:text-sm text-muted-foreground font-caption mb-1">
                          {fundi.email} • {fundi.phoneNumber}
                        </p>
                        <p className="text-xs md:text-sm text-muted-foreground font-caption">
                          <span className="font-medium text-foreground">Service:</span>{' '}
                          {fundi.serviceCategory || 'Not provided'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4">
                      <Button
                        variant="outline"
                        size="sm"
                        iconName={viewingDetailId === fundi._id ? "ChevronUp" : "Eye"}
                        onClick={() => toggleDetail(fundi._id)}
                      >
                        {viewingDetailId === fundi._id ? "Hide details" : "View details"}
                      </Button>
                      <Button
                        variant="success"
                        size="sm"
                        iconName="Check"
                        onClick={() => handleApprove(fundi._id)}
                        loading={approvingId === fundi._id}
                      >
                        Approve
                      </Button>
                    </div>
                  </div>

                  {viewingDetailId === fundi._id && (
                    <div className="mt-2 pt-4 border-t border-border animate-fade-in">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Professional Info</h4>
                          <div className="space-y-2">
                            <p className="text-sm text-foreground">
                              <span className="text-muted-foreground mr-2">Experience:</span>
                              {fundi.yearsOfExperience || 0} years
                            </p>
                            <p className="text-sm text-foreground">
                              <span className="text-muted-foreground mr-2">Location:</span>
                              {fundi.location || 'Not specified'}
                            </p>
                            <p className="text-sm text-foreground">
                              <span className="text-muted-foreground mr-2">ID Number:</span>
                              {fundi.idNumber || 'Not provided'}
                            </p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">About / Bio</h4>
                          <p className="text-sm text-foreground leading-relaxed italic">
                            "{fundi.bio || 'No bio provided.'}"
                          </p>
                        </div>
                      </div>
                      
                      {fundi.pastWorkImages && fundi.pastWorkImages.length > 0 && (
                        <div className="mt-6 space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Past Work Gallery</h4>
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                            {fundi.pastWorkImages.map((img, idx) => (
                              <div key={idx} className="aspect-square rounded-lg overflow-hidden border border-border bg-muted">
                                <img src={img} alt="" className="w-full h-full object-cover" />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      {renderContent()}
    </div>
  );
};

export default AdminDashboard;

