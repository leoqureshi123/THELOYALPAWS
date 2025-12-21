import { PortfolioCard } from '@/components/PortfolioCard';

// Import portfolio images
import portfolio1 from '@/assets/Port (1).png';
import portfolio2 from '@/assets/Port (2).png';
import portfolio3 from '@/assets/Port (3).png';
import portfolio4 from '@/assets/Port (4).png';
import portfolio5 from '@/assets/Port (5).png';
import portfolio6 from '@/assets/Port (6).png';

const portfolioItems = [
  {
    image: portfolio1,
    title: 'Professional Dog Photography',
    category: 'Studio Session',
  },
  {
    image: portfolio2,
    title: 'Puppy Birthday Celebrations',
    category: 'Events',
  },
  {
    image: portfolio3,
    title: 'Adventure Companions',
    category: 'Outdoor',
  },
  {
    image: portfolio4,
    title: 'Agility Training Champions',
    category: 'Sports',
  },
  {
    image: portfolio5,
    title: 'Family Moments',
    category: 'Lifestyle',
  },
  {
    image: portfolio6,
    title: 'Beach Day Fun',
    category: 'Adventure',
  },
];

export const PortfolioSection = () => {
  return (
    <section id="portfolio" className="paw-section bg-muted/30">
      <div className="paw-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="paw-gradient-text">Portfolio</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Capturing precious moments with our furry friends - browse our gallery of happy dogs and their families
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PortfolioCard {...item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
