export interface WorkingHours {
  start: string;
  end: string;
  breakStart?: string;
  breakEnd?: string;
}

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  avatar: string;
  phone?: string;
  bio?: string;
  services: string[];
  workingHours?: WorkingHours;
  rating?: number;
}

export interface Salon {
  id: string;
  salonName: string;
  rating: number;
  avatar: string;
  location: string;
  address: string;
  phone: string;
  barbers: Barber[];
  reviewCount?: number;
  image?: string;
}

export interface Appointment {
  id: string;
  barberId: string;
  salonId: string;
  barberName: string;
  salonName: string;
  customerName: string;
  customerPhone: string;
  serviceType: string;
  date: string;
  time: string;
  duration: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
  notes?: string;
}

export interface SearchFilters {
  query: string;
  location: string;
  selectedFilter?: string;
}
