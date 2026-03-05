import React, { memo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { getFundis } from '../../../utils/api';

const ServiceCategoriesSection = () => {
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(true);

  const cleanServiceCategory = (category) => {
    const corrections = {
      'rrepair': 'repair',
      'rplumbing': 'plumbing',
      'relectrical': 'electrical',
      'rcarpentry': 'carpentry',
      'rpainting': 'painting',
      'rcleaning': 'cleaning',
      'rgardening': 'gardening',
      'rroofing': 'roofing',
      'rtiling': 'tiling',
      'rgeneral': 'general'
    };
    
    // Remove leading 'r' if it's a typo
    if (category.startsWith('r') && corrections[category]) {
      return corrections[category];
    }
    
    return category;
  };

  const formatServiceCategory = (category) => {
    const cleanedCategory = cleanServiceCategory(category);
    return cleanedCategory?.charAt(0).toUpperCase() + cleanedCategory?.slice(1) || 'General';
  };

  useEffect(() => {
    const loadArtisans = async () => {
      try {
        const fundis = await getFundis();
        setArtisans(fundis || []);
      } catch (error) {
        console.error('Failed to load artisans:', error);
        setArtisans([]);
      } finally {
        setLoading(false);
      }
    };
    
    loadArtisans();
  }, []);


  return (
    <section className="bg-muted py-12 md:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground mb-4">
            ID Verified Professionals
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Background checked & rated
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {loading ? (
            <div className="col-span-full flex items-center justify-center py-12">
              <div className="w-10 h-10 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
            </div>
          ) : (
            artisans?.map((artisan) => (
              <Link
                key={artisan._id}
                to={`/fundi/${artisan._id}`}
                className="group"
              >
                <div className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                  {/* Artisan Image */}
                  <div className="relative h-48 overflow-hidden bg-muted flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon name="User" size={32} color="var(--color-primary)" />
                    </div>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent"></div>
                    
                    {/* Rating Badge */}
                    <div className="absolute top-4 right-4 bg-warning/90 text-white px-2 py-1 rounded-lg flex items-center gap-1">
                      <Icon name="Star" size={14} />
                      <span className="text-sm font-medium">{artisan.rating || '4.8'}</span>
                    </div>
                    
                    {/* Service Category Badge */}
                    <div className="absolute bottom-4 left-4">
                      <div className="bg-primary/90 text-white px-3 py-1 rounded-lg">
                        <span className="text-sm font-medium">
                          {formatServiceCategory(artisan.serviceCategory)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Artisan Info */}
                  <div className="p-4">
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
                      {artisan.fullName}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Icon name="MapPin" size={14} />
                      <span>{artisan.location || 'Machakos County'}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Icon name="Clock" size={14} />
                      <span>{artisan.yearsOfExperience || '5'}+ years experience</span>
                    </div>
                    
                    {/* Price Range */}
                    <div className="mb-3">
                      <p className="text-xs text-muted-foreground font-caption mb-1">Starting from</p>
                      <p className="text-sm font-semibold text-foreground">
                        KSh {artisan.hourlyRate || '1,500'}<span className="text-xs text-muted-foreground">/hour</span>
                      </p>
                    </div>

                    {/* Availability Status */}
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${artisan.availableForWork ? 'bg-success' : 'bg-muted-foreground'}`} />
                      <span className="text-xs font-medium text-muted-foreground">
                        {artisan.availableForWork ? 'Available' : 'Busy'}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        <div className="mt-12 md:mt-16 text-center">
          <Link to="/find-fundis">
            <Button
              variant="default"
              size="lg"
              iconName="Search"
              iconPosition="left">
              
              View All Artisans
            </Button>
          </Link>
        </div>
      </div>
    </section>);

};

export default memo(ServiceCategoriesSection);