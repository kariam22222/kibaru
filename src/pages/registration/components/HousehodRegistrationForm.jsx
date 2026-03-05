import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HouseholdRegistrationForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    location: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});

  const locationOptions = [
    { value: '', label: 'Select your sub-county', disabled: true },
    { value: 'machakos-town', label: 'Machakos Town' },
    { value: 'athi-river', label: 'Athi River' },
    { value: 'kangundo', label: 'Kangundo' },
    { value: 'matungulu', label: 'Matungulu' },
    { value: 'kathiani', label: 'Kathiani' },
    { value: 'mavoko', label: 'Mavoko' },
    { value: 'masinga', label: 'Masinga' },
    { value: 'yatta', label: 'Yatta' },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData?.fullName?.trim()?.length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    const phoneRegex = /^(?:254|\+254|0)?([17]\d{8})$/;
    if (!formData?.phoneNumber?.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!phoneRegex?.test(formData?.phoneNumber?.replace(/\s/g, ''))) {
      newErrors.phoneNumber = 'Enter valid Kenyan phone number (e.g., 0712345678)';
    }

    if (!formData?.location) {
      newErrors.location = 'Please select your location';
    }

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
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
        <div className="flex items-center gap-3 mb-4 md:mb-6">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon name="Home" size={24} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-lg md:text-xl text-foreground">
              Household Registration
            </h3>
            <p className="text-sm text-muted-foreground font-caption">
              Find trusted fundis for your home
            </p>
          </div>
        </div>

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
            label="Email"
            type="email"
            placeholder="your.email@example.com"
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
            description="We'll use this for M-Pesa payments and notifications"
            required
          />

          <Select
            label="Location"
            options={locationOptions}
            value={formData?.location}
            onChange={(value) => handleChange('location', value)}
            error={errors?.location}
            description="Select your sub-county in Machakos"
            required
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
              description="By registering, you agree to Kibaru's platform policies and verification standards"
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
        Create Household Account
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

export default HouseholdRegistrationForm;