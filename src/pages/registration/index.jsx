import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import Icon from '../../components/AppIcon';
import UserTypeSelector from './components/UserTypeSelector';
import HouseholdRegistrationForm from './components/HousehodRegistrationForm';
import ArtisanRegistrationForm from './components/ArtisanRegistrationForm';
import { registerUser } from '../../utils/api';

const Registration = () => {
  const navigate = useNavigate();
  const [selectedUserType, setSelectedUserType] = useState('household');
  const [isLoading, setIsLoading] = useState(false);

  const handleHouseholdSubmit = async (formData) => {
    setIsLoading(true);
    try {
      await registerUser({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
        location: formData.location,
        profilePhoto: formData.profilePhoto || null,
        role: selectedUserType === 'admin' ? 'admin' : 'household',
      });
      alert('Registration successful! Redirecting to login...');
      navigate('/login');
    } catch (err) {
      alert(`Registration failed: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleArtisanSubmit = async (formData) => {
    setIsLoading(true);
    try {
      await registerUser({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
        location: formData.location,
        role: 'artisan',
        // profilePhoto and pastWorkImages are stored as Base64 strings from the upload components
        profilePhoto: formData.profilePhoto || null,
        serviceCategory: formData.serviceCategory,
        idNumber: formData.idNumber,
        bio: formData.bio,
        yearsOfExperience: parseInt(formData.yearsOfExperience, 10),
        pastWorkImages: (formData.pastWorkImages || []).map((img) => img.preview),
      });
      alert('Registration successful! Your account is pending review by an admin. You will be notified once approved.');
      navigate('/landing-page');
    } catch (err) {
      alert(`Registration failed: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // LEGACY — keeping for reference, replaced above
  const _handleArtisanSubmitOld = (formData) => {
    setIsLoading(true);
    console.log('Artisan Registration Data:', formData);

    setTimeout(() => {
      setIsLoading(false);
      alert('Registration successful! Your account is pending verification. You will be notified once approved.');
      navigate('/landing-page');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar currentUser={null} jobNotifications={[]} />

      <main className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-br from-primary to-secondary mb-4 md:mb-6">
            <Icon name="UserPlus" size={window.innerWidth >= 1024 ? 48 : window.innerWidth >= 768 ? 40 : 32} color="#FFFFFF" />
          </div>
          <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-3 md:mb-4">
            Join Kibaru Today
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect with trusted fundis or grow your business by offering your skills to households in Machakos County
          </p>
        </div>

        <div className="space-y-6 md:space-y-8 lg:space-y-10">
          <UserTypeSelector
            selectedType={selectedUserType}
            onTypeChange={setSelectedUserType}
          />

          <div className="animate-fade-in">
            {selectedUserType === 'household' || selectedUserType === 'admin' ? (
              <HouseholdRegistrationForm
                onSubmit={handleHouseholdSubmit}
                isLoading={isLoading}
              />
            ) : (
              <ArtisanRegistrationForm
                onSubmit={handleArtisanSubmit}
                isLoading={isLoading}
              />
            )}
          </div>
        </div>

        <div className="mt-8 md:mt-12 lg:mt-16 bg-card border border-border rounded-lg md:rounded-xl p-4 md:p-6 lg:p-8">
          <div className="flex items-start gap-3 md:gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon name="Shield" size={24} color="var(--color-primary)" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg md:text-xl text-foreground mb-2">
                Trust & Verification
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                All artisans undergo ID verification and background checks. Households can review ratings and past work before hiring. Your security and trust are our top priorities.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 md:mt-8 text-center">
          <p className="text-sm md:text-base text-muted-foreground">
            Need help?{' '}
            <a href="#" className="text-primary font-medium hover:underline">
              Contact Support
            </a>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Registration;