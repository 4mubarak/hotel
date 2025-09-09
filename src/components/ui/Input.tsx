'use client'

import React, { forwardRef } from 'react'
import { cn } from '@/utils'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  variant?: 'default' | 'filled'
  containerClassName?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      variant = 'default',
      containerClassName,
      disabled,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const isPassword = type === 'password'
    const inputType = isPassword && showPassword ? 'text' : type

    const baseInputStyles = 'w-full px-3 py-2 text-sm transition-colors duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50'

    const variantStyles = {
      default: 'border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent',
      filled: 'border-0 rounded-md bg-gray-100 focus:bg-white focus:ring-2 focus:ring-primary-500'
    }

    const errorStyles = error
      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
      : ''

    const paddingStyles = leftIcon
      ? 'pl-10'
      : rightIcon || isPassword
      ? 'pr-10'
      : ''

    return (
      <div className={cn('space-y-1', containerClassName)}>
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <div className="h-4 w-4 text-gray-400">
                {leftIcon}
              </div>
            </div>
          )}

          <input
            ref={ref}
            type={inputType}
            className={cn(
              baseInputStyles,
              variantStyles[variant],
              errorStyles,
              paddingStyles,
              className
            )}
            disabled={disabled}
            {...props}
          />

          {(rightIcon || isPassword) && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              {isPassword ? (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="h-4 w-4 text-gray-400 hover:text-gray-600 focus:outline-none"
                  disabled={disabled}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              ) : rightIcon ? (
                <div className="h-4 w-4 text-gray-400">
                  {rightIcon}
                </div>
              ) : null}
            </div>
          )}
        </div>

        {(error || helperText) && (
          <div className="flex items-start space-x-1">
            {error && (
              <>
                <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-red-600">{error}</span>
              </>
            )}
            {!error && helperText && (
              <span className="text-sm text-gray-500">{helperText}</span>
            )}
          </div>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
