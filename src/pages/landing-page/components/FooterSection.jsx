import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const FooterSection = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    platform: [
      { label: "How It Works", path: "/landing-page#how-it-works" },
      { label: "Service Categories", path: "/landing-page#services" },
      { label: "Find Fundis", path: "/registration?type=household" },
      { label: "Become a Fundi", path: "/registration?type=artisan" }
    ],
    support: [
      { label: "Help Center", path: "#" },
      { label: "Safety Guidelines", path: "#" },
      { label: "Payment Help", path: "#" },
      { label: "Contact Us", path: "#" }
    ],
    legal: [
      { label: "Terms of Service", path: "#" },
      { label: "Privacy Policy", path: "#" },
      { label: "Cookie Policy", path: "#" },
      { label: "Dispute Resolution", path: "#" }
    ]
  };

  const socialLinks = [
    { icon: "Facebook", url: "#", label: "Facebook" },
    { icon: "Twitter", url: "#", label: "Twitter" },
    { icon: "Instagram", url: "#", label: "Instagram" },
    { icon: "Linkedin", url: "#", label: "LinkedIn" }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link to="/landing-page" className="inline-flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-primary to-secondary">
                <Icon name="Hammer" size={24} color="#FFFFFF" />
              </div>
              <span className="font-heading font-bold text-xl text-foreground">Kibaru</span>
            </Link>
            
            <p className="text-sm md:text-base text-muted-foreground mb-6 max-w-md">
              Connecting households with verified skilled artisans in Machakos County. Find trusted professionals for all your home service needs.
            </p>

            <div className="flex items-center gap-4">
              {socialLinks?.map((social) => (
                <a
                  key={social?.label}
                  href={social?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                  aria-label={social?.label}
                >
                  <Icon name={social?.icon} size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base md:text-lg text-foreground mb-4">
              Platform
            </h3>
            <ul className="space-y-3">
              {footerLinks?.platform?.map((link) => (
                <li key={link?.label}>
                  <Link
                    to={link?.path}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base md:text-lg text-foreground mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              {footerLinks?.support?.map((link) => (
                <li key={link?.label}>
                  <a
                    href={link?.path}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link?.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-base md:text-lg text-foreground mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks?.legal?.map((link) => (
                <li key={link?.label}>
                  <a
                    href={link?.path}
                    className="text-sm md:text-base text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link?.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground font-caption text-center md:text-left">
              &copy; {currentYear} Kibaru. All rights reserved. Serving Machakos County, Kenya.
            </p>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Icon name="MapPin" size={16} color="var(--color-primary)" />
                <span className="text-sm text-muted-foreground">Machakos County</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Phone" size={16} color="var(--color-primary)" />
                <span className="text-sm text-muted-foreground">+254 700 000 000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default memo(FooterSection);