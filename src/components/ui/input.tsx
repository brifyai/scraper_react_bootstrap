import { forwardRef } from 'react';
import { Form } from 'react-bootstrap';

interface InputProps extends React.ComponentProps<typeof Form.Control> {
  className?: string;
  id?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', id, type = 'text', placeholder, value, onChange, required, disabled, ...props }, ref) => (
    <Form.Control
      ref={ref}
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      disabled={disabled}
      className={className}
      {...props}
    />
  )
);
Input.displayName = 'Input';
