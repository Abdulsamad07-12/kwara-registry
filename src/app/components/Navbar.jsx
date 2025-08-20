'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    function handleButtonClick() {
        setIsOpen(!isOpen);
    }

  return (
    <motion.nav 
      className="fixed top-0 left-0 w-full bg-primary-900 bg-opacity-90 backdrop-blur-md shadow-lg z-50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <motion.div
              className="text-2xl font-bold text-neutral-50 flex items-center"
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src="/images/new_logo.png" 
                alt="Kwara State Logo" 
                className="h-12 mr-2"
              />
              KWACEM
            </motion.div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link href="/about" className="text-neutral-100 hover:text-complementary-500 transition-colors">
              About
            </Link>
            <Link href="/register" className="text-neutral-100 hover:text-complementary-500 transition-colors">
              Register
            </Link>
            <Link href="/privacy" className="text-neutral-100 hover:text-complementary-500 transition-colors">
              Privacy
            </Link>
            <Link href="/admin/login" className="text-neutral-100 hover:text-complementary-500 transition-colors">
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={handleButtonClick} className="text-neutral-100 hover:text-complementary-500">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary-800">
          <Link href="/about" className="block px-4 py-2 text-neutral-100 hover:bg-primary-700">
            About
          </Link>
          <Link href="/register" className="block px-4 py-2 text-neutral-100 hover:bg-primary-700">
            Register
          </Link>
          <Link href="/privacy" className="block px-4 py-2 text-neutral-100 hover:bg-primary-700">
            Privacy
          </Link>
          <Link href="/admin/login" className="block px-4 py-2 text-neutral-100 hover:bg-primary-700">
            Admin
          </Link>
        </div>
      )}
    </motion.nav>
  );
}