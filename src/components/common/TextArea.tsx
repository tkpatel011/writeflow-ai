import { type ChangeEvent } from 'react';

interface TextAreaProps {
  label?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
  showCounter?: boolean;
  error?: string;
  className?: string;
  id?: string;
}

export default function TextArea({
  label,
  value,
  onChange,
  placeholder,
  maxLength,
  rows = 6,
  showCounter = true,
  error,
  className = '',
  id,
}: TextAreaProps) {
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const charCount = value.length;
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={textareaId}
          className="text-sm font-medium text-text"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <textarea
          id={textareaId}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          rows={rows}
          aria-invalid={!!error}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          className={`
            w-full bg-background border rounded-xl p-4
            text-text placeholder:text-text-muted
            transition-colors duration-200 resize-y
            focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
            ${error ? 'border-danger focus:border-danger focus:ring-danger/20' : 'border-border'}
          `}
        />

        {showCounter && (
          <div className="flex items-center justify-end gap-3 mt-1 text-xs text-text-muted">
            <span>{wordCount} words</span>
            <span>
              {charCount}
              {maxLength ? ` / ${maxLength}` : ''} chars
            </span>
          </div>
        )}
      </div>

      {error && (
        <p
          id={`${textareaId}-error`}
          className="text-sm text-danger"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
