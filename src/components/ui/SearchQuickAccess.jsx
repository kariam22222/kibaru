import React, { useState } from 'react';
import Icon from '../AppIcon';
import Input from './Input';
import Select from './Select';

const SearchQuickAccess = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const serviceCategories = [
    { value: '', label: 'All Services' },
    { value: 'plumbing', label: 'Plumbing' },
    { value: 'electrical', label: 'Electrical' },
    { value: 'carpentry', label: 'Carpentry' },
    { value: 'painting', label: 'Painting' },
    { value: 'masonry', label: 'Masonry' },
    { value: 'cleaning', label: 'Cleaning' },
    { value: 'gardening', label: 'Gardening' },
  ];

  const handleSearch = (e) => {
    e?.preventDefault();
    console.log('Search:', { query: searchQuery, category: selectedCategory });
  };

  const handleExpandToggle = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      <button
        onClick={handleExpandToggle}
        className="search-quick-access lg:hidden focus-ring"
        aria-label="Open search"
      >
        <Icon name="Search" size={20} />
      </button>
      <form onSubmit={handleSearch} className="hidden lg:flex search-quick-access w-96">
        <Icon name="Search" size={20} color="var(--color-muted-foreground)" />
        <input
          type="text"
          placeholder="Search for fundis or services..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="p-1 hover:bg-muted rounded transition-colors"
            aria-label="Clear search"
          >
            <Icon name="X" size={16} />
          </button>
        )}
      </form>
      {isExpanded && (
        <>
          <div
            className="fixed inset-0 bg-background z-[250] lg:hidden animate-fade-in"
            onClick={() => setIsExpanded(false)}
          />
          <div className="fixed inset-x-0 top-0 z-[300] lg:hidden bg-card shadow-lg animate-slide-down">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading font-semibold text-xl text-foreground">Search Fundis</h2>
                <button
                  onClick={handleExpandToggle}
                  className="p-2 hover:bg-muted rounded-md transition-colors"
                  aria-label="Close search"
                >
                  <Icon name="X" size={24} />
                </button>
              </div>
              <form onSubmit={handleSearch} className="space-y-4">
                <Input
                  type="search"
                  placeholder="Search for fundis or services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e?.target?.value)}
                  label="Search"
                />
                <Select
                  label="Service Category"
                  options={serviceCategories}
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                  placeholder="Select a category"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors touch-target"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SearchQuickAccess;