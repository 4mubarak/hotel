'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Users, MapPin, Phone, Mail, Check, X, Clock, CreditCard, Download, Share, ArrowLeft } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import { formatCurrency, formatDate, calculateNights, cn } from '@/utils'
import { Booking } from '@/types'
import { createClientSupabase } from '@/lib/supabase.client'
import toast from 'react-hot-toast'

export default function BookingDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [booking, setBooking] = useState<Booking | null>(null)
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(false)
  const [user, setUser] = useState(null)
  const supabase = createClientSupabase()

  // Mock booking data (in real app, fetch from Supabase)
  const mockBooking: Booking = {
    id: params.id as string,
    user_id: 'user-123',
    hotel_id: 'hotel-1',
    check_in_date: '2024-03-15',
    check_out_date: '2024-03-18',
    guests: 2,
    total_price: 897.00,
    status: 'confirmed',
    guest_name: 'John Doe',
    guest_email: 'john@example.com',
    guest_phone: '+1 (555) 123-4567',
    special_requests: 'Late check-in requested',
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z',
    hotel: {
      id: 'hotel-1',
      name: 'Grand Plaza Hotel',
      description: 'Luxury hotel in the heart of the city',
      address: '123 Fifth Avenue',
      city: 'New York',
      country: 'United States',
      phone: '+1 (555) 123-4567',
      email: 'info@grandplaza.com',
      website: 'https://grandplaza.com',
      image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop'],
      amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant'],
      rating: 4.8,
      price_per_night: 299,
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:00:00Z'
    }
  }

  useEffect(() => {
    // Check authentication
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      setUser(user)
    }

    getUser()

    // Simulate loading booking data
    setTimeout(() => {
      setBooking(mockBooking)
      setLoading(false)
    }, 1000)
  }, [supabase, router])

  const handleCancelBooking = async () => {
    if (!booking) return

    const confirmed = window.confirm('Are you sure you want to cancel this booking?')
    if (!confirmed) return

    setCancelling(true)

    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: 'cancelled' })
        .eq('id', booking.id)

      if (error) {
        toast.error('Failed to cancel booking')
        return
      }

      setBooking(prev => prev ? { ...prev, status: 'cancelled' } : null)
      toast.success('Booking cancelled successfully')
    } catch (error) {
      toast.error('An error occurred while cancelling the booking')
    } finally {
      setCancelling(false)
    }
  }

  const handleDownloadReceipt = () => {
    // In a real app, generate and download PDF receipt
    toast.success('Receipt download started')
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Booking Confirmation - ${booking?.hotel?.name}`,
          text: `My booking at ${booking?.hotel?.name}`,
          url: window.location.href
        })
      } catch (error) {
        // User cancelled sharing or error occurred
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      toast.success('Booking link copied to clipboard')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Check className="h-4 w-4" />
      case 'pending':
        return <Clock className="h-4 w-4" />
      case 'cancelled':
        return <X className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="animate-pulse container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="h-8 bg-gray-200 rounded mb-6" />
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-4 bg-gray-200 rounded" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Booking not found</h1>
          <Link href="/bookings">
            <Button>View All Bookings</Button>
          </Link>
        </div>
      </div>
    )
  }

  const nights = calculateNights(booking.check_in_date, booking.check_out_date)
  const pricePerNight = booking.total_price / nights

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Link href="/bookings">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Bookings
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Booking Confirmation</h1>
                <p className="text-gray-600">Booking ID: {booking.id}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownloadReceipt}>
                <Download className="mr-2 h-4 w-4" />
                Receipt
              </Button>
            </div>
          </div>

          {/* Status Banner */}
          <div className={cn(
            'border rounded-lg p-4 mb-8 flex items-center',
            getStatusColor(booking.status)
          )}>
            {getStatusIcon(booking.status)}
            <span className="ml-2 font-medium capitalize">
              {booking.status === 'confirmed' ? 'Booking Confirmed' :
               booking.status === 'pending' ? 'Booking Pending' :
               'Booking Cancelled'}
            </span>
            {booking.status === 'confirmed' && (
              <span className="ml-2 text-sm">
                - Your reservation is secured
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Hotel Information */}
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={booking.hotel!.image_url}
                    alt={booking.hotel!.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {booking.hotel!.name}
                  </h2>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{booking.hotel!.address}, {booking.hotel!.city}, {booking.hotel!.country}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-1" />
                      <span>{booking.hotel!.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-1" />
                      <span>{booking.hotel!.email}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Booking Details</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Check-in Date
                    </label>
                    <div className="flex items-center text-gray-900">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{formatDate(booking.check_in_date, 'EEEE, MMMM dd, yyyy')}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Check-out Date
                    </label>
                    <div className="flex items-center text-gray-900">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{formatDate(booking.check_out_date, 'EEEE, MMMM dd, yyyy')}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Duration
                    </label>
                    <div className="flex items-center text-gray-900">
                      <Clock className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{nights} night{nights > 1 ? 's' : ''}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Guests
                    </label>
                    <div className="flex items-center text-gray-900">
                      <Users className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{booking.guests} guest{booking.guests > 1 ? 's' : ''}</span>
                    </div>
                  </div>
                </div>

                {booking.special_requests && (
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Special Requests
                    </label>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-gray-700">{booking.special_requests}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Guest Information */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Guest Information</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Guest Name
                    </label>
                    <p className="text-gray-900">{booking.guest_name}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <p className="text-gray-900">{booking.guest_email}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <p className="text-gray-900">{booking.guest_phone}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Booking Date
                    </label>
                    <p className="text-gray-900">{formatDate(booking.created_at, 'MMM dd, yyyy')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Breakdown</h3>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      {formatCurrency(pricePerNight)} × {nights} night{nights > 1 ? 's' : ''}
                    </span>
                    <span className="text-gray-900 font-medium">
                      {formatCurrency(pricePerNight * nights)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Service fee</span>
                    <span className="text-gray-900 font-medium">
                      {formatCurrency(0)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Taxes</span>
                    <span className="text-gray-900 font-medium">
                      {formatCurrency(0)}
                    </span>
                  </div>

                  <hr className="border-gray-200" />

                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-gray-900">
                      {formatCurrency(booking.total_price)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <CreditCard className="h-4 w-4 mr-2" />
                    <span>Payment processed securely</span>
                  </div>

                  {booking.status === 'confirmed' && (
                    <Button
                      variant="outline"
                      className="w-full text-red-600 border-red-600 hover:bg-red-50"
                      onClick={handleCancelBooking}
                      loading={cancelling}
                    >
                      Cancel Booking
                    </Button>
                  )}

                  {booking.status === 'cancelled' && (
                    <div className="text-center py-4">
                      <p className="text-red-600 font-medium">This booking has been cancelled</p>
                    </div>
                  )}

                  {booking.status === 'pending' && (
                    <div className="text-center py-4">
                      <p className="text-yellow-600 font-medium">Awaiting confirmation</p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-xs text-gray-500 text-center">
                    Need help? Contact customer support at{' '}
                    <a href="mailto:support@hotelhub.com" className="text-primary-600 hover:underline">
                      support@hotelhub.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
