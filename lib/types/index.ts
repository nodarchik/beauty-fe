// Tenant Types
export interface TenantTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface TenantContact {
  phone: string;
  email: string;
  address: string;
  city: string;
  country: string;
}

export interface TenantSocial {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  tiktok?: string;
}

export interface TenantHours {
  [key: string]: string;
}

export interface Tenant {
  id: string;
  name: string;
  logo: string;
  description: string;
  theme: TenantTheme;
  contact: TenantContact;
  social: TenantSocial;
  businessHours: TenantHours;
}

// Service Types
export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number;
  currency: string;
  category: string;
  image?: string;
}

// Staff Types
export interface StaffMember {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  photo: string;
  specialization: string;
  bio: string;
  experience: number; // years
  social?: TenantSocial;
  services: string[]; // service IDs
}

// Booking Types
export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface Booking {
  id?: string;
  tenantId: string;
  serviceId: string;
  staffId: string | null;
  date: string;
  time: string;
  customer: BookingFormData;
  status?: 'pending' | 'confirmed' | 'cancelled';
  createdAt?: string;
}

// Gallery Types
export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
  thumbnail?: string;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  customerName: string;
  customerPhoto?: string;
  rating: number;
  comment: string;
  date: string;
  service?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

// Context Types
export interface TenantContextType {
  tenant: Tenant | null;
  loading: boolean;
  error: string | null;
  setTenantId: (id: string) => void;
}

export interface BookingContextType {
  currentStep: number;
  selectedService: Service | null;
  selectedStaff: StaffMember | null;
  selectedDate: string | null;
  selectedTime: string | null;
  formData: BookingFormData | null;
  setStep: (step: number) => void;
  selectService: (service: Service) => void;
  selectStaff: (staff: StaffMember | null) => void;
  selectDateTime: (date: string, time: string) => void;
  setFormData: (data: BookingFormData) => void;
  resetBooking: () => void;
}


