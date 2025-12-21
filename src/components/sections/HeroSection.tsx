import { Button } from '@/components/ui/button';
import { ArrowRight, PawPrint } from 'lucide-react';
import heroDog from '@/assets/banners/HeroBg.png';

export const HeroSection = () => {
  const scrollToBreeds = () => {
    document.querySelector('#breeds')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroDog}
          alt="Happy dog running in a field"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="paw-container relative z-10">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 animate-fade-in">
            <PawPrint className="w-4 h-4" />
            <span className="text-sm font-medium">Your Trusted Dog Companion</span>
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-slide-up">
            Find Your Perfect{' '}
            <span className="paw-gradient-text">Furry Friend</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Discover amazing dog breeds, learn about their unique personalities, and find the loyal companion that matches your lifestyle.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button variant="hero" size="xl" onClick={scrollToBreeds}>
              Explore Breeds
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="xl" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Contact Us
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div>
              <p className="font-display text-3xl font-bold text-primary">10+</p>
              <p className="text-muted-foreground text-sm">Dog Breeds</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-primary">500+</p>
              <p className="text-muted-foreground text-sm">Happy Families</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-primary">5★</p>
              <p className="text-muted-foreground text-sm">Customer Rating</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};
