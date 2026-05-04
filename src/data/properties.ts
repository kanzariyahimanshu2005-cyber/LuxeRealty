export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  image: string;
  images?: string[];
  videoUrl?: string;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Luxury Villa',
    price: 210000000,
    location: 'Mumbai, India',
    type: 'Villa',
    bedrooms: 5,
    bathrooms: 4,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1613977252367-a8fe013bb43c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxury-home-with-a-pool-and-palm-trees-4414-large.mp4'
  },
  {
    id: '2',
    title: 'Penthouse Apartment',
    price: 151200000,
    location: 'Mumbai, India',
    type: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512918766775-d56aacc59016?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-interior-design-4261-large.mp4'
  },
  {
    id: '3',
    title: 'Royal Heritage Mansion',
    price: 450000000,
    location: 'Jaipur, Rajasthan',
    type: 'Mansion',
    bedrooms: 8,
    bathrooms: 10,
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '4',
    title: 'Azure Coastal Estate',
    price: 320000000,
    location: 'Anjuna, Goa',
    type: 'Villa',
    bedrooms: 6,
    bathrooms: 7,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '5',
    title: 'Silicon Valley Penthouse',
    price: 185000000,
    location: 'Indiranagar, Bangalore',
    type: 'Penthouse',
    bedrooms: 4,
    bathrooms: 5,
    image: 'https://images.unsplash.com/photo-1502672023488-70e25813efdf?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1502672023488-70e25813efdf?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '6',
    title: 'Himalayan Zen Retreat',
    price: 125000000,
    location: 'Rishikesh, Uttarakhand',
    type: 'Villa',
    bedrooms: 4,
    bathrooms: 4,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fee74a62?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fee74a62?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '7',
    title: 'Skyline Duplex',
    price: 280000000,
    location: 'Chanakyapuri, New Delhi',
    type: 'Apartment',
    bedrooms: 5,
    bathrooms: 6,
    image: 'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '8',
    title: 'Infinity Sea View Suite',
    price: 550000000,
    location: 'Worli, Mumbai',
    type: 'Penthouse',
    bedrooms: 5,
    bathrooms: 5,
    image: 'https://images.unsplash.com/photo-1512915922686-57c11ff9b6b9?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1512915922686-57c11ff9b6b9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1531971589569-0d93a595c891?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '9',
    title: 'Oasis Garden Villa',
    price: 240000000,
    location: 'Jubilee Hills, Hyderabad',
    type: 'Villa',
    bedrooms: 6,
    bathrooms: 6,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '10',
    title: 'Colonial Era Bungalow',
    price: 380000000,
    location: 'Alipore, Kolkata',
    type: 'Mansion',
    bedrooms: 7,
    bathrooms: 5,
    image: 'https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1505843513577-22bb7d21ef45?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '11',
    title: 'Smart Tech Loft',
    price: 95000000,
    location: 'Koregaon Park, Pune',
    type: 'Apartment',
    bedrooms: 3,
    bathrooms: 3,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: '12',
    title: 'Private Vineyard Estate',
    price: 215000000,
    location: 'Nashik, Maharashtra',
    type: 'Villa',
    bedrooms: 5,
    bathrooms: 5,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1531971589569-0d93a595c891?auto=format&fit=crop&q=80&w=800'
    ]
  }
];
