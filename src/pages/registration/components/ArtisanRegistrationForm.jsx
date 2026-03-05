import React, { useState, useCallback } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import ProfilePhotoUploader from './ProfilePhotoUploader';
import PastWorkGalleryUploader from './PastWorkGalleryUploader';

// Moved outside component — this array is static and should not be recreated on every render
const SERVICE_CATEGORY_OPTIONS = [
  { value: '', label: 'Select your service category', disabled: true },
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

const ArtisanRegistrationForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    location: '',
    idNumber: '',
    profilePhoto: null,
    serviceCategory: '',
    yearsOfExperience: '',
    hourlyRate: '',
    dailyRate: '',
    bio: '',
    pastWorkImages: [],
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [completionPercentage, setCompletionPercentage] = useState(0);

  const calculateCompletion = useCallback((data) => {
    const fields = [
      data?.fullName,
      data?.email,
      data?.phoneNumber,
      data?.location,
      data?.idNumber,
      data?.profilePhoto,
      data?.serviceCategory,
      data?.yearsOfExperience,
      data?.bio,
      data?.pastWorkImages?.length > 0,
      data?.password,
      data?.confirmPassword,
      data?.agreeToTerms,
    ];
    const completed = fields?.filter(Boolean)?.length;
    return Math.round((completed / fields?.length) * 100);
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData?.fullName?.trim()?.length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData?.email?.trim())) {
      newErrors.email = 'Enter a valid email address';
    }

    const phoneRegex = /^(?:254|\+254|0)?([17]\d{8})$/;
    if (!formData?.phoneNumber?.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!phoneRegex?.test(formData?.phoneNumber?.replace(/\s/g, ''))) {
      newErrors.phoneNumber = 'Enter valid Kenyan phone number (e.g., 0712345678)';
    }

    // Location is optional
    if (formData?.location?.trim() && formData?.location?.trim()?.length < 2) {
      newErrors.location = 'Location name is too short';
    }

    const idRegex = /^\d{7,8}$/;
    if (!formData?.idNumber?.trim()) {
      newErrors.idNumber = 'ID number is required for verification';
    } else if (!idRegex?.test(formData?.idNumber?.trim())) {
      newErrors.idNumber = 'Enter valid Kenyan ID number (7-8 digits)';
    }

    // Profile photo is optional for now during testing
    
    if (!formData?.serviceCategory) {
      newErrors.serviceCategory = 'Please select your service category';
    }

    // Years of experience is optional
    if (formData?.yearsOfExperience !== '' && (parseInt(formData?.yearsOfExperience) < 0 || parseInt(formData?.yearsOfExperience) > 50)) {
      newErrors.yearsOfExperience = 'Enter valid years of experience (0-50)';
    }

    // Bio is optional; only enforce max length if provided
    if (formData?.bio?.trim() && formData?.bio?.trim()?.length > 500) {
      newErrors.bio = 'Bio must not exceed 500 characters';
    }

    // Past work images are optional for now during testing

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    const isValid = validateForm();

    if (isValid) {
      onSubmit(formData);
    } else {
      // Make it obvious why the button "does nothing"
      alert('Please fix the highlighted fields in the form before continuing.');
      // Scroll towards the top of the form so errors are visible on small screens
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleChange = (field, value) => {
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);
    setCompletionPercentage(calculateCompletion(updatedData));
    if (errors?.[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const formatPhoneNumber = (value) => {
    const cleaned = value?.replace(/\D/g, '');
    if (cleaned?.startsWith('254')) {
      return cleaned?.slice(0, 12);
    }
    if (cleaned?.startsWith('0')) {
      return cleaned?.slice(0, 10);
    }
    return cleaned?.slice(0, 9);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4 md:space-y-6">
      <div className="bg-card border border-border rounded-lg md:rounded-xl p-4 md:p-6 lg:p-8">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Icon name="Wrench" size={24} color="var(--color-primary)" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg md:text-xl text-foreground">
                Artisan Registration
              </h3>
              <p className="text-sm text-muted-foreground font-caption">
                Build your professional profile
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl md:text-3xl font-heading font-bold text-primary">
              {completionPercentage}%
            </p>
            <p className="text-xs text-muted-foreground font-caption">Complete</p>
          </div>
        </div>

        <div className="mb-4 md:mb-6">
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>

        <div className="space-y-4 md:space-y-6">
          <div className="space-y-4 md:space-y-5">
            <Input
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              value={formData?.fullName}
              onChange={(e) => handleChange('fullName', e?.target?.value)}
              error={errors?.fullName}
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={formData?.email}
              onChange={(e) => handleChange('email', e?.target?.value)}
              error={errors?.email}
              required
            />

            <Input
              label="Phone Number"
              type="tel"
              placeholder="0712345678 or 254712345678"
              value={formData?.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', formatPhoneNumber(e?.target?.value))}
              error={errors?.phoneNumber}
              description="For M-Pesa payments and client communication"
              required
            />

            <Input
              label="Location / Town (Optional)"
              type="text"
              placeholder="e.g. Machakos Town, Athi River"
              value={formData?.location}
              onChange={(e) => handleChange('location', e?.target?.value)}
              error={errors?.location}
              description="Where you are based and offer your services"
            />

            <Input
              label="ID Number"
              type="text"
              placeholder="Enter your Kenyan ID number"
              value={formData?.idNumber}
              onChange={(e) => handleChange('idNumber', e?.target?.value?.replace(/\D/g, '')?.slice(0, 8))}
              error={errors?.idNumber}
              description="Required for verification and trust"
              required
            />
          </div>

          <ProfilePhotoUploader
            photo={formData?.profilePhoto}
            onPhotoChange={(photo) => handleChange('profilePhoto', photo)}
            error={errors?.profilePhoto}
          />

          <Select
            label="Service Category"
            options={SERVICE_CATEGORY_OPTIONS}
            value={formData?.serviceCategory}
            onChange={(value) => handleChange('serviceCategory', value)}
            error={errors?.serviceCategory}
            description="Select your primary service"
            required
          />

          <Input
            label="Years of Experience (Optional)"
            type="number"
            placeholder="Enter years of experience"
            value={formData?.yearsOfExperience}
            onChange={(e) => handleChange('yearsOfExperience', e?.target?.value)}
            error={errors?.yearsOfExperience}
            min="0"
            max="50"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Hourly Rate (KSh)"
              type="number"
              placeholder="e.g. 500"
              value={formData?.hourlyRate}
              onChange={(e) => handleChange('hourlyRate', e?.target?.value)}
              error={errors?.hourlyRate}
              min="0"
              description="Your hourly service rate"
            />
            <Input
              label="Daily Rate (KSh)"
              type="number"
              placeholder="e.g. 3000"
              value={formData?.dailyRate}
              onChange={(e) => handleChange('dailyRate', e?.target?.value)}
              error={errors?.dailyRate}
              min="0"
              description="Your daily service rate"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Bio (Optional)
            </label>
            <textarea
              placeholder="Tell clients about your skills, experience, and what makes you stand out..."
              value={formData?.bio}
              onChange={(e) => handleChange('bio', e?.target?.value)}
              rows={5}
              maxLength={500}
              className={`w-full px-4 py-3 rounded-md border ${
                errors?.bio ? 'border-destructive' : 'border-border'
              } bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 resize-none`}
            />
            <div className="flex items-center justify-between mt-2">
              {errors?.bio ? (
                <p className="text-sm text-destructive">{errors?.bio}</p>
              ) : (
                <p className="text-sm text-muted-foreground font-caption">
                  Minimum 50 characters
                </p>
              )}
              <p className="text-sm text-muted-foreground font-data">
                {formData?.bio?.length}/500
              </p>
            </div>
          </div>

          <PastWorkGalleryUploader
            images={formData?.pastWorkImages}
            onImagesChange={(images) => handleChange('pastWorkImages', images)}
            error={errors?.pastWorkImages}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Create a secure password"
            value={formData?.password}
            onChange={(e) => handleChange('password', e?.target?.value)}
            error={errors?.password}
            description="Minimum 6 characters"
            required
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Re-enter your password"
            value={formData?.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e?.target?.value)}
            error={errors?.confirmPassword}
            required
          />

          <div className="pt-2">
            <Checkbox
              label="I agree to the Terms and Conditions"
              description="By registering, you agree to Kibaru's platform policies, verification standards, and commit to providing quality services"
              checked={formData?.agreeToTerms}
              onChange={(e) => handleChange('agreeToTerms', e?.target?.checked)}
              error={errors?.agreeToTerms}
              required
            />
          </div>
        </div>
      </div>
      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        iconName="UserPlus"
        iconPosition="left"
      >
        Create Artisan Account
      </Button>
      <p className="text-sm md:text-base text-center text-muted-foreground">
        Already have an account?{' '}
        <a href="/login" className="text-primary font-medium hover:underline">
          Log in here
        </a>
      </p>
    </form>
  );
};

export default ArtisanRegistrationForm;