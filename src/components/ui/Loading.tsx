'use client'

import { cn } from '@/utils'
import { Loader2, Hotel } from 'lucide-react'

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'spinner' | 'dots' | 'pulse' | 'skeleton'
  text?: string
  className?: string
  fullScreen?: boolean
}

export default function Loading({
  size = 'md',
  variant = 'spinner',
  text,
  className,
  fullScreen = false
}: LoadingProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  }

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  const containerClasses = cn(
    'flex items-center justify-center',
    fullScreen && 'fixed inset-0 bg-white/80 backdrop-blur-sm z-50',
    className
  )

  const renderSpinner = () => (
    <div className={containerClasses}>
      <div className="text-center">
        <Loader2 className={cn('animate-spin text-primary-600', sizeClasses[size])} />
        {text && (
          <p className={cn('mt-2 text-gray-600 font-medium', textSizeClasses[size])}>
            {text}
          </p>
        )}
      </div>
    </div>
  )

  const renderDots = () => (
    <div className={containerClasses}>
      <div className="text-center">
        <div className="flex space-x-1">
          <div className={cn(
            'bg-primary-600 rounded-full animate-bounce',
            size === 'sm' ? 'h-2 w-2' : size === 'md' ? 'h-3 w-3' : 'h-4 w-4'
          )} style={{ animationDelay: '0ms' }} />
          <div className={cn(
            'bg-primary-600 rounded-full animate-bounce',
            size === 'sm' ? 'h-2 w-2' : size === 'md' ? 'h-3 w-3' : 'h-4 w-4'
          )} style={{ animationDelay: '150ms' }} />
          <div className={cn(
            'bg-primary-600 rounded-full animate-bounce',
            size === 'sm' ? 'h-2 w-2' : size === 'md' ? 'h-3 w-3' : 'h-4 w-4'
          )} style={{ animationDelay: '300ms' }} />
        </div>
        {text && (
          <p className={cn('mt-3 text-gray-600 font-medium', textSizeClasses[size])}>
            {text}
          </p>
        )}
      </div>
    </div>
  )

  const renderPulse = () => (
    <div className={containerClasses}>
      <div className="text-center">
        <div className={cn(
          'bg-primary-600 rounded-full animate-pulse',
          sizeClasses[size]
        )} />
        {text && (
          <p className={cn('mt-2 text-gray-600 font-medium animate-pulse', textSizeClasses[size])}>
            {text}
          </p>
        )}
      </div>
    </div>
  )

  const renderSkeleton = () => (
    <div className={cn('animate-pulse', className)}>
      <div className="space-y-4">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="h-4 bg-gray-200 rounded w-2/3" />
      </div>
    </div>
  )

  switch (variant) {
    case 'dots':
      return renderDots()
    case 'pulse':
      return renderPulse()
    case 'skeleton':
      return renderSkeleton()
    case 'spinner':
    default:
      return renderSpinner()
  }
}

// Specialized loading components
export function PageLoading({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-4">
          <Hotel className="h-12 w-12 text-primary-600 mx-auto animate-bounce" />
        </div>
        <Loading size="lg" text={text} />
      </div>
    </div>
  )
}

export function CardLoading() {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-200" />
      <div className="p-6">
        <div className="h-4 bg-gray-200 rounded mb-2" />
        <div className="h-4 bg-gray-200 rounded w-2/3 mb-4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
      </div>
    </div>
  )
}

export function ButtonLoading({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const spinnerSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  }

  return (
    <Loader2 className={cn('animate-spin', spinnerSizes[size])} />
  )
}

export function TableLoading({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="animate-pulse">
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
            {Array.from({ length: cols }).map((_, colIndex) => (
              <div key={colIndex} className="h-4 bg-gray-200 rounded" />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function FormLoading() {
  return (
    <div className="animate-pulse space-y-6">
      <div>
        <div className="h-4 bg-gray-200 rounded w-24 mb-2" />
        <div className="h-10 bg-gray-200 rounded" />
      </div>
      <div>
        <div className="h-4 bg-gray-200 rounded w-32 mb-2" />
        <div className="h-10 bg-gray-200 rounded" />
      </div>
      <div>
        <div className="h-4 bg-gray-200 rounded w-28 mb-2" />
        <div className="h-20 bg-gray-200 rounded" />
      </div>
      <div className="h-10 bg-gray-200 rounded w-32" />
    </div>
  )
}
