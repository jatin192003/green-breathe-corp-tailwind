'use client';

import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: 'HOME', href: '/' },
    { name: 'HEALTH BENEFITS', href: '/health-benefits' },
    { name: 'WHAT WE DO', href: '/what-we-do' },
    { name: 'SECTORS WE FOCUS ON', href: '#' },
    { name: 'ABOUT US', href: '/aboutus' },
    { name: 'INVESTOR RELATIONS', href: '#' },
    { name: 'RESEARCH PARTNERSHIPS', href: '#' },
    { name: 'FAQS', href: '/faq' },
    { name: 'INSIGHTS & MEDIA', href: '#' },
    { name: 'CONTACT US', href: '/contactus' },
  ];

  return (
    <header className="h-[120px] sticky top-0 bg-white flex items-center justify-between px-4 shadow-md z-50 relative">
      {/* Logo on the left */}
      <div className="shrink-0">
        <img
          src="/images/logo.webp"
          alt="Breathe Green Design Corp Logo"
          className="h-12 sm:h-16 w-auto"
        />
      </div>

      {/* Centered text */}
      <div className="text-center flex-1 mx-4">
        <h1 className="text-lg sm:text-lg md:text-xl lg:text-2xl font-bold text-[#457b2f] leading-tight">
          The Breathe Green Design Corp.
        </h1>
        <p className="text-xs sm:text-sm lg:text-base text-gray-600 mt-1">
          We are a people+planet friendly US benefit corporation
        </p>
      </div>

      {/* Hamburger menu on the right */}
      <div className="flex items-center shrink-0 cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <span className="hidden lg:inline text-lg font-medium mr-2 text-black">MENU</span>
        <button
          className="flex flex-col justify-center items-center w-8 h-8 space-y-1 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-800 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>
      </div>

      {/* Dropdown Menu */}
      <div className={`absolute top-[120px] right-0 w-[300px] bg-[#457b2f] shadow-lg py-10 px-10 flex flex-col overflow-y-auto transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <nav className="flex flex-col space-y-4">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-white text-xs font-bold hover:text-gray-200 uppercase tracking-wide font-roboto"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
