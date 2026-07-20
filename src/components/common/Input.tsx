import { type InputHTMLAttributes, type ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

export default function Input({
  label,
  error,
  icon,
  className = '',
  id,
  ...rest
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-text"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
            {icon}
          </span>
        )}

        <input
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`
            w-full h-11 bg-background border rounded-xl px-4 text-text
            placeholder:text-text-muted transition-colors duration-200
            focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-danger focus:border-danger focus:ring-danger/20' : 'border-border'}
          `}
          {...rest}
        />
      </div>

      {error && (
        <p
          id={`${inputId}-error`}
          className="text-sm text-danger"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
