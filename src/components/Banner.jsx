'use client';

import React, { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import Link from 'next/link';

export default function Banner() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = ['HOME', 'ITEMS']

  // const navItems = ['HOME', 'ITEMS', 'PORTFOLIO', 'ABOUT', 'TEAM', 'CONTACT'];

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image with Overlay using CSS */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/banner.png')`
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <nav className="max-w-[1440px] mx-auto py-4 px-5">
          <div className="flex items-center justify-between">
            <div className="text-white">
              <h1 className="text-2xl md:text-3xl font-serif italic font-bold">Dreams</h1>
            </div>

            <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  href={`${item.toLowerCase()}`}
                  className="text-white text-sm font-medium tracking-wide hover:text-orange-300 transition-all duration-200 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-orange-300 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item}
                </Link>
              ))}

              <Link href={'/login'} className='btn'>Login</Link>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4">
              <div className="flex flex-col space-y-4">
                {navItems.map((item, index) => (
                  <Link
                    key={index}
                    href={`#${item.toLowerCase()}`}
                    className="text-white text-sm font-medium tracking-wide hover:text-gray-300 transition-all duration-200 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </nav>

        <div className="flex min-h-[calc(100vh-100px)] items-center justify-center px-6 py-20 md:py-32 lg:py-40">
          <div className="text-center max-w-3xl">
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6">
              BUILD THE WEBSITE OF<br />YOUR DREAMS
            </h2>
            
            <div className="flex justify-center mb-8">
              <div className="h-1 w-20 bg-blue-400"></div>
            </div>

            <p className="text-white text-base md:text-lg lg:text-xl opacity-90 max-w-xl mx-auto">
              We are a digital agency that believes in building things that are meaningful.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}