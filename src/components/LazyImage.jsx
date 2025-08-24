import React from 'react';

/**
 * Component for lazy loading images.
 * @param {Object} props - Component props.
 * @param {string} props.src - The URL of the image.
 * @param {string} props.alt - The alt text for the image.
 * @param {string} [props.className=''] - Additional CSS classes for the image.
 * @returns {JSX.Element} The LazyImage component.
 */
function LazyImage({ src, alt, className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

export default LazyImage;