import React from 'react';

/**
 * Reusable Card component for displaying content blocks.
 * @param {Object} props - Component props.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the card.
 * @returns {JSX.Element} The Card component.
 */
function Card({ className = '', children }) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
}

export default Card;