import { create } from 'zustand';

export interface TimeSlot {
  time: string;
  available: boolean;
  price: number;
}

export interface Pitch {
  id: string;
  name: string;
  location: string;
  city: string;
  rating: number;
  reviews: number;
  image: string;
  amenities: string[];
  description: string;
  price: number;
  type: string;
}

export interface BookingDetails {
  pitchId: string;
  pitchName: string;
  date: Date | null;
  timeSlot: string | null;
  duration: number; // en horas
  price: number;
  paymentMethod: 'creditCard' | 'paypal' | null;
}

export interface Booking {
  id: string;
  pitchId: string;
  pitchName: string;
  date: string;
  timeSlot: string;
  duration: number;
  totalPrice: number;
  status: 'active' | 'completed' | 'cancelled';
  qrCode: string;
  createdAt: string;
}

interface AppStore {
  // Autenticación
  isAuthenticated: boolean;
  userEmail: string | null;
  setAuthenticated: (auth: boolean, email?: string) => void;
  
  // Navegación onboarding
  hasCompletedOnboarding: boolean;
  setOnboardingComplete: (complete: boolean) => void;
  
  // Booking actual
  currentBooking: BookingDetails;
  setCurrentBooking: (booking: Partial<BookingDetails>) => void;
  resetBooking: () => void;
  
  // Mis reservas
  myBookings: Booking[];
  addBooking: (booking: Booking) => void;
  
  // UI state
  activeTab: 'home' | 'my-bookings';
  setActiveTab: (tab: 'home' | 'my-bookings') => void;
}

const initialBooking: BookingDetails = {
  pitchId: '',
  pitchName: '',
  date: null,
  timeSlot: null,
  duration: 1,
  price: 0,
  paymentMethod: null,
};

export const useAppStore = create<AppStore>((set) => ({
  isAuthenticated: false,
  userEmail: null,
  setAuthenticated: (auth, email) => set({ isAuthenticated: auth, userEmail: email || null }),
  
  hasCompletedOnboarding: localStorage.getItem('kickoff-onboarding') === 'true',
  setOnboardingComplete: (complete) => {
    localStorage.setItem('kickoff-onboarding', String(complete));
    set({ hasCompletedOnboarding: complete });
  },
  
  currentBooking: initialBooking,
  setCurrentBooking: (booking) => set((state) => ({
    currentBooking: { ...state.currentBooking, ...booking },
  })),
  resetBooking: () => set({ currentBooking: initialBooking }),
  
  myBookings: [],
  addBooking: (booking) => set((state) => ({
    myBookings: [booking, ...state.myBookings],
  })),
  
  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),
}));
