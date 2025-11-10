import { forwardRef } from 'react';
import { Button as BootstrapButton } from 'react-bootstrap';

interface ButtonProps extends React.ComponentProps<typeof BootstrapButton> {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark' | 'outline-primary' | 'outline-secondary' | 'outline-success' | 'outline-danger' | 'outline-warning' | 'outline-info' | 'outline-light' | 'outline-dark' | 'link';
  size?: 'sm' | 'lg';
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
}

// Función buttonVariants para compatibilidad con otros componentes
export function buttonVariants(props?: { variant?: string; size?: string }) {
  const classes = ['btn'];
  
  if (props?.variant) {
    if (props.variant === 'outline') {
      classes.push('btn-outline-primary');
    } else {
      classes.push(`btn-${props.variant}`);
    }
  } else {
    classes.push('btn-primary');
  }
  
  if (props?.size === 'sm') {
    classes.push('btn-sm');
  } else if (props?.size === 'lg') {
    classes.push('btn-lg');
  }
  
  return classes.join(' ');
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size, disabled, children, className = '', onClick, type = 'button', ...props }, ref) => (
    <BootstrapButton
      ref={ref}
      variant={variant}
      size={size}
      disabled={disabled}
      onClick={onClick}
      type={type}
      className={className}
      {...props}
    >
      {children}
    </BootstrapButton>
  )
);
Button.displayName = 'Button';
