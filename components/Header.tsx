'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full px-6 py-8 flex justify-between items-center max-w-7xl mx-auto relative z-50">
      <Link href="/" className="flex flex-col">
        <h1 className="text-2xl font-bold tracking-tight text-kraft-brown">KRAFT AGENCY</h1>
        <span className="text-xs tracking-widest text-gray-500 uppercase mt-1">Galway, Ireland</span>
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 text-sm font-medium text-kraft-brown/80 items-center">
        <Link href="/" className="hover:text-kraft-accent transition-colors">
          Home
        </Link>
        <Link href="/services" className="hover:text-kraft-accent transition-colors">
          Services
        </Link>
        <Link href="/locations" className="hover:text-kraft-accent transition-colors">
          Locations
        </Link>
        <Link href="/about" className="hover:text-kraft-accent transition-colors">
          About
        </Link>
        <Link href="/contact" className="hover:text-kraft-accent transition-colors">
          Contact
        </Link>
        <a
          href="tel:+353891234567"
          className="flex items-center gap-2 bg-kraft-accent text-white px-4 py-2 rounded-lg hover:bg-kraft-accent/90 transition-colors"
        >
          <Phone size={16} />
          <span>Call Now</span>
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-kraft-brown"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-24 left-0 w-full bg-kraft-cream shadow-xl p-6 flex flex-col gap-4 md:hidden border-t border-kraft-tan">
          <Link href="/" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link href="/services" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
            Services
          </Link>
          <Link href="/locations" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
            Locations
          </Link>
          <Link href="/about" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link href="/contact" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
            Contact
          </Link>
          <a
            href="tel:+353891234567"
            className="flex items-center gap-2 bg-kraft-accent text-white px-4 py-3 rounded-lg justify-center"
          >
            <Phone size={18} />
            <span>Call Now</span>
          </a>
        </div>
      )}
    </nav>
  );
}
