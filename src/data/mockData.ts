export type Category = 'Services' | 'Construction' | 'Electrician' | 'Mechanic' | 'Producer';

export interface Business {
  id: string;
  name: string;
  category: Category;
  region: string;
  city: string;
  slug: string;
  address: string;
  phone: string;
  shortDescription: string;
  lat: number;
  lng: number;
  
  // Paid / Extended Profile
  isPaid: boolean;
  website?: string;
  email?: string;
  gallery?: string[];
  servicesList?: string[];
  openingHours?: { [key: string]: string };
  isOpenNow?: boolean;
  weekendAvailability?: boolean;
  pricing?: '$' | '$$' | '$$$';
  
  // Profile Completion
  completionPercentage: number;
}

export const mockBusinesses: Business[] = [
  {
    id: '1',
    name: 'Joseph Electric',
    category: 'Electrician',
    region: 'kosicky-kraj',
    city: 'trebisov',
    slug: 'joseph-electric',
    address: 'M. R. Stefanika 123, Trebisov',
    phone: '+421 900 123 456',
    shortDescription: 'Reliable local electrician for residential and commercial needs.',
    lat: 48.6286,
    lng: 21.7195,
    isPaid: true,
    website: 'https://example.com/joseph-electric',
    email: 'contact@josephelectric.sk',
    gallery: [
      'https://picsum.photos/seed/electric1/400/300',
      'https://picsum.photos/seed/electric2/400/300'
    ],
    servicesList: ['Wiring', 'Panel Upgrades', 'Lighting Installation', 'Emergency Repairs'],
    openingHours: {
      Monday: '08:00 - 17:00',
      Tuesday: '08:00 - 17:00',
      Wednesday: '08:00 - 17:00',
      Thursday: '08:00 - 17:00',
      Friday: '08:00 - 17:00',
      Saturday: 'Closed',
      Sunday: 'Closed'
    },
    isOpenNow: true,
    weekendAvailability: false,
    pricing: '$$',
    completionPercentage: 100,
  },
  {
    id: '2',
    name: 'Bratislava Auto Fix',
    category: 'Mechanic',
    region: 'bratislavsky-kraj',
    city: 'bratislava',
    slug: 'bratislava-auto-fix',
    address: 'Vajnorska 100, Bratislava',
    phone: '+421 911 987 654',
    shortDescription: 'Expert auto repair and maintenance services.',
    lat: 48.1656,
    lng: 17.1384,
    isPaid: false,
    completionPercentage: 79,
    pricing: '$$$',
    isOpenNow: false,
    weekendAvailability: true,
  },
  {
    id: '3',
    name: 'Tatry Woodworks',
    category: 'Producer',
    region: 'presovsky-kraj',
    city: 'poprad',
    slug: 'tatry-woodworks',
    address: 'Hlavna 45, Poprad',
    phone: '+421 944 555 666',
    shortDescription: 'Handcrafted wooden furniture and decor from the High Tatras.',
    lat: 49.0526,
    lng: 20.2971,
    isPaid: true,
    website: 'https://example.com/tatry-wood',
    email: 'hello@tatrywood.sk',
    gallery: [
      'https://picsum.photos/seed/wood1/400/300',
      'https://picsum.photos/seed/wood2/400/300'
    ],
    servicesList: ['Custom Furniture', 'Wood Carving', 'Restoration'],
    openingHours: {
      Monday: '09:00 - 18:00',
      Tuesday: '09:00 - 18:00',
      Wednesday: '09:00 - 18:00',
      Thursday: '09:00 - 18:00',
      Friday: '09:00 - 18:00',
      Saturday: '10:00 - 14:00',
      Sunday: 'Closed'
    },
    isOpenNow: true,
    weekendAvailability: true,
    pricing: '$$',
    completionPercentage: 100,
  },
  {
    id: '4',
    name: 'Kosice Builders',
    category: 'Construction',
    region: 'kosicky-kraj',
    city: 'kosice',
    slug: 'kosice-builders',
    address: 'Moldavska cesta 10, Kosice',
    phone: '+421 905 111 222',
    shortDescription: 'Full-service construction and renovation company.',
    lat: 48.7065,
    lng: 21.2450,
    isPaid: false,
    completionPercentage: 65,
    pricing: '$$$',
    isOpenNow: true,
    weekendAvailability: false,
  },
  {
    id: '5',
    name: 'Zilina Cleaning Pros',
    category: 'Services',
    region: 'zilinsky-kraj',
    city: 'zilina',
    slug: 'zilina-cleaning-pros',
    address: 'Narodna 15, Zilina',
    phone: '+421 908 333 444',
    shortDescription: 'Professional home and office cleaning services.',
    lat: 49.2231,
    lng: 18.7394,
    isPaid: true,
    website: 'https://example.com/zilina-cleaning',
    email: 'info@zilinacleaning.sk',
    servicesList: ['Deep Cleaning', 'Office Cleaning', 'Move-in/Move-out'],
    openingHours: {
      Monday: '07:00 - 19:00',
      Tuesday: '07:00 - 19:00',
      Wednesday: '07:00 - 19:00',
      Thursday: '07:00 - 19:00',
      Friday: '07:00 - 19:00',
      Saturday: '08:00 - 12:00',
      Sunday: 'Closed'
    },
    isOpenNow: true,
    weekendAvailability: true,
    pricing: '$',
    completionPercentage: 100,
  },
  {
    id: '6',
    name: 'Trnava Tech Solutions',
    category: 'Services',
    region: 'trnavsky-kraj',
    city: 'trnava',
    slug: 'trnava-tech-solutions',
    address: 'Stefanikova 20, Trnava',
    phone: '+421 901 222 333',
    shortDescription: 'IT support and network installation for local businesses.',
    lat: 48.3774,
    lng: 17.5872,
    isPaid: false,
    completionPercentage: 50,
    pricing: '$$',
    isOpenNow: true,
    weekendAvailability: false,
  },
  {
    id: '7',
    name: 'Banska Bystrica Plumbers',
    category: 'Construction',
    region: 'banskobystricky-kraj',
    city: 'banska-bystrica',
    slug: 'bb-plumbers',
    address: 'Dolna 5, Banska Bystrica',
    phone: '+421 902 444 555',
    shortDescription: 'Emergency plumbing and pipe repair services.',
    lat: 48.7363,
    lng: 19.1462,
    isPaid: true,
    website: 'https://example.com/bb-plumbers',
    email: 'help@bbplumbers.sk',
    servicesList: ['Leak Repair', 'Pipe Installation', 'Drain Cleaning'],
    openingHours: {
      Monday: 'Open 24/7',
      Tuesday: 'Open 24/7',
      Wednesday: 'Open 24/7',
      Thursday: 'Open 24/7',
      Friday: 'Open 24/7',
      Saturday: 'Open 24/7',
      Sunday: 'Open 24/7'
    },
    isOpenNow: true,
    weekendAvailability: true,
    pricing: '$$$',
    completionPercentage: 100,
  },
  {
    id: '8',
    name: 'Nitra Farm Fresh',
    category: 'Producer',
    region: 'nitriansky-kraj',
    city: 'nitra',
    slug: 'nitra-farm-fresh',
    address: 'Farska 12, Nitra',
    phone: '+421 903 666 777',
    shortDescription: 'Locally grown organic vegetables and fruits.',
    lat: 48.3061,
    lng: 18.0830,
    isPaid: false,
    completionPercentage: 60,
    pricing: '$',
    isOpenNow: false,
    weekendAvailability: true,
  }
];
