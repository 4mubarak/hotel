export interface Hotel {
  id: string
  name: string
  description: string
  address: string
  city: string
  country: string
  phone: string
  email: string
  website?: string
  image_url: string
  images: string[]
  amenities: string[]
  rating: number
  price_per_night: number
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  user_id: string
  hotel_id: string
  check_in_date: string
  check_out_date: string
  guests: number
  total_price: number
  status: 'pending' | 'confirmed' | 'cancelled'
  guest_name: string
  guest_email: string
  guest_phone: string
  special_requests?: string
  created_at: string
  updated_at: string
  hotel?: Hotel
}

export interface Profile {
  id: string
  first_name?: string
  last_name?: string
  phone?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface BookingFormData {
  check_in_date: string
  check_out_date: string
  guests: number
  guest_name: string
  guest_email: string
  guest_phone: string
  special_requests?: string
}

export interface SearchFilters {
  city?: string
  check_in?: string
  check_out?: string
  guests?: number
  min_price?: number
  max_price?: number
  amenities?: string[]
}

export interface User {
  id: string
  email: string
  user_metadata: {
    first_name?: string
    last_name?: string
    avatar_url?: string
  }
}

export interface AuthError {
  message: string
  status?: number
}

export interface ApiResponse<T> {
  data?: T
  error?: string
  success: boolean
}
