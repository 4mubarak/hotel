'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, Calendar, Users, MapPin, Star, ArrowRight, CheckCircle, Globe, Shield, Clock } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { formatCurrency } from '@/utils'
import { createClientSupabase } from '@/lib/supabase.client'

interface FeaturedHotel {
  id: string
  name: string
  location: string
  image: string
  rating: number
  price: number
  features: string[]
}

export default function HomePage() {
  const [searchData, setSearchData] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  })

  // Mock featured hotels data
  const featuredHotels: FeaturedHotel[] = [
    {
      id: '1',
      name: 'Grand Plaza Hotel',
      location: 'New York, NY',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
      rating: 4.8,
      price: 299,
      features: ['Free WiFi', 'Pool', 'Spa', 'Restaurant']
    },
    {
      id: '2',
      name: 'Ocean View Resort',
      location: 'Miami Beach, FL',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop',
      rating: 4.9,
      price: 399,
      features: ['Ocean View', 'Private Beach', 'Fitness Center', 'Bar']
    },
    {
      id: '3',
      name: 'Mountain Lodge',
      location: 'Aspen, CO',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop',
      rating: 4.7,
      price: 459,
      features: ['Mountain View', 'Ski Access', 'Fireplace', 'Hot Tub']
    }
  ]

  const features = [
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Access to hotels worldwide with local expertise and 24/7 support'
    },
    {
      icon: Shield,
      title: 'Secure Booking',
      description: 'Your payments and personal information are protected with bank-level security'
    },
    {
      icon: Clock,
      title: 'Instant Confirmation',
      description: 'Get immediate booking confirmation and manage your reservations online'
    }
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams({
      destination: searchData.destination,
      checkIn: searchData.checkIn,
      checkOut: searchData.checkOut,
      guests: searchData.guests.toString()
    })
    window.location.href = `/hotels?${params.toString()}`
  }

  // Set default check-in date to today and check-out to tomorrow
  useEffect(() => {
    const today = new Date()
    const tomorrow = new Date()
    tomorrow.setDate(today.getDate() + 1)

    setSearchData(prev => ({
      ...prev,
      checkIn: today.toISOString().split('T')[0],
      checkOut: tomorrow.toISOString().split('T')[0]
    }))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1920&h=1080&fit=crop")'
          }}
        />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in">
              Find Your Perfect Stay
            </h1>
            <p className="text-xl lg:text-2xl mb-12 text-gray-100 animate-slide-up">
              Discover amazing hotels worldwide and create unforgettable memories
            </p>

            {/* Search Form */}
            <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-8 max-w-4xl mx-auto animate-slide-up">
              <form onSubmit={handleSearch} className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                <div className="lg:col-span-2">
                  <Input
                    type="text"
                    placeholder="Where do you want to stay?"
                    value={searchData.destination}
                    onChange={(e) => setSearchData(prev => ({ ...prev, destination: e.target.value }))}
                    leftIcon={<MapPin />}
                    className="h-12"
                    required
                  />
                </div>

                <div>
                  <Input
                    type="date"
                    placeholder="Check-in"
                    value={searchData.checkIn}
                    onChange={(e) => setSearchData(prev => ({ ...prev, checkIn: e.target.value }))}
                    leftIcon={<Calendar />}
                    className="h-12"
                    required
                  />
                </div>

                <div>
                  <Input
                    type="date"
                    placeholder="Check-out"
                    value={searchData.checkOut}
                    onChange={(e) => setSearchData(prev => ({ ...prev, checkOut: e.target.value }))}
                    leftIcon={<Calendar />}
                    className="h-12"
                    required
                  />
                </div>

                <div className="flex">
                  <div className="flex-1">
                    <Input
                      type="number"
                      min="1"
                      max="10"
                      placeholder="Guests"
                      value={searchData.guests}
                      onChange={(e) => setSearchData(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                      leftIcon={<Users />}
                      className="h-12 rounded-r-none"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 px-8 rounded-l-none"
                    leftIcon={<Search />}
                  >
                    Search
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose HotelHub?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We make hotel booking simple, secure, and rewarding
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gray-50"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-6">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Hotels Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Featured Hotels
              </h2>
              <p className="text-xl text-gray-600">
                Handpicked destinations for your next adventure
              </p>
            </div>
            <Link href="/hotels">
              <Button variant="outline" rightIcon={<ArrowRight />}>
                View All Hotels
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredHotels.map((hotel) => (
              <div
                key={hotel.id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group hover:-translate-y-1"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={hotel.image}
                    alt={hotel.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-gray-900">{hotel.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {hotel.name}
                    </h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">
                        {formatCurrency(hotel.price)}
                      </div>
                      <div className="text-sm text-gray-500">per night</div>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{hotel.location}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {hotel.features.map((feature, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Link href={`/hotels/${hotel.id}`}>
                    <Button className="w-full">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 bg-primary-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">1M+</div>
              <div className="text-primary-100">Happy Guests</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">50K+</div>
              <div className="text-primary-100">Hotels Worldwide</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">190+</div>
              <div className="text-primary-100">Countries</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">24/7</div>
              <div className="text-primary-100">Customer Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join millions of travelers who trust HotelHub for their perfect stay
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/hotels">
              <Button size="lg" className="min-w-[200px]">
                Browse Hotels
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="outline" size="lg" className="min-w-[200px]">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
