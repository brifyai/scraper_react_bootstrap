import { forwardRef } from 'react';
import { Form } from 'react-bootstrap';

interface TextareaProps extends React.ComponentProps<typeof Form.Control> {
  className?: string;
  id?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  disabled?: boolean;
  rows?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', id, placeholder, value, onChange, required, disabled, rows = 3, ...props }, ref) => (
    <Form.Control
      ref={ref}
      as="textarea"
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      disabled={disabled}
      rows={rows}
      className={className}
      {...props}
    />
  )
);
Textarea.displayName = 'Textarea';