import { forwardRef } from 'react';

interface BadgeProps {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
  pill?: boolean;
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'primary', pill, children, className = '', ...props }, ref) => {
    const bsVariant = variant === 'outline-primary' ? 'primary' : variant;
    
    return (
      <span
        ref={ref}
        className={`badge ${pill ? 'rounded-pill' : ''} ${variant.startsWith('outline-') ? `border border-${bsVariant} text-${bsVariant}` : `bg-${bsVariant}`} ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  }
);
Badge.displayName = 'Badge';
