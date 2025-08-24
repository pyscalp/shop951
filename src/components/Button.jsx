import { motion } from 'framer-motion';
import React from 'react';

/**
 * Reusable Button component with different variants and sizes.
 * @param {Object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline' | 'ghost'} [props.variant='primary'] - The button's visual style.
 * @param {'sm' | 'md' | 'lg'} [props.size='md'] - The button's size.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {Function} [props.onClick] - Click handler function.
 * @param {'button' | 'submit' | 'reset'} [props.type='button'] - The button's type attribute.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @returns {JSX.Element} The Button component.
 */
function Button({ variant = 'primary', size = 'md', className = '', children, onClick, type = 'button', disabled = false }) {
  const baseStyles = 'font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-secondary focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-primary focus:ring-secondary',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
    ghost: 'text-primary hover:bg-primary/10 focus:ring-primary',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${disabledStyles} ${className}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}

export default Button;