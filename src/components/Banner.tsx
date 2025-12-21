import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface BannerProps {
  title: string;
  subtitle: string;
  image: string;
  ctaText?: string;
  reverse?: boolean;
}

export const Banner = ({ title, subtitle, image, ctaText = 'Learn More', reverse = false }: BannerProps) => {
  return (
    <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 lg:gap-12`}>
      <div className="flex-1 w-full">
        <div className="relative rounded-3xl overflow-hidden shadow-card">
          <img
            src={image}
            alt={title}
            className="w-full h-64 lg:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
        </div>
      </div>
      
      <div className="flex-1 text-center lg:text-left">
        <h3 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
          {title}
        </h3>
        <p className="text-muted-foreground text-lg mb-6 max-w-md mx-auto lg:mx-0">
          {subtitle}
        </p>
        <Button variant="outline" className="group">
          {ctaText}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
};
