import React, { useState } from 'react';
import logo from '../assets/images/logo.jpg';

const Header = () => {
  // State to manage the mobile menu's open/closed status
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Array for navigation links to keep the code DRY
  const navLinks = [
    { href: '/services', text: 'Servicios Principales' },
    { href: '/solutions', text: 'Soluciones Avanzadas' },
    { href: '/about', text: 'Sobre Nosotros' },
    { href: '/careers', text: 'Trabaja con Nosotros' },
    { href: '/contact', text: 'Contacto' },
  ];

  return (
    <div className="bg-white font-inter ">
      <div className="py-6 px-4 md:px-[60px]">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <div className="flex-shrink-0">
            <img src={logo} className='w-[141.19px] h-[32px]' alt="" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.text}
                href={link.href}
                className="font-medium font-inter text-lg leading-6 tracking-[0.25%] text-[#002EFF]"
              >
                {link.text}
                {/* Underline animation */}
                {/* <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span> */}
              </a>
            ))}
          </nav>

          {/* Hamburger Menu Button (visible on mobile) */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-blue-900 hover:text-blue-700 focus:outline-none"
              aria-label="Toggle menu"
            >
              {/* Icon changes based on menu state */}
              {isMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
          
        </div>
      </div>

      {/* Mobile Navigation Menu (conditionally rendered) */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.text}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-blue-900 hover:text-white hover:bg-blue-800 transition-colors"
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;