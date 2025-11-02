import {
  Tenant,
  Service,
  StaffMember,
  GalleryImage,
  Testimonial,
  TimeSlot,
} from '../types';

// Mock Tenant Data
export const mockTenant: Tenant = {
  id: 'default-salon',
  name: 'Elegance Beauty Salon',
  logo: '/images/logo.png',
  description: 'Your trusted beauty salon for all your beauty needs',
  theme: {
    primary: '#E91E63',
    secondary: '#9C27B0',
    accent: '#FF4081',
    background: '#FFFFFF',
    text: '#333333',
  },
  contact: {
    phone: '+995 555 123 456',
    email: 'info@elegance-salon.com',
    address: '123 Beauty Street',
    city: 'Tbilisi',
    country: 'Georgia',
  },
  social: {
    facebook: 'https://facebook.com/elegancesalon',
    instagram: 'https://instagram.com/elegancesalon',
    twitter: 'https://twitter.com/elegancesalon',
  },
  businessHours: {
    monday: '09:00 - 20:00',
    tuesday: '09:00 - 20:00',
    wednesday: '09:00 - 20:00',
    thursday: '09:00 - 20:00',
    friday: '09:00 - 20:00',
    saturday: '10:00 - 18:00',
    sunday: 'Closed',
  },
};

// Mock Services Data
export const mockServices: Service[] = [
  {
    id: 'service-1',
    name: 'Women\'s Haircut',
    description: 'Professional haircut with styling consultation',
    duration: 60,
    price: 50,
    currency: 'GEL',
    category: 'haircuts',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop',
  },
  {
    id: 'service-2',
    name: 'Men\'s Haircut',
    description: 'Classic or modern men\'s haircut',
    duration: 45,
    price: 35,
    currency: 'GEL',
    category: 'haircuts',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&h=600&fit=crop',
  },
  {
    id: 'service-3',
    name: 'Hair Coloring',
    description: 'Full hair coloring with premium products',
    duration: 120,
    price: 100,
    currency: 'GEL',
    category: 'haircuts',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=600&fit=crop',
  },
  {
    id: 'service-4',
    name: 'Manicure',
    description: 'Classic manicure with nail polish',
    duration: 45,
    price: 30,
    currency: 'GEL',
    category: 'nails',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=600&fit=crop',
  },
  {
    id: 'service-5',
    name: 'Gel Nails',
    description: 'Long-lasting gel nail polish application',
    duration: 60,
    price: 45,
    currency: 'GEL',
    category: 'nails',
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&h=600&fit=crop',
  },
  {
    id: 'service-6',
    name: 'Pedicure',
    description: 'Relaxing pedicure treatment',
    duration: 60,
    price: 40,
    currency: 'GEL',
    category: 'nails',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=800&h=600&fit=crop',
  },
  {
    id: 'service-7',
    name: 'Evening Makeup',
    description: 'Professional makeup for special occasions',
    duration: 90,
    price: 80,
    currency: 'GEL',
    category: 'makeup',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=600&fit=crop',
  },
  {
    id: 'service-8',
    name: 'Facial Treatment',
    description: 'Deep cleansing and hydrating facial',
    duration: 75,
    price: 70,
    currency: 'GEL',
    category: 'skincare',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=600&fit=crop',
  },
];

// Mock Staff Data
export const mockStaff: StaffMember[] = [
  {
    id: 'staff-1',
    firstName: 'Anna',
    lastName: 'Beridze',
    fullName: 'Anna Beridze',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    specialization: 'Hair Stylist',
    bio: 'Experienced hair stylist with 8 years of expertise in modern cuts and coloring techniques.',
    experience: 8,
    services: ['service-1', 'service-2', 'service-3'],
    social: {
      instagram: 'https://instagram.com/anna.stylist',
    },
  },
  {
    id: 'staff-2',
    firstName: 'Mariam',
    lastName: 'Gelashvili',
    fullName: 'Mariam Gelashvili',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    specialization: 'Nail Technician',
    bio: 'Certified nail technician specializing in gel nails and nail art.',
    experience: 5,
    services: ['service-4', 'service-5', 'service-6'],
    social: {
      instagram: 'https://instagram.com/mariam.nails',
    },
  },
  {
    id: 'staff-3',
    firstName: 'Nino',
    lastName: 'Chavchavadze',
    fullName: 'Nino Chavchavadze',
    photo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=400&fit=crop',
    specialization: 'Makeup Artist',
    bio: 'Professional makeup artist with expertise in bridal and evening makeup.',
    experience: 6,
    services: ['service-7'],
    social: {
      instagram: 'https://instagram.com/nino.makeup',
    },
  },
  {
    id: 'staff-4',
    firstName: 'Tamar',
    lastName: 'Kvirikashvili',
    fullName: 'Tamar Kvirikashvili',
    photo: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop',
    specialization: 'Esthetician',
    bio: 'Licensed esthetician specializing in facial treatments and skincare.',
    experience: 7,
    services: ['service-8'],
    social: {
      instagram: 'https://instagram.com/tamar.skincare',
    },
  },
];

// Mock Gallery Data
export const mockGallery: GalleryImage[] = [
  {
    id: 'gallery-1',
    url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&h=800&fit=crop',
    title: 'Modern Haircut',
    category: 'haircuts',
  },
  {
    id: 'gallery-2',
    url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&h=800&fit=crop',
    title: 'Hair Coloring',
    category: 'haircuts',
  },
  {
    id: 'gallery-3',
    url: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&h=800&fit=crop',
    title: 'Gel Nails Design',
    category: 'nails',
  },
  {
    id: 'gallery-4',
    url: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&h=800&fit=crop',
    title: 'French Manicure',
    category: 'nails',
  },
  {
    id: 'gallery-5',
    url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&h=800&fit=crop',
    title: 'Evening Makeup',
    category: 'makeup',
  },
  {
    id: 'gallery-6',
    url: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&h=600&fit=crop',
    title: 'Bridal Makeup',
    category: 'makeup',
  },
  {
    id: 'gallery-7',
    url: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&h=800&fit=crop',
    title: 'Facial Treatment',
    category: 'skincare',
  },
  {
    id: 'gallery-8',
    url: 'https://images.unsplash.com/photo-1596178060810-4dd9ae2b4a1f?w=800&h=800&fit=crop',
    title: 'Skincare Session',
    category: 'skincare',
  },
];

// Mock Testimonials Data
export const mockTestimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    customerName: 'Salome Janelidze',
    customerPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
    rating: 5,
    comment: 'Amazing service! Anna did a fantastic job with my hair. The salon is clean and the staff is very professional.',
    date: '2024-10-15',
    service: 'Women\'s Haircut',
  },
  {
    id: 'testimonial-2',
    customerName: 'Giorgi Maisuradze',
    customerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    rating: 5,
    comment: 'Best haircut I\'ve had in Tbilisi. Quick, professional, and exactly what I wanted.',
    date: '2024-10-20',
    service: 'Men\'s Haircut',
  },
  {
    id: 'testimonial-3',
    customerName: 'Ketevan Chikovani',
    customerPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    rating: 5,
    comment: 'Mariam is incredible! My gel nails lasted for weeks and looked perfect. Highly recommend!',
    date: '2024-10-22',
    service: 'Gel Nails',
  },
  {
    id: 'testimonial-4',
    customerName: 'Natia Gachechiladze',
    customerPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    rating: 5,
    comment: 'Nino did my wedding makeup and it was absolutely stunning. She\'s a true artist!',
    date: '2024-10-25',
    service: 'Evening Makeup',
  },
];

// Generate time slots for a given date based on service duration
export const generateTimeSlots = (date: string, duration: number = 30): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const startHour = 9;
  const endHour = 20;
  
  // Calculate interval based on duration (round to nearest 15 minutes)
  const interval = Math.max(15, Math.ceil(duration / 15) * 15);
  
  let currentTime = startHour * 60; // Convert to minutes
  const endTime = endHour * 60;
  
  // Skip lunch break (13:00 - 14:00)
  const lunchStart = 13 * 60;
  const lunchEnd = 14 * 60;
  
  while (currentTime < endTime) {
    // Skip lunch break
    if (currentTime >= lunchStart && currentTime < lunchEnd) {
      currentTime = lunchEnd;
      continue;
    }
    
    const hours = Math.floor(currentTime / 60);
    const minutes = currentTime % 60;
    const time = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    
    // Randomly mark some slots as unavailable for demo purposes (70% available)
    const available = Math.random() > 0.3;
    slots.push({ time, available });
    
    currentTime += interval;
  }
  
  return slots;
};

