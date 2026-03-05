import React, { memo, useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import { getFundis } from '../../../utils/api';

const TrustIndicatorsSection = () => {
  const [fundiCount, setFundiCount] = useState(0);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const fundis = await getFundis();
        setFundiCount(fundis.length);
      } catch (err) {
        console.error('Error fetching fundi count:', err);
      }
    };
    fetchStats();
  }, []);

  const trustFeatures = [
  {
    id: 1,
    icon: "ShieldCheck",
    title: "ID Verification",
    description: "Every fundi undergoes thorough ID verification and background checks before joining our platform.",
    color: "var(--color-success)"
  },
  {
    id: 2,
    icon: "Star",
    title: "Verified Reviews",
    description: "All ratings and reviews come from real customers who have completed jobs through Kibaru.",
    color: "var(--color-warning)"
  },
  {
    id: 3,
    icon: "Lock",
    title: "Secure Payments",
    description: "Pay safely through M-Pesa only after the job is completed to your satisfaction.",
    color: "var(--color-primary)"
  },
  {
    id: 4,
    icon: "Headphones",
    title: "Customer Support",
    description: "Our dedicated support team is available to help resolve any issues or concerns.",
    color: "var(--color-accent)"
  }];


  const testimonials = [
  {
    id: 1,
    name: "Mary Wambua",
    location: "Machakos Town",
    rating: 5,
    comment: "Found an excellent plumber through Kibaru. The ID verification gave me peace of mind, and the job was completed professionally. Highly recommend!",
    avatar: "",
    avatarAlt: "Professional headshot of African woman with short black hair wearing blue blouse smiling warmly",
    service: "Plumbing",
    date: "2026-02-15"
  },
  {
    id: 2,
    name: "John Mutua",
    location: "Athi River",
    rating: 5,
    comment: "As a carpenter on Kibaru, I've been able to grow my business significantly. The platform connects me with serious clients and the payment system is reliable.",
    avatar: "",
    avatarAlt: "Professional headshot of African man with short hair wearing white shirt and confident expression",
    service: "Carpentry",
    date: "2026-02-10"
  },
  {
    id: 3,
    name: "Grace Mwende",
    location: "Kangundo",
    rating: 5,
    comment: "The electrician I hired was punctual, professional, and did excellent work. The rating system helped me choose the right person for the job.",
    avatar: "",
    avatarAlt: "Professional headshot of African woman with braided hair wearing green top with friendly smile",
    service: "Electrical",
    date: "2026-02-20"
  }];


  const stats = [
  { label: "Jobs Completed", value: "2,500+", icon: "CheckCircle" },
  { label: "Verified Fundis", value: fundiCount > 0 ? `${fundiCount}+` : "Loading...", icon: "Users" },
  { label: "Happy Customers", value: "500+", icon: "Heart" },
  { label: "Average Rating", value: "4.8★", icon: "Star" }];


  return (
    <section className="bg-background py-12 md:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground mb-4">
            Why Trust Kibaru?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            We've built a platform that prioritizes safety, transparency, and quality to give you peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16 md:mb-20">
          {trustFeatures?.map((feature) =>
          <div
            key={feature?.id}
            className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
            
              <div
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ backgroundColor: `${feature?.color}15` }}>
              
                <Icon name={feature?.icon} size={32} color={feature?.color} />
              </div>
              <h3 className="font-heading font-semibold text-lg md:text-xl text-foreground mb-2">
                {feature?.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                {feature?.description}
              </p>
            </div>
          )}
        </div>

        <div className="bg-primary/5 rounded-2xl p-6 md:p-8 lg:p-12 mb-16 md:mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats?.map((stat, index) =>
            <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  <Icon name={stat?.icon} size={32} color="var(--color-primary)" />
                </div>
                <p className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-primary mb-2">
                  {stat?.value}
                </p>
                <p className="text-sm md:text-base text-muted-foreground font-caption">
                  {stat?.label}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mb-12 md:mb-16">
          <h3 className="font-heading font-bold text-xl md:text-2xl lg:text-3xl text-foreground text-center mb-8 md:mb-12">
            What Our Users Say
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {testimonials?.map((testimonial) =>
            <div
              key={testimonial?.id}
              className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
              
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                    src={testimonial?.avatar}
                    alt={testimonial?.avatarAlt}
                    className="w-full h-full object-cover" />
                  
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{testimonial?.name}</p>
                    <p className="text-sm text-muted-foreground font-caption truncate">{testimonial?.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial?.rating)]?.map((_, i) =>
                <Icon key={i} name="Star" size={16} color="var(--color-warning)" />
                )}
                </div>

                <p className="text-sm md:text-base text-muted-foreground mb-4 line-clamp-4">
                  "{testimonial?.comment}"
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs font-medium text-primary">{testimonial?.service}</span>
                  <span className="text-xs text-muted-foreground font-caption">
                    {new Date(testimonial.date)?.toLocaleDateString('en-KE', { month: 'short', year: 'numeric' })}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-6 md:p-8 text-center">
          <Icon name="Award" size={48} color="var(--color-primary)" className="mx-auto mb-4" />
          <h3 className="font-heading font-bold text-xl md:text-2xl text-foreground mb-2">
            Trusted by Machakos County Residents
          </h3>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of satisfied customers who have found reliable home service professionals through Kibaru. Your safety and satisfaction are our top priorities.
          </p>
        </div>
      </div>
    </section>);

};

export default memo(TrustIndicatorsSection);