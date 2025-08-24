// src/components/FormField.jsx
import React from 'react';

/**
 * Reusable form field component with integrated error display.
 * @param {Object} props - Component props.
 * @param {string} props.label - The label for the input field.
 * @param {string} props.name - The name attribute for the input field, used for react-hook-form registration.
 * @param {string} [props.type='text'] - The type of the input field (e.g., 'text', 'email', 'password', 'textarea').
 * @param {string} [props.placeholder=''] - The placeholder text for the input field.
 * @param {Function} props.register - The register function from react-hook-form.
 * @param {Object} props.errors - The errors object from react-hook-form.
 * @param {string} [props.className=''] - Additional CSS classes for the input element.
 * @returns {JSX.Element} The FormField component.
 */
function FormField({ label, name, type = 'text', placeholder = '', register, errors, className = '' }) {
  const inputClasses = `mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm ${className}`;

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          {...register(name)}
          placeholder={placeholder}
          rows="4"
          className={inputClasses}
        ></textarea>
      ) : (
        <input
          id={name}
          type={type}
          {...register(name)}
          placeholder={placeholder}
          className={inputClasses}
        />
      )}
      {errors[name] && (
        <p className="mt-1 text-sm text-red-600">{errors[name].message}</p>
      )}
    </div>
  );
}

export default FormField;