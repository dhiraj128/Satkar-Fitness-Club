'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { SATKAR_DATA, buildWhatsAppLink } from '@/data/satkarFitnessData';
import MobileMenu from './MobileMenu';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Training', href: '#training' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-3 shadow-xl'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="#" className="group flex flex-col focus:outline-none focus:ring-2 focus:ring-accentLime rounded p-1">
            <div className="flex items-center space-x-2">
              <span className="font-heading text-xl sm:text-2xl font-extrabold tracking-wider text-white group-hover:text-accentLime transition-colors">
                SATKAR <span className="text-accentLime">FITNESS</span> CLUB
              </span>
            </div>
            <span className="text-[10px] tracking-[0.25em] text-textMuted uppercase font-semibold">
              {SATKAR_DATA.tagline} · {SATKAR_DATA.shortName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-whiteClean/80 hover:text-accentLime transition-colors uppercase tracking-wider focus:outline-none focus:text-accentLime"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={`tel:${SATKAR_DATA.primaryPhoneRaw}`}
              className="p-2 rounded-full border border-white/10 text-whiteClean hover:border-accentLime hover:text-accentLime transition-all"
              aria-label="Call Satkar Fitness Club"
              title="Call Gym"
            >
              <Phone size={18} />
            </a>
            <a
              href={buildWhatsAppLink("Hi Satkar Fitness Club, I would like to know more about membership.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accentLime text-bgDark font-heading font-bold text-xs uppercase px-5 py-2.5 rounded hover:bg-accentLime/90 transition-all transform hover:scale-105 glow-accent focus:outline-none focus:ring-2 focus:ring-white"
            >
              JOIN / ENQUIRE
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2.5 rounded-lg border border-white/10 text-white hover:text-accentLime hover:border-accentLime transition-colors focus:outline-none focus:ring-2 focus:ring-accentLime"
            aria-label="Open Navigation Menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        links={navLinks}
      />
    </>
  );
}
