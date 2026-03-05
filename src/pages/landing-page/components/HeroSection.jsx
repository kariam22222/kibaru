import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <Icon name="CheckCircle" size={20} color="var(--color-primary)" />
              <span className="text-sm md:text-base font-medium text-primary">Trusted by 500+ Households</span>
            </div>
            
            <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4 md:mb-6">
              Find Verified Fundis for Your Home Services
            </h1>
            
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0">
              Kibaru connects you with skilled, verified artisans in Machakos County. From plumbing to electrical work, find trusted professionals for all your home service needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/find-fundis" className="w-full sm:w-auto">
                <Button
                  variant="default"
                  size="lg"
                  fullWidth
                  iconName="Search"
                  iconPosition="left"
                  className="touch-target">
                  
                  Hire a Fundi
                </Button>
              </Link>
              
              <Link to="/registration?type=artisan" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  fullWidth
                  iconName="Briefcase"
                  iconPosition="left"
                  className="touch-target">
                  
                  Register as a Fundi
                </Button>
              </Link>
            </div>
            
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 md:gap-8 mt-8 md:mt-12">
              <div className="text-center lg:text-left">
                <p className="font-heading font-bold text-2xl md:text-3xl text-primary">2,500+</p>
                <p className="text-sm md:text-base text-muted-foreground font-caption">Jobs Completed</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-heading font-bold text-2xl md:text-3xl text-primary">300+</p>
                <p className="text-sm md:text-base text-muted-foreground font-caption">Verified Fundis</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-heading font-bold text-2xl md:text-3xl text-primary">4.8★</p>
                <p className="text-sm md:text-base text-muted-foreground font-caption">Average Rating</p>
              </div>
            </div>
          </div>
          
          <div className="relative mt-8 lg:mt-0">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src=""
                alt="Professional African plumber in blue uniform working on kitchen sink installation with tools and pipes visible in modern Kenyan home"
                className="w-full h-64 md:h-80 lg:h-96 object-cover" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-card/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon name="CheckCircle" size={24} color="var(--color-success)" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">ID Verified Professionals</p>
                      <p className="text-sm text-muted-foreground font-caption">Background checked & rated</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 w-24 h-24 md:w-32 md:h-32 bg-accent rounded-full opacity-20 blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 md:w-40 md:h-40 bg-primary rounded-full opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;