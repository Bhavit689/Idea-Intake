import React from "react";
import { cn } from "../../utils/cn";

const Input = React.forwardRef(({
  className,
  type = "text",
  label,
  description,
  error,
  required = false,
  id,
  tooltip,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  const baseInputClasses = `
    flex h-10 w-full rounded-md 
    border border-gray-300 bg-white px-3 py-2 text-sm text-black
    transition-colors duration-200
    ring-offset-white
    focus:outline-none 
    focus:ring-2 
    focus:ring-blue-500 
    focus:ring-offset-2 
    disabled:cursor-not-allowed 
    disabled:opacity-50
    placeholder-gray-400
    hover:border-gray-400
  `;

  if (type === "checkbox") {
    return (
      <input
        type="checkbox"
        className={cn(
          "h-4 w-4 rounded border border-gray-300 bg-white text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        id={inputId}
        {...props}
      />
    );
  }

  if (type === "radio") {
    return (
      <input
        type="radio"
        className={cn(
          "h-4 w-4 rounded-full border border-gray-300 bg-white text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        id={inputId}
        {...props}
      />
    );
  }

  return (
    <div className="space-y-1">
      {label && (
        <label
          htmlFor={inputId}
          className={cn(
            "text-sm font-medium leading-none",
            error ? "text-red-600" : "text-gray-800"
          )}
        >
          {label}
          {required && <span className="text-red-600 ml-1">*</span>}
        </label>
      )}

      <input
        id={inputId}
        type={type}
        title={tooltip || props.placeholder || label}
        aria-describedby={description ? `${inputId}-desc` : undefined}
        className={cn(
          baseInputClasses,
          error && "border-red-500 focus:ring-red-500",
          className
        )}
        ref={ref}
        {...props}
      />

      {description && !error && (
        <p id={`${inputId}-desc`} className="text-xs text-gray-500">
          {description}
        </p>
      )}

      {error && (
        <p className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";
export default Input;
