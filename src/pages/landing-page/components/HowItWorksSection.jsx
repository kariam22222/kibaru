import React, { memo } from 'react';
import Icon from '../../../components/AppIcon';

const HowItWorksSection = () => {
  const steps = [
    {
      id: 1,
      icon: "Search",
      title: "Search & Browse",
      description: "Browse verified fundis by service category and location. Filter by ratings, distance, and price to find the perfect match for your needs.",
      color: "var(--color-primary)"
    },
    {
      id: 2,
      icon: "Calendar",
      title: "Book Service",
      description: "Select your preferred fundi, describe your job requirements, choose a convenient date, and submit your service request with just a few clicks.",
      color: "var(--color-secondary)"
    },
    {
      id: 3,
      icon: "CreditCard",
      title: "Pay Securely",
      description: "Once the job is completed to your satisfaction, pay securely through M-Pesa. Rate and review the fundi to help others make informed decisions.",
      color: "var(--color-accent)"
    }
  ];

  return (
    <section className="bg-background py-12 md:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground mb-4">
            How Kibaru Works
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Get quality home services in three simple steps. We've made it easy to connect with trusted professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
          {steps?.map((step, index) => (
            <div key={step?.id} className="relative">
              <div className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-sm hover:shadow-md transition-all duration-300 h-full">
                <div className="flex flex-col items-center text-center">
                  <div 
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${step?.color}15` }}
                  >
                    <Icon name={step?.icon} size={32} color={step?.color} />
                  </div>
                  
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-heading font-bold text-lg text-primary">{step?.id}</span>
                  </div>
                  
                  <h3 className="font-heading font-semibold text-xl md:text-2xl text-foreground mb-3">
                    {step?.title}
                  </h3>
                  
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {step?.description}
                  </p>
                </div>
              </div>
              
              {index < steps?.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 transform -translate-y-1/2 z-10">
                  <Icon name="ArrowRight" size={24} color="var(--color-primary)" className="opacity-30" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-success/10 rounded-full">
            <Icon name="Shield" size={20} color="var(--color-success)" />
            <span className="text-sm md:text-base font-medium text-success">All fundis are ID verified and background checked</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(HowItWorksSection);