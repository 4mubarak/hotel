import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'HotelHub - Find Your Perfect Stay',
    template: '%s | HotelHub'
  },
  description: 'Discover and book amazing hotels worldwide. Compare prices, read reviews, and find your perfect accommodation for any trip.',
  keywords: ['hotel', 'booking', 'accommodation', 'travel', 'reservation', 'vacation'],
  authors: [{ name: 'HotelHub' }],
  creator: 'HotelHub',
  publisher: 'HotelHub',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://hotelhub.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://hotelhub.vercel.app',
    title: 'HotelHub - Find Your Perfect Stay',
    description: 'Discover and book amazing hotels worldwide. Compare prices, read reviews, and find your perfect accommodation for any trip.',
    siteName: 'HotelHub',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'HotelHub - Hotel Booking Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HotelHub - Find Your Perfect Stay',
    description: 'Discover and book amazing hotels worldwide. Compare prices, read reviews, and find your perfect accommodation for any trip.',
    images: ['/og-image.jpg'],
    creator: '@hotelhub',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-full bg-gray-50`}>
        <div className="flex min-h-screen flex-col">
          {children}
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              style: {
                background: '#10B981',
              },
            },
            error: {
              style: {
                background: '#EF4444',
              },
            },
          }}
        />
      </body>
    </html>
  )
}
