import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-semibold',
          'transition-all duration-200 ease-in-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
          'disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed',
          'transform hover:scale-[1.02] active:scale-[0.98]',
          {
            'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg shadow-primary-500/30':
              variant === 'primary',
            'hover:from-primary-700 hover:to-primary-800 hover:shadow-xl hover:shadow-primary-500/40':
              variant === 'primary',
            'bg-white text-gray-700 border-2 border-gray-200 shadow-sm':
              variant === 'secondary',
            'hover:bg-gray-50 hover:border-gray-300 hover:shadow-md':
              variant === 'secondary',
            'text-gray-700 hover:bg-gray-100 active:bg-gray-200': variant === 'ghost',
            'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/30':
              variant === 'danger',
            'hover:from-red-700 hover:to-red-800 hover:shadow-xl hover:shadow-red-500/40':
              variant === 'danger',
          },
          {
            'h-8 px-3 text-xs': size === 'sm',
            'h-10 px-5 text-sm': size === 'md',
            'h-12 px-7 text-base': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
