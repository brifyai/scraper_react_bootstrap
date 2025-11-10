import { forwardRef } from 'react';
import { Form } from 'react-bootstrap';

interface LabelProps {
  className?: string;
  htmlFor?: string;
  children: React.ReactNode;
  [key: string]: any;
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className = '', htmlFor, children, ...props }, ref) => (
    <Form.Label
      ref={ref}
      htmlFor={htmlFor}
      className={className}
      {...props}
    >
      {children}
    </Form.Label>
  )
);
Label.displayName = 'Label';
