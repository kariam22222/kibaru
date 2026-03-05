import React from 'react';
import Icon from '../../../components/AppIcon';

const UserTypeSelector = ({ selectedType, onTypeChange }) => {
  const userTypes = [
    {
      type: 'household',
      icon: 'Home',
      title: 'Household',
      description: 'Find trusted fundis for your home services',
    },
    {
      type: 'artisan',
      icon: 'Wrench',
      title: 'Artisan/Fundi',
      description: 'Offer your skills and grow your business',
    },
  ];

  return (
    <div className="w-full">
      <h2 className="font-heading font-semibold text-xl md:text-2xl lg:text-3xl text-foreground text-center mb-3 md:mb-4">
        Choose Your Account Type
      </h2>
      <p className="text-sm md:text-base text-muted-foreground text-center mb-6 md:mb-8 lg:mb-10">
        Select how you want to use Kibaru
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {userTypes?.map((type) => (
          <button
            key={type?.type}
            onClick={() => onTypeChange(type?.type)}
            className={`p-6 md:p-8 rounded-lg md:rounded-xl border-2 transition-all duration-250 ${
              selectedType === type?.type
                ? 'border-primary bg-primary/5 shadow-md'
                : 'border-border bg-card hover:border-primary/50 hover:shadow-sm'
            }`}
            aria-pressed={selectedType === type?.type}
          >
            <div className="flex flex-col items-center text-center gap-3 md:gap-4">
              <div
                className={`w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center transition-colors ${
                  selectedType === type?.type
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground'
                }`}
              >
                <Icon
                  name={type?.icon}
                  size={window.innerWidth >= 1024 ? 40 : window.innerWidth >= 768 ? 36 : 32}
                />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg md:text-xl lg:text-2xl text-foreground mb-1 md:mb-2">
                  {type?.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  {type?.description}
                </p>
              </div>
              {selectedType === type?.type && (
                <div className="flex items-center gap-2 text-primary font-medium text-sm md:text-base">
                  <Icon name="CheckCircle" size={20} />
                  <span>Selected</span>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default UserTypeSelector;