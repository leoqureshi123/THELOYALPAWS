import { Dog } from '@/data/dogs';
import { Badge } from '@/components/ui/badge';
import { MapPin, Heart } from 'lucide-react';
import { useState } from 'react';

interface DogCardProps {
  dog: Dog;
}

export const DogCard = ({ dog }: DogCardProps) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="paw-card group cursor-pointer">
      <div className="relative overflow-hidden">
        <img
          src={dog.image}
          alt={dog.name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Like button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <Heart
            className={`w-5 h-5 transition-colors duration-300 ${
              isLiked ? 'fill-primary text-primary' : 'text-muted-foreground'
            }`}
          />
        </button>

        {/* Size badge */}
        <Badge
          variant="secondary"
          className="absolute top-4 left-4 bg-card/80 backdrop-blur-sm capitalize"
        >
          {dog.size}
        </Badge>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
            {dog.name}
          </h3>
        </div>

        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span>{dog.origin}</span>
        </div>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {dog.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {dog.temperament.map((trait) => (
            <Badge
              key={trait}
              variant="outline"
              className="text-xs border-primary/30 text-primary bg-primary/5"
            >
              {trait}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};
