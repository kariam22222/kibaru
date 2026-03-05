import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import NavigationBar from '../../components/ui/NavigationBar';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import ServiceCategoriesSection from './components/ServiceCategoriesSection';
import TrustIndicatorsSection from './components/TrustIndicatorSection';
import CallToActionSection from './components/CallToActionSection';
import FooterSection from './components/FooterSection';

const LandingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Kibaru - Find Verified Fundis for Home Services in Machakos County</title>
        <meta 
          name="description" 
          content="Connect with verified skilled artisans in Machakos County. Find trusted plumbers, electricians, carpenters, and cleaners. Secure M-Pesa payments and verified reviews." 
        />
        <meta name="keywords" content="fundis, artisans, home services, Machakos, plumber, electrician, carpenter, cleaner, Kenya" />
        <meta property="og:title" content="Kibaru - Find Verified Fundis for Home Services" />
        <meta property="og:description" content="Connect with verified skilled artisans in Machakos County for all your home service needs." />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <NavigationBar currentUser={null} jobNotifications={[]} />
        
        <main>
          <HeroSection />
          
          <div id="how-it-works">
            <HowItWorksSection />
          </div>
          
          <div id="services">
            <ServiceCategoriesSection />
          </div>
          
          <TrustIndicatorsSection />
          
          <CallToActionSection />
        </main>

        <FooterSection />
      </div>
    </>
  );
};

export default LandingPage;