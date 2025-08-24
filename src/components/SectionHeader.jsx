import React from 'react';

/**
 * Reusable component for section headers.
 * @param {Object} props - Component props.
 * @param {string} props.title - The main title of the section.
 * @param {string} [props.subtitle] - An optional subtitle for the section.
 * @param {string} [props.className=''] - Additional CSS classes for the container.
 * @returns {JSX.Element} The SectionHeader component.
 */
function SectionHeader({ title, subtitle, className = '' }) {
  return (
    <div className={`text-center mb-12 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold mb-3 text-primary">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-lightText max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;