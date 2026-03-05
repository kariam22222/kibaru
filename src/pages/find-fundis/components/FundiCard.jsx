import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FundiCard = ({ fundi, onBook, onViewProfile }) => {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full group">
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <Image
          src={fundi.image}
          alt={`Profile photo of ${fundi.name}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
          <Icon name="Star" size={14} color="var(--color-warning)" className="fill-current" />
          <span className="text-sm font-data font-bold">{fundi.rating}</span>
          <span className="text-xs text-muted-foreground">({fundi.reviews})</span>
        </div>
        {fundi.verified && (
          <div className="absolute top-4 right-4 bg-success text-success-foreground w-8 h-8 rounded-full flex items-center justify-center shadow-lg" title="Verified Fundi">
            <Icon name="ShieldCheck" size={18} />
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-heading font-bold text-lg text-foreground line-clamp-1">{fundi.name}</h3>
              <p className="text-primary font-medium text-sm">{fundi.category}</p>
            </div>
            <div className="text-right">
              <span className="block font-data font-bold text-foreground">{fundi.price}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-muted-foreground text-sm font-caption">
            <Icon name="MapPin" size={14} />
            <span className="line-clamp-1">{fundi.location}</span>
          </div>
        </div>

        <div className="mb-6 flex-1">
          <p className="text-xs text-muted-foreground font-caption mb-2 uppercase tracking-wider font-semibold">Top Skills</p>
          <div className="flex flex-wrap gap-2">
            {fundi.skills.map(skill => (
              <span key={skill} className="px-2.5 py-1 bg-muted text-muted-foreground rounded-md text-xs font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-auto pt-4 border-t border-border">
          <Button variant="outline" size="sm" fullWidth onClick={() => onViewProfile(fundi.id)}>
            View Profile
          </Button>
          <Button variant="default" size="sm" fullWidth onClick={() => onBook(fundi.id)}>
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(FundiCard);
