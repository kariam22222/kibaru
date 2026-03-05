import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const SearchSection = ({ onSearch }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const serviceCategories = [
    { value: '', label: 'All Services' },
    { value: 'plumbing', label: 'Plumbing' },
    { value: 'electrical', label: 'Electrical' },
    { value: 'carpentry', label: 'Carpentry' },
    { value: 'painting', label: 'Painting' },
    { value: 'masonry', label: 'Masonry' },
    { value: 'cleaning', label: 'Cleaning' },
    { value: 'gardening', label: 'Gardening' },
    { value: 'roofing', label: 'Roofing' }
  ];

  const locationOptions = [
    { value: '', label: 'All Locations' },
    { value: 'machakos_town', label: 'Machakos Town' },
    { value: 'kangundo', label: 'Kangundo' },
    { value: 'matungulu', label: 'Matungulu' },
    { value: 'kathiani', label: 'Kathiani' },
    { value: 'mavoko', label: 'Mavoko' },
    { value: 'yatta', label: 'Yatta' },
    { value: 'mwala', label: 'Mwala' },
    { value: 'masinga', label: 'Masinga' }
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    onSearch({
      query: searchQuery,
      category: selectedCategory,
      location: selectedLocation
    });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedLocation('');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Icon name="Search" size={24} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="font-heading font-semibold text-xl md:text-2xl text-foreground">
            Find Skilled Fundis
          </h2>
          <p className="text-sm text-muted-foreground font-caption">
            Search for verified artisans in your area
          </p>
        </div>
      </div>
      <form onSubmit={handleSearch} className="space-y-4">
        <div className="relative">
          <Icon
            name="Search"
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            placeholder="Search by name, service, or skill..."
            className="w-full pl-12 pr-4 py-3 md:py-4 bg-background border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm md:text-base"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Service Category"
            options={serviceCategories}
            value={selectedCategory}
            onChange={setSelectedCategory}
            placeholder="Select service type"
          />
          <Select
            label="Location"
            options={locationOptions}
            value={selectedLocation}
            onChange={setSelectedLocation}
            placeholder="Select sub-county"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            type="submit"
            variant="default"
            size="lg"
            iconName="Search"
            iconPosition="left"
            fullWidth
            className="sm:flex-1"
          >
            Find Fundis
          </Button>
          {(searchQuery || selectedCategory || selectedLocation) && (
            <Button
              type="button"
              variant="outline"
              size="lg"
              iconName="X"
              iconPosition="left"
              onClick={handleClearFilters}
              className="sm:w-auto"
            >
              Clear Filters
            </Button>
          )}
        </div>
      </form>
      <div className="mt-6 pt-6 border-t border-border">
        <h3 className="font-heading font-medium text-sm text-foreground mb-3">
          Popular Services
        </h3>
        <div className="flex flex-wrap gap-2">
          {['Plumbing', 'Electrical', 'Carpentry', 'Painting', 'Cleaning']?.map((service) => (
            <button
              key={service}
              type="button"
              onClick={() => {
                setSelectedCategory(service?.toLowerCase());
                onSearch({
                  query: '',
                  category: service?.toLowerCase(),
                  location: selectedLocation
                });
              }}
              className="px-3 py-1.5 bg-muted hover:bg-primary/10 text-foreground rounded-full text-sm font-medium transition-colors"
            >
              {service}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchSection;