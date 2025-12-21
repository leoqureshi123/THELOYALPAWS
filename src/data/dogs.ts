export interface Dog {
  id: string;
  name: string;
  origin: string;
  temperament: string[];
  size: 'small' | 'medium' | 'large';
  image: string;
  description: string;
}

export const dogBreeds: Dog[] = [
  {
    id: 'german-shepherd',
    name: 'German Shepherd',
    origin: 'Germany',
    temperament: ['Loyal', 'Intelligent', 'Confident'],
    size: 'large',
    image: '',
    description: 'Known for their intelligence and versatility, German Shepherds excel as working dogs and loyal family companions.',
  },
  {
    id: 'siberian-husky',
    name: 'Siberian Husky',
    origin: 'Siberia',
    temperament: ['Friendly', 'Energetic', 'Adventurous'],
    size: 'medium',
    image: '',
    description: 'Beautiful and athletic, Huskies are known for their striking blue eyes and thick double coat.',
  },
  {
    id: 'rottweiler',
    name: 'Rottweiler',
    origin: 'Germany',
    temperament: ['Confident', 'Protective', 'Calm'],
    size: 'large',
    image: '',
    description: 'Strong and devoted, Rottweilers are excellent guard dogs with a loving nature towards their family.',
  },
  {
    id: 'shih-tzu',
    name: 'Shih Tzu',
    origin: 'China',
    temperament: ['Affectionate', 'Playful', 'Gentle'],
    size: 'small',
    image: '',
    description: 'Originally bred for royalty, Shih Tzus are charming companion dogs with beautiful flowing coats.',
  },
  {
    id: 'golden-retriever',
    name: 'Golden Retriever',
    origin: 'Scotland',
    temperament: ['Friendly', 'Reliable', 'Trustworthy'],
    size: 'large',
    image: '',
    description: 'Americas favorite family dog, known for their gentle temperament and beautiful golden coat.',
  },
  {
    id: 'american-bully',
    name: 'American Bully',
    origin: 'United States',
    temperament: ['Gentle', 'Loving', 'Confident'],
    size: 'medium',
    image: '',
    description: 'Despite their muscular appearance, American Bullies are gentle giants with hearts of gold.',
  },
  {
    id: 'dogo-argentino',
    name: 'Dogo Argentino',
    origin: 'Argentina',
    temperament: ['Loyal', 'Courageous', 'Athletic'],
    size: 'large',
    image: '',
    description: 'Athletic and powerful, Dogo Argentinos are fearless hunters and devoted family protectors.',
  },
  {
    id: 'cane-corso',
    name: 'Cane Corso',
    origin: 'Italy',
    temperament: ['Intelligent', 'Protective', 'Majestic'],
    size: 'large',
    image: '',
    description: 'An ancient Italian breed, Cane Corsos are noble guardians with an imposing presence.',
  },
  {
    id: 'pitbull',
    name: 'Pitbull',
    origin: 'United States',
    temperament: ['Affectionate', 'Energetic', 'Loyal'],
    size: 'medium',
    image: '',
    description: 'Misunderstood but loving, Pitbulls are incredibly loyal and make wonderful family pets.',
  },
  {
    id: 'labrador-retriever',
    name: 'Labrador Retriever',
    origin: 'Canada',
    temperament: ['Friendly', 'Active', 'Outgoing'],
    size: 'large',
    image: '',
    description: 'The most popular dog breed worldwide, Labs are friendly, outgoing, and perfect for active families.',
  },
];

export const breedCategories = ['All', 'Small', 'Medium', 'Large'] as const;
export type BreedCategory = typeof breedCategories[number];
