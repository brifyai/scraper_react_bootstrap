import { forwardRef } from 'react';

interface AlertProps {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
  className?: string;
  children: React.ReactNode;
  [key: string]: any;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = 'primary', className = '', children, ...props }, ref) => (
    <div
      ref={ref}
      className={`alert ${variant !== 'primary' ? `alert-${variant}` : ''} ${className}`}
      role="alert"
      {...props}
    >
      {children}
    </div>
  )
);
Alert.displayName = 'Alert';

interface AlertDescriptionProps {
  className?: string;
  children: React.ReactNode;
}

export const AlertDescription = forwardRef<HTMLParagraphElement, AlertDescriptionProps>(
  ({ className = '', children, ...props }, ref) => (
    <p
      ref={ref}
      className={`alert-text ${className}`}
      {...props}
    >
      {children}
    </p>
  )
);
AlertDescription.displayName = 'AlertDescription';
