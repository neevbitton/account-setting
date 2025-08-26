import React, { forwardRef } from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, helperText, className = '', ...props }, ref) => {
    const textareaId = props.id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    
    return (
      <div className="space-y-1">
        <label 
          htmlFor={textareaId}
          className="block text-sm font-medium text-gray-700 text-right"
        >
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          className={`
            w-full px-3 py-2 border border-gray-300 rounded-lg text-right
            focus:ring-2 focus:ring-purple-500 focus:border-transparent
            transition-colors duration-200 resize-vertical
            ${error ? 'border-red-500 bg-red-50' : 'hover:border-purple-300'}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-sm text-red-600 text-right" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="text-sm text-gray-500 text-right">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';