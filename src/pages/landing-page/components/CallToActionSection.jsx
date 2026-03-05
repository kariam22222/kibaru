import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CallToActionSection = () => {
  return (
    <section className="bg-gradient-to-br from-primary via-secondary to-accent py-12 md:py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-white mb-4 md:mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-base md:text-lg text-white/90 mb-6 md:mb-8 max-w-xl mx-auto lg:mx-0">
              Whether you need home services or want to offer your skills, Kibaru makes it easy to connect. Join our growing community today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 md:mb-12">
              <Link to="/registration?type=household" className="w-full sm:w-auto">
                <Button 
                  variant="default" 
                  size="lg" 
                  fullWidth
                  iconName="Search"
                  iconPosition="left"
                  className="bg-white text-primary hover:bg-white/90 touch-target"
                >
                  Find a Fundi Now
                </Button>
              </Link>
              
              <Link to="/registration?type=artisan" className="w-full sm:w-auto">
                <Button 
                  variant="outline" 
                  size="lg" 
                  fullWidth
                  iconName="Briefcase"
                  iconPosition="left"
                  className="border-white text-white hover:bg-white/10 touch-target"
                >
                  Become a Fundi
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-2">
                <Icon name="CheckCircle" size={20} color="#FFFFFF" />
                <span className="text-sm md:text-base text-white/90">No Registration Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Shield" size={20} color="#FFFFFF" />
                <span className="text-sm md:text-base text-white/90">Secure Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Star" size={20} color="#FFFFFF" />
                <span className="text-sm md:text-base text-white/90">Verified Professionals</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
              <Icon name="Users" size={40} color="#FFFFFF" className="mx-auto mb-3" />
              <p className="font-heading font-bold text-2xl md:text-3xl text-white mb-2">500+</p>
              <p className="text-sm md:text-base text-white/90">Active Users</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
              <Icon name="Briefcase" size={40} color="#FFFFFF" className="mx-auto mb-3" />
              <p className="font-heading font-bold text-2xl md:text-3xl text-white mb-2">2,500+</p>
              <p className="text-sm md:text-base text-white/90">Jobs Done</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
              <Icon name="Star" size={40} color="#FFFFFF" className="mx-auto mb-3" />
              <p className="font-heading font-bold text-2xl md:text-3xl text-white mb-2">4.8</p>
              <p className="text-sm md:text-base text-white/90">Avg Rating</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
              <Icon name="MapPin" size={40} color="#FFFFFF" className="mx-auto mb-3" />
              <p className="font-heading font-bold text-2xl md:text-3xl text-white mb-2">8+</p>
              <p className="text-sm md:text-base text-white/90">Sub-Counties</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(CallToActionSection);