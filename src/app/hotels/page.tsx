'use client'

import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Search, Filter, MapPin, Star, Wifi, Car, Coffee, Utensils, Waves, Dumbbell, ArrowUpDown, Grid, List } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { formatCurrency, cn } from '@/utils'
import { Hotel } from '@/types'

export default function HotelsPage() {
  const searchParams = useSearchParams()
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState('name')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  // Search and filter state
  const [searchData, setSearchData] = useState({
    destination: searchParams.get('destination') || '',
    checkIn: searchParams.get('checkIn') || '',
    checkOut: searchParams.get('checkOut') || '',
    guests: parseInt(searchParams.get('guests') || '1'),
    priceRange: [0, 1000],
    rating: 0,
    amenities: [] as string[]
  })

  // Mock hotels data
  const mockHotels: Hotel[] = [
    {
      id: '1',
      name: 'Grand Plaza Hotel',
      description: 'Experience luxury in the heart of the city with stunning views and world-class amenities.',
      address: '123 Fifth Avenue',
      city: 'New York',
      country: 'United States',
      phone: '+1 (555) 123-4567',
      email: 'info@grandplaza.com',
      website: 'https://grandplaza.com',
      image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop'
      ],
      amenities: ['Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Gym', 'Parking'],
      rating: 4.8,
      price_per_night: 299,
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:00:00Z'
    },
    {
      id: '2',
      name: 'Ocean View Resort',
      description: 'Beachfront resort with pristine white sand beaches and crystal clear waters.',
      address: '456 Ocean Drive',
      city: 'Miami Beach',
      country: 'United States',
      phone: '+1 (555) 987-6543',
      email: 'info@oceanviewresort.com',
      website: 'https://oceanviewresort.com',
      image_url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=400&fit=crop'
      ],
      amenities: ['Ocean View', 'Private Beach', 'Pool Bar', 'Water Sports', 'Spa', 'Free WiFi'],
      rating: 4.9,
      price_per_night: 399,
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:00:00Z'
    },
    {
      id: '3',
      name: 'Mountain Lodge',
      description: 'Cozy mountain retreat with breathtaking alpine views and outdoor adventures.',
      address: '789 Mountain Road',
      city: 'Aspen',
      country: 'United States',
      phone: '+1 (555) 456-7890',
      email: 'info@mountainlodge.com',
      website: 'https://mountainlodge.com',
      image_url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop'
      ],
      amenities: ['Mountain View', 'Ski Access', 'Fireplace', 'Hot Tub', 'Restaurant', 'Free WiFi'],
      rating: 4.7,
      price_per_night: 459,
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:00:00Z'
    },
    {
      id: '4',
      name: 'City Center Hotel',
      description: 'Modern hotel in the business district with easy access to shopping and dining.',
      address: '321 Business Blvd',
      city: 'San Francisco',
      country: 'United States',
      phone: '+1 (555) 321-0987',
      email: 'info@citycenterhotel.com',
      website: 'https://citycenterhotel.com',
      image_url: 'https://images.unsplash.com/photo-1587985064135-0366536eab42?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1587985064135-0366536eab42?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=600&h=400&fit=crop'
      ],
      amenities: ['Free WiFi', 'Business Center', 'Gym', 'Conference Rooms', 'Restaurant', 'Parking'],
      rating: 4.5,
      price_per_night: 229,
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:00:00Z'
    },
    {
      id: '5',
      name: 'Boutique Garden Hotel',
      description: 'Intimate boutique hotel surrounded by lush gardens and tranquil courtyards.',
      address: '654 Garden Lane',
      city: 'Charleston',
      country: 'United States',
      phone: '+1 (555) 654-3210',
      email: 'info@boutiquegardenhotel.com',
      website: 'https://boutiquegardenhotel.com',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop'
      ],
      amenities: ['Garden View', 'Courtyard', 'Free WiFi', 'Spa', 'Restaurant', 'Pet Friendly'],
      rating: 4.6,
      price_per_night: 189,
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:00:00Z'
    }
  ]

  const amenityIcons = {
    'Free WiFi': <Wifi className="h-4 w-4" />,
    'Swimming Pool': <Waves className="h-4 w-4" />,
    'Spa': <Star className="h-4 w-4" />,
    'Restaurant': <Utensils className="h-4 w-4" />,
    'Gym': <Dumbbell className="h-4 w-4" />,
    'Parking': <Car className="h-4 w-4" />,
    'Pool Bar': <Coffee className="h-4 w-4" />,
    'Business Center': <Coffee className="h-4 w-4" />,
  }

  const availableAmenities = [
    'Free WiFi', 'Swimming Pool', 'Spa', 'Restaurant', 'Gym', 'Parking',
    'Ocean View', 'Mountain View', 'Private Beach', 'Business Center',
    'Pet Friendly', 'Pool Bar', 'Hot Tub', 'Fireplace', 'Conference Rooms'
  ]

  // Filter and sort hotels
  const filteredAndSortedHotels = useMemo(() => {
    let filtered = mockHotels.filter(hotel => {
      // Destination filter
      if (searchData.destination &&
          !hotel.city.toLowerCase().includes(searchData.destination.toLowerCase()) &&
          !hotel.name.toLowerCase().includes(searchData.destination.toLowerCase())) {
        return false
      }

      // Price filter
      if (hotel.price_per_night < searchData.priceRange[0] || hotel.price_per_night > searchData.priceRange[1]) {
        return false
      }

      // Rating filter
      if (hotel.rating < searchData.rating) {
        return false
      }

      // Amenities filter
      if (searchData.amenities.length > 0) {
        const hasAllAmenities = searchData.amenities.every(amenity =>
          hotel.amenities.some(hotelAmenity => hotelAmenity.toLowerCase().includes(amenity.toLowerCase()))
        )
        if (!hasAllAmenities) return false
      }

      return true
    })

    // Sort hotels
    filtered.sort((a, b) => {
      let aValue: any = a[sortBy as keyof Hotel]
      let bValue: any = b[sortBy as keyof Hotel]

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = bValue.toLowerCase()
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })

    return filtered
  }, [searchData, sortBy, sortOrder, mockHotels])

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setHotels(filteredAndSortedHotels)
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [filteredAndSortedHotels])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setHotels(filteredAndSortedHotels)
      setLoading(false)
    }, 500)
  }

  const handleAmenityToggle = (amenity: string) => {
    setSearchData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={cn(
          'h-4 w-4',
          index < Math.floor(rating)
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300'
        )}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <Input
                type="text"
                placeholder="Where do you want to stay?"
                value={searchData.destination}
                onChange={(e) => setSearchData(prev => ({ ...prev, destination: e.target.value }))}
                leftIcon={<MapPin />}
              />
            </div>
            <div>
              <Input
                type="date"
                value={searchData.checkIn}
                onChange={(e) => setSearchData(prev => ({ ...prev, checkIn: e.target.value }))}
              />
            </div>
            <div>
              <Input
                type="date"
                value={searchData.checkOut}
                onChange={(e) => setSearchData(prev => ({ ...prev, checkOut: e.target.value }))}
              />
            </div>
            <div className="flex">
              <Button type="submit" className="flex-1" leftIcon={<Search />}>
                Search
              </Button>
            </div>
          </form>
        </div>

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {searchData.destination ? `Hotels in ${searchData.destination}` : 'All Hotels'}
            </h1>
            <p className="text-gray-600">
              {loading ? 'Searching...' : `${filteredAndSortedHotels.length} hotels found`}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            {/* Sort Options */}
            <div className="flex items-center space-x-2">
              <select
                value={`${sortBy}-${sortOrder}`}
                onChange={(e) => {
                  const [field, order] = e.target.value.split('-')
                  setSortBy(field)
                  setSortOrder(order as 'asc' | 'desc')
                }}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
                <option value="price_per_night-asc">Price (Low to High)</option>
                <option value="price_per_night-desc">Price (High to Low)</option>
                <option value="rating-desc">Rating (High to Low)</option>
                <option value="rating-asc">Rating (Low to High)</option>
              </select>
            </div>

            {/* View Toggle */}
            <div className="flex items-center bg-gray-100 rounded-md p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded text-sm font-medium transition-colors',
                  viewMode === 'grid'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                )}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 rounded text-sm font-medium transition-colors',
                  viewMode === 'list'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            {/* Filter Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              leftIcon={<Filter />}
            >
              Filters
            </Button>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 mb-8 lg:mb-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price per night
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={searchData.priceRange[1]}
                      onChange={(e) => setSearchData(prev => ({
                        ...prev,
                        priceRange: [0, parseInt(e.target.value)]
                      }))}
                      className="flex-1"
                    />
                    <span className="text-sm text-gray-600">
                      {formatCurrency(searchData.priceRange[1])}
                    </span>
                  </div>
                </div>

                {/* Star Rating */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum rating
                  </label>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map(rating => (
                      <button
                        key={rating}
                        onClick={() => setSearchData(prev => ({ ...prev, rating }))}
                        className={cn(
                          'flex items-center space-x-2 w-full text-left p-2 rounded transition-colors',
                          searchData.rating === rating
                            ? 'bg-primary-50 text-primary-700'
                            : 'hover:bg-gray-50'
                        )}
                      >
                        <div className="flex">
                          {renderStars(rating)}
                        </div>
                        <span className="text-sm">& up</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amenities
                  </label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {availableAmenities.map(amenity => (
                      <label key={amenity} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={searchData.amenities.includes(amenity)}
                          onChange={() => handleAmenityToggle(amenity)}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Hotels List */}
          <div className={cn('lg:col-span-3', showFilters ? '' : 'lg:col-span-4')}>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse">
                    <div className="h-48 bg-gray-200" />
                    <div className="p-6">
                      <div className="h-4 bg-gray-200 rounded mb-2" />
                      <div className="h-4 bg-gray-200 rounded w-2/3 mb-4" />
                      <div className="h-4 bg-gray-200 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={cn(
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                  : 'space-y-6'
              )}>
                {filteredAndSortedHotels.map(hotel => (
                  <div
                    key={hotel.id}
                    className={cn(
                      'bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden group',
                      viewMode === 'list' ? 'flex' : ''
                    )}
                  >
                    <div className={cn(
                      'relative overflow-hidden',
                      viewMode === 'list' ? 'w-64 flex-shrink-0' : 'h-48'
                    )}>
                      <Image
                        src={hotel.image_url}
                        alt={hotel.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4">
                        <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
                          <div className="flex">
                            {renderStars(hotel.rating)}
                          </div>
                          <span className="text-sm font-medium text-gray-900 ml-1">
                            {hotel.rating}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={cn('p-6', viewMode === 'list' ? 'flex-1' : '')}>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                          {hotel.name}
                        </h3>
                        {viewMode === 'list' && (
                          <div className="text-right ml-4">
                            <div className="text-2xl font-bold text-gray-900">
                              {formatCurrency(hotel.price_per_night)}
                            </div>
                            <div className="text-sm text-gray-500">per night</div>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center text-gray-600 mb-3">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span className="text-sm">{hotel.city}, {hotel.country}</span>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {hotel.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {hotel.amenities.slice(0, 4).map((amenity, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium"
                          >
                            {amenityIcons[amenity as keyof typeof amenityIcons] && (
                              <span className="mr-1">
                                {amenityIcons[amenity as keyof typeof amenityIcons]}
                              </span>
                            )}
                            {amenity}
                          </span>
                        ))}
                        {hotel.amenities.length > 4 && (
                          <span className="text-xs text-gray-500 px-2 py-1">
                            +{hotel.amenities.length - 4} more
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        {viewMode === 'grid' && (
                          <div className="text-right">
                            <div className="text-xl font-bold text-gray-900">
                              {formatCurrency(hotel.price_per_night)}
                            </div>
                            <div className="text-sm text-gray-500">per night</div>
                          </div>
                        )}
                        <Link href={`/hotels/${hotel.id}`} className={cn(viewMode === 'list' ? 'ml-auto' : '')}>
                          <Button size={viewMode === 'list' ? 'lg' : 'md'}>
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && filteredAndSortedHotels.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No hotels found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
