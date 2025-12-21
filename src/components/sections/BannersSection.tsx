import { Banner } from '@/components/Banner';

// Import banner images
import banner1 from '@/assets/banners/Banner1 (1).jpeg';
import banner2 from '@/assets/banners/Banner1 (2).jpeg';
import banner3 from '@/assets/banners/Banner1 (1).png';
import banner4 from '@/assets/banners/Banner1 (2).png';

const bannerData = [
  {
    title: 'Family Friendly Dogs',
    subtitle: 'Find the perfect four-legged friend for your family. Our dogs are raised with love and care to become your most loyal companion.',
    image: banner1,
    ctaText: 'Learn More',
    reverse: false,
  },
  {
    title: 'Premium Grooming',
    subtitle: 'Keep your furry friend looking their best with our professional grooming services. From baths to haircuts, we do it all!',
    image: banner2,
    ctaText: 'Book Now',
    reverse: true,
  },
  {
    title: 'Expert Training',
    subtitle: 'Our certified trainers will help your dog learn essential commands and behaviors. From puppies to adults, we train them all.',
    image: banner3,
    ctaText: 'Start Training',
    reverse: false,
  },
  {
    title: 'Adorable Puppies',
    subtitle: 'Looking for a puppy? Browse our selection of healthy, vaccinated puppies ready to find their forever homes.',
    image: banner4,
    ctaText: 'View Puppies',
    reverse: true,
  },
];

export const BannersSection = () => {
  return (
    <section className="paw-section">
      <div className="paw-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Choose <span className="paw-gradient-text">Loyal Paws</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We offer comprehensive services to ensure your furry friend lives their best life
          </p>
        </div>

        {/* Banners */}
        <div className="space-y-20">
          {bannerData.map((banner, index) => (
            <div
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Banner {...banner} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
