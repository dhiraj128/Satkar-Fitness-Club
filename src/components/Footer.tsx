'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, Instagram, Star } from 'lucide-react';
import { SATKAR_DATA } from '@/data/satkarFitnessData';

export default function Footer() {
  const footerLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Training', href: '#training' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-secondaryDark pt-16 pb-28 md:pb-12 border-t border-white/10 text-whiteClean">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5">
            <Link href="#" className="inline-block mb-4">
              <span className="font-heading text-2xl font-extrabold tracking-wider text-white">
                SATKAR <span className="text-accentLime">FITNESS</span> CLUB
              </span>
              <span className="block text-[10px] tracking-[0.25em] text-textMuted uppercase font-semibold mt-1">
                {SATKAR_DATA.tagline} · {SATKAR_DATA.shortName}
              </span>
            </Link>

            <p className="text-sm text-textMuted max-w-sm mb-6 leading-relaxed">
              A fitness destination in Purani Bazar, Muzaffarpur providing modern equipment, supportive trainers, and a disciplined, clean environment.
            </p>

            <div className="flex items-center space-x-2 text-xs text-amber-400 bg-cardDark/80 px-3.5 py-2 rounded-lg border border-white/5 inline-flex">
              <Star size={14} className="fill-amber-400" />
              <span className="font-bold text-white">{SATKAR_DATA.rating}★</span>
              <span className="text-textMuted">• {SATKAR_DATA.reviewCount} Verified Google Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-accentLime mb-4">
              NAVIGATION
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-textMuted hover:text-accentLime transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="md:col-span-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-accentLime mb-4">
              CONTACT & LOCATION
            </h3>
            <div className="space-y-3 text-sm text-textMuted">
              <div className="flex items-start space-x-2.5">
                <MapPin size={16} className="text-accentLime flex-shrink-0 mt-1" />
                <span>{SATKAR_DATA.shortLocation}</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone size={16} className="text-accentLime flex-shrink-0" />
                <a
                  href={`tel:${SATKAR_DATA.primaryPhoneRaw}`}
                  className="hover:text-white font-mono"
                >
                  {SATKAR_DATA.primaryPhone}
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Instagram size={16} className="text-accentLime flex-shrink-0" />
                <a
                  href={SATKAR_DATA.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white font-mono"
                >
                  {SATKAR_DATA.instagramUsername}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-textMuted gap-4">
          <p>© 2026 Satkar Fitness Club. All rights reserved.</p>
          <p className="text-[11px]">
            Satkar Complex, Sabji Mandi Rd, opposite Central Bank of India, Purani Bazar, Musahri, Muzaffarpur, Bihar 842001
          </p>
        </div>

      </div>
    </footer>
  );
}
