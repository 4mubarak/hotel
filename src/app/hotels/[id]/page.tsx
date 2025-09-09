'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Star, Wifi, Car, Coffee, Utensils, Waves, Dumbbell, Calendar, Users, Phone, Mail, Globe, ArrowLeft, Share, Heart, ChevronLeft, ChevronRight, Check, X } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { formatCurrency, calculateTotalPrice, calculateNights, validateDateRange, cn } from '@/utils'
import { Hotel, BookingFormData } from '@/types'
import { createClientSupabase } from '@/lib/supabase.client'
import toast from 'react-hot-toast'

export default function HotelDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [hotel, setHotel] = useState<Hotel | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [user, setUser] = useState(null)
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingData, setBookingData] = useState<BookingFormData>({
    check_in_date: '',
    check_out_date: '',
    guests: 1,
    guest_name: '',
    guest_email: '',
    guest_phone: '',
    special_requests: ''
  })

  const supabase = createClientSupabase()

  // Mock hotel data (in real app, fetch from Supabase)
  const mockHotel: Hotel = {
    id: params.id as string,
    name: 'Grand Plaza Hotel',
    description: 'Experience luxury in the heart of the city with stunning views and world-class amenities. Our hotel offers an unparalleled combination of elegance, comfort, and convenience, making it the perfect choice for both business and leisure travelers. Located in the prestigious downtown district, you\'ll be just steps away from the city\'s best shopping, dining, and entertainment venues.',
    address: '123 Fifth Avenue',
    city: 'New York',
    country: 'United States',
    phone: '+1 (555) 123-4567',
    email: 'info@grandplaza.com',
    website: 'https://grandplaza.com',
    image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop'
    ],
    amenities: [
      'Free WiFi', 'Swimming Pool', 'Spa & Wellness Center', 'Fine Dining Restaurant',
      'Fitness Center', 'Valet Parking', '24/7 Room Service', 'Business Center',
      'Concierge Service', 'Laundry Service', 'Airport Shuttle', 'Pet Friendly'
    ],
    rating: 4.8,
    price_per_night: 299,
    created_at: '2023-01-01T00:00:00Z',
    updated_at: '2023-01-01T00:00:00Z'
  }

  const amenityIcons = {
    'Free WiFi': <Wifi className="h-5 w-5" />,
    'Swimming Pool': <Waves className="h-5 w-5" />,
    'Spa & Wellness Center': <Star className="h-5 w-5" />,
    'Fine Dining Restaurant': <Utensils className="h-5 w-5" />,
    'Fitness Center': <Dumbbell className="h-5 w-5" />,
    'Valet Parking': <Car className="h-5 w-5" />,
    '24/7 Room Service': <Coffee className="h-5 w-5" />,
    'Business Center': <Coffee className="h-5 w-5" />,
  }

  useEffect(() => {
    // Check authentication status
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }

    getUser()

    // Set default dates
    const today = new Date()
    const tomorrow = new Date()
    tomorrow.setDate(today.getDate() + 1)

    setBookingData(prev => ({
      ...prev,
      check_in_date: today.toISOString().split('T')[0],
      check_out_date: tomorrow.toISOString().split('T')[0]
    }))

    // Simulate loading hotel data
    setTimeout(() => {
      setHotel(mockHotel)
      setLoading(false)
    }, 1000)
  }, [supabase])

  const handlePreviousImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? (hotel?.images.length || 1) - 1 : prev - 1
    )
  }

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === (hotel?.images.length || 1) - 1 ? 0 : prev + 1
    )
  }

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast.error('Please sign in to make a booking')
      router.push('/auth/login')
      return
    }

    if (!validateDateRange(bookingData.check_in_date, bookingData.check_out_date)) {
      toast.error('Please select valid dates')
      return
    }

    setBookingLoading(true)

    try {
      const totalPrice = calculateTotalPrice(
        hotel!.price_per_night,
        bookingData.check_in_date,
        bookingData.check_out_date
      )

      const booking = {
        user_id: user.id,
        hotel_id: hotel!.id,
        check_in_date: bookingData.check_in_date,
        check_out_date: bookingData.check_out_date,
        guests: bookingData.guests,
        total_price: totalPrice,
        guest_name: bookingData.guest_name,
        guest_email: bookingData.guest_email,
        guest_phone: bookingData.guest_phone,
        special_requests: bookingData.special_requests,
        status: 'pending'
      }

      const { data, error } = await supabase
        .from('bookings')
        .insert([booking])
        .select()

      if (error) {
        toast.error('Failed to create booking')
        return
      }

      toast.success('Booking created successfully!')
      router.push(`/bookings/${data[0].id}`)
    } catch (error) {
      toast.error('An error occurred while creating your booking')
    } finally {
      setBookingLoading(false)
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={cn(
          'h-5 w-5',
          index < Math.floor(rating)
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300'
        )}
      />
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="animate-pulse">
          <div className="h-96 bg-gray-200" />
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="h-8 bg-gray-200 rounded mb-4" />
                <div className="h-4 bg-gray-200 rounded mb-2" />
                <div className="h-4 bg-gray-200 rounded mb-8" />
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="h-4 bg-gray-200 rounded" />
                  ))}
                </div>
              </div>
              <div>
                <div className="bg-white rounded-lg p-6">
                  <div className="h-8 bg-gray-200 rounded mb-4" />
                  <div className="space-y-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="h-4 bg-gray-200 rounded" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Hotel not found</h1>
          <Link href="/hotels">
            <Button>Back to Hotels</Button>
          </Link>
        </div>
      </div>
    )
  }

  const totalPrice = calculateTotalPrice(
    hotel.price_per_night,
    bookingData.check_in_date,
    bookingData.check_out_date
  )

  const nights = calculateNights(bookingData.check_in_date, bookingData.check_out_date)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Image Gallery */}
      <div className="relative h-96 lg:h-[500px] overflow-hidden">
        <div className="absolute top-4 left-4 z-10">
          <Link href="/hotels">
            <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Hotels
            </Button>
          </Link>
        </div>

        <div className="absolute top-4 right-4 z-10 flex space-x-2">
          <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm">
            <Share className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm">
            <Heart className="h-4 w-4" />
          </Button>
        </div>

        <Image
          src={hotel.images[currentImageIndex]}
          alt={hotel.name}
          fill
          className="object-cover"
        />

        {hotel.images.length > 1 && (
          <>
            <button
              onClick={handlePreviousImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white/90 transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white/90 transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Image indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {hotel.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={cn(
                'w-2 h-2 rounded-full transition-colors',
                index === currentImageIndex ? 'bg-white' : 'bg-white/50'
              )}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Hotel Info */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{hotel.name}</h1>
                  <div className="flex items-center text-gray-600 mb-2">
                    <MapPin className="h-5 w-5 mr-1" />
                    <span>{hotel.address}, {hotel.city}, {hotel.country}</span>
                  </div>
                  <div className="flex items-center">
                    <div className="flex mr-2">
                      {renderStars(hotel.rating)}
                    </div>
                    <span className="text-lg font-semibold text-gray-900">{hotel.rating}</span>
                    <span className="text-gray-600 ml-2">(248 reviews)</span>
                  </div>
                </div>
                <div className="mt-4 sm:mt-0 text-right">
                  <div className="text-3xl font-bold text-gray-900">
                    {formatCurrency(hotel.price_per_night)}
                  </div>
                  <div className="text-gray-600">per night</div>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">{hotel.description}</p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {hotel.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="text-primary-600">
                      {amenityIcons[amenity as keyof typeof amenityIcons] ||
                       <Check className="h-5 w-5" />}
                    </div>
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary-600" />
                  <div>
                    <div className="font-medium text-gray-900">Phone</div>
                    <div className="text-gray-600">{hotel.phone}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary-600" />
                  <div>
                    <div className="font-medium text-gray-900">Email</div>
                    <div className="text-gray-600">{hotel.email}</div>
                  </div>
                </div>
                {hotel.website && (
                  <div className="flex items-center space-x-3">
                    <Globe className="h-5 w-5 text-primary-600" />
                    <div>
                      <div className="font-medium text-gray-900">Website</div>
                      <a
                        href={hotel.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        Visit Website
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-900">
                  {formatCurrency(hotel.price_per_night)}
                </div>
                <div className="text-gray-600">per night</div>
              </div>

              {!showBookingForm ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      type="date"
                      label="Check-in"
                      value={bookingData.check_in_date}
                      onChange={(e) => setBookingData(prev => ({
                        ...prev,
                        check_in_date: e.target.value
                      }))}
                      leftIcon={<Calendar />}
                    />
                    <Input
                      type="date"
                      label="Check-out"
                      value={bookingData.check_out_date}
                      onChange={(e) => setBookingData(prev => ({
                        ...prev,
                        check_out_date: e.target.value
                      }))}
                      leftIcon={<Calendar />}
                    />
                  </div>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    label="Guests"
                    value={bookingData.guests}
                    onChange={(e) => setBookingData(prev => ({
                      ...prev,
                      guests: parseInt(e.target.value)
                    }))}
                    leftIcon={<Users />}
                  />

                  {nights > 0 && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-600">
                          {formatCurrency(hotel.price_per_night)} × {nights} nights
                        </span>
                        <span className="font-semibold">
                          {formatCurrency(hotel.price_per_night * nights)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center font-semibold text-lg">
                        <span>Total</span>
                        <span>{formatCurrency(totalPrice)}</span>
                      </div>
                    </div>
                  )}

                  <Button
                    onClick={() => setShowBookingForm(true)}
                    className="w-full"
                    size="lg"
                  >
                    Book Now
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="text-sm text-gray-600 mb-2">
                      {nights} nights • {bookingData.guests} guest{bookingData.guests > 1 ? 's' : ''}
                    </div>
                    <div className="text-lg font-semibold">
                      Total: {formatCurrency(totalPrice)}
                    </div>
                  </div>

                  <Input
                    type="text"
                    label="Full Name"
                    value={bookingData.guest_name}
                    onChange={(e) => setBookingData(prev => ({
                      ...prev,
                      guest_name: e.target.value
                    }))}
                    required
                  />

                  <Input
                    type="email"
                    label="Email"
                    value={bookingData.guest_email}
                    onChange={(e) => setBookingData(prev => ({
                      ...prev,
                      guest_email: e.target.value
                    }))}
                    required
                  />

                  <Input
                    type="tel"
                    label="Phone Number"
                    value={bookingData.guest_phone}
                    onChange={(e) => setBookingData(prev => ({
                      ...prev,
                      guest_phone: e.target.value
                    }))}
                    required
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={bookingData.special_requests}
                      onChange={(e) => setBookingData(prev => ({
                        ...prev,
                        special_requests: e.target.value
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      placeholder="Any special requests or requirements..."
                    />
                  </div>

                  <div className="flex space-x-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowBookingForm(false)}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      loading={bookingLoading}
                      className="flex-1"
                    >
                      Confirm Booking
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
