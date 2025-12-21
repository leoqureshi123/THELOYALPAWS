import { useState } from 'react';
import { DogCard } from '@/components/DogCard';
import { FilterButton } from '@/components/FilterButton';
import { dogBreeds, breedCategories, BreedCategory, Dog } from '@/data/dogs';

// Import all dog images
import germanShepherd from '@/assets/dogs/german-shepherd.jpg';
import siberianHusky from '@/assets/dogs/siberian-husky.jpg';
import rottweiler from '@/assets/dogs/rottweiler.jpg';
import shihTzu from '@/assets/dogs/shih-tzu.jpg';
import goldenRetriever from '@/assets/dogs/golden-retriever.jpg';
import americanBully from '@/assets/dogs/american-bully.jpg';
import dogoArgentino from '@/assets/dogs/dogo-argentino.jpg';
import caneCorso from '@/assets/dogs/cane-corso.jpg';
import pitbull from '@/assets/dogs/pitbull.jpg';
import labradorRetriever from '@/assets/dogs/labrador-retriever.jpg';

const dogImages: Record<string, string> = {
  'german-shepherd': germanShepherd,
  'siberian-husky': siberianHusky,
  'rottweiler': rottweiler,
  'shih-tzu': shihTzu,
  'golden-retriever': goldenRetriever,
  'american-bully': americanBully,
  'dogo-argentino': dogoArgentino,
  'cane-corso': caneCorso,
  'pitbull': pitbull,
  'labrador-retriever': labradorRetriever,
};

export const BreedsSection = () => {
  const [activeFilter, setActiveFilter] = useState<BreedCategory>('All');

  const filteredBreeds = dogBreeds.filter((dog) => {
    if (activeFilter === 'All') return true;
    return dog.size === activeFilter.toLowerCase();
  });

  const dogsWithImages: Dog[] = filteredBreeds.map((dog) => ({
    ...dog,
    image: dogImages[dog.id] || '',
  }));

  return (
    <section id="breeds" className="paw-section bg-muted/30">
      <div className="paw-container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Explore Our <span className="paw-gradient-text">Dog Breeds</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the perfect companion for your family from our collection of beautiful dog breeds
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {breedCategories.map((category) => (
            <FilterButton
              key={category}
              label={category}
              isActive={activeFilter === category}
              onClick={() => setActiveFilter(category)}
            />
          ))}
        </div>

        {/* Dogs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {dogsWithImages.map((dog, index) => (
            <div
              key={dog.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <DogCard dog={dog} />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredBreeds.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No breeds found for this category</p>
          </div>
        )}
      </div>
    </section>
  );
};
