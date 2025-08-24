import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS, SOCIAL_LINKS } from '../utils/constants';

/**
 * Footer component with navigation links and social media icons.
 * @returns {JSX.Element} The Footer component.
 */
function Footer() {
  return (
    <footer className="bg-primary text-white py-10 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Brand Info */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Toko Sendal</h3>
          <p className="text-sm text-gray-200">
            Kenyamanan dan gaya dalam setiap langkah. Temukan sandal impian Anda bersama kami.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Navigasi</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className="text-gray-200 hover:text-accent transition-colors duration-300"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Ikuti Kami</h4>
          <div className="flex justify-center md:justify-start space-x-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-200 hover:text-accent transition-colors duration-300"
                aria-label={link.name}
              >
                <link.icon size={24} />
              </a>
            ))}
          </div>
          <p className="text-sm text-gray-200 mt-6">
            &copy; {new Date().getFullYear()} Toko Sendal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;