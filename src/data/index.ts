export interface Destination {
  id: number;
  name: string;
  country: string;
  image: string;
  tagline: string;
  badge?: string;
}

export interface Package {
  id: number;
  name: string;
  destination: string;
  country: string;
  image: string;
  duration: string;
  price: string;
  originalPrice?: string;
  category: string;
  highlights: string[];
  rating: number;
  reviews: number;
  badge?: string;
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  features: string[];
  color: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  social: { linkedin?: string; instagram?: string; twitter?: string };
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  avatar: string;
  quote: string;
  rating: number;
  trip: string;
}

export const destinations: Destination[] = [
  {
    id: 1,
    name: 'Santorini',
    country: 'Greece',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=800',
    tagline: 'Where cliffs meet sapphire seas',
    badge: 'Trending',
  },
  {
    id: 2,
    name: 'Leh Ladakh',
    country: 'India',
    image: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800',
    tagline: 'Silence above the clouds',
    badge: 'Hidden Gem',
  },
  {
    id: 3,
    name: 'Kyoto',
    country: 'Japan',
    image: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=800',
    tagline: 'Ancient soul, eternal beauty',
  },
  {
    id: 4,
    name: 'Patagonia',
    country: 'Argentina',
    image: 'https://images.pexels.com/photos/2440021/pexels-photo-2440021.jpeg?auto=compress&cs=tinysrgb&w=800',
    tagline: 'Where the wind writes poetry',
    badge: 'Adventure',
  },
  {
    id: 5,
    name: 'Maldives',
    country: 'South Asia',
    image: 'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=800',
    tagline: 'Floating between sky and sea',
    badge: 'Luxury',
  },
  {
    id: 6,
    name: 'Banff',
    country: 'Canada',
    image: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800',
    tagline: 'Nature painted in perfection',
  },
];

export const packages: Package[] = [
  {
    id: 1,
    name: 'Aegean Dream Escape',
    destination: 'Santorini',
    country: 'Greece',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '7 Days / 6 Nights',
    price: '₹1,89,000',
    originalPrice: '₹2,20,000',
    category: 'Luxury',
    highlights: ['Private villa stay', 'Sunset yacht cruise', 'Wine tasting tour', 'Oia cliffside walk'],
    rating: 4.9,
    reviews: 234,
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Himalayan Soul Quest',
    destination: 'Leh Ladakh',
    country: 'India',
    image: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '10 Days / 9 Nights',
    price: '₹75,000',
    originalPrice: '₹95,000',
    category: 'Adventure',
    highlights: ['Pangong Lake visit', 'Monastery trails', 'Magnetic Hill', 'Nubra Valley camel ride'],
    rating: 4.8,
    reviews: 187,
    badge: 'Top Rated',
  },
  {
    id: 3,
    name: 'Cherry Blossom Serenity',
    destination: 'Kyoto',
    country: 'Japan',
    image: 'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '8 Days / 7 Nights',
    price: '₹2,15,000',
    category: 'Cultural',
    highlights: ['Geisha district walk', 'Tea ceremony', 'Bamboo forest', 'Nishiki market tour'],
    rating: 4.9,
    reviews: 312,
  },
  {
    id: 4,
    name: 'Patagonia Wilderness Trek',
    destination: 'Patagonia',
    country: 'Argentina',
    image: 'https://images.pexels.com/photos/2440021/pexels-photo-2440021.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '12 Days / 11 Nights',
    price: '₹3,40,000',
    category: 'Adventure',
    highlights: ['Torres del Paine', 'Glacier trekking', 'Condor watching', 'Wild camping'],
    rating: 4.7,
    reviews: 98,
    badge: 'Extreme',
  },
  {
    id: 5,
    name: 'Maldives Infinity Retreat',
    destination: 'Maldives',
    country: 'South Asia',
    image: 'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '6 Days / 5 Nights',
    price: '₹2,90,000',
    originalPrice: '₹3,50,000',
    category: 'Luxury',
    highlights: ['Overwater villa', 'Snorkeling reef', 'Sunset cruise', 'Private beach dinner'],
    rating: 5.0,
    reviews: 445,
    badge: 'Premium',
  },
  {
    id: 6,
    name: 'Canadian Rockies Odyssey',
    destination: 'Banff',
    country: 'Canada',
    image: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800',
    duration: '9 Days / 8 Nights',
    price: '₹2,50,000',
    category: 'Nature',
    highlights: ['Lake Louise hike', 'Icefields Parkway drive', 'Wildlife safari', 'Hot springs'],
    rating: 4.8,
    reviews: 156,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Arjun Mehta',
    location: 'Mumbai, India',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: 'TripNoise turned our Ladakh dream into the most cinematic reality. Every detail was flawless. The silence up there truly speaks volumes.',
    rating: 5,
    trip: 'Himalayan Soul Quest',
  },
  {
    id: 2,
    name: 'Sofia Andreou',
    location: 'Athens, Greece',
    avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: 'Santorini with TripNoise was pure magic. The private villa, the yacht at sunset — I never felt more alive. Worth every rupee.',
    rating: 5,
    trip: 'Aegean Dream Escape',
  },
  {
    id: 3,
    name: 'Riya Desai',
    location: 'Bangalore, India',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: 'The Maldives package was beyond luxury. TripNoise handled everything — no stress, just perfection. Already booking my next trip.',
    rating: 5,
    trip: 'Maldives Infinity Retreat',
  },
  {
    id: 4,
    name: 'Kai Tanaka',
    location: 'Tokyo, Japan',
    avatar: 'https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=200',
    quote: 'The Kyoto package felt authentically Japanese. As someone who lives here, I was impressed by how thoughtfully it was curated.',
    rating: 5,
    trip: 'Cherry Blossom Serenity',
  },
];

export const team: TeamMember[] = [
  {
    id: 1,
    name: 'Vikram Nair',
    role: 'Founder & CEO',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Former mountaineer turned travel visionary. Vikram has explored 70+ countries and believes every journey should leave a permanent mark on your soul.',
    social: { linkedin: '#', instagram: '#', twitter: '#' },
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Head of Experiences',
    image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Priya curates every detail of our premium journeys. With a background in luxury hospitality, she ensures nothing is left to chance.',
    social: { linkedin: '#', instagram: '#' },
  },
  {
    id: 3,
    name: 'Alex Rivera',
    role: 'Adventure Lead',
    image: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Alex has trekked every trail from Patagonia to the Himalayas. He designs adventure trips that push boundaries while keeping you safe.',
    social: { linkedin: '#', instagram: '#', twitter: '#' },
  },
  {
    id: 4,
    name: 'Meera Iyer',
    role: 'Corporate Travel Director',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Meera manages enterprise travel programs for Fortune 500 companies. Her precision and attention to detail are unmatched.',
    social: { linkedin: '#', twitter: '#' },
  },
];
