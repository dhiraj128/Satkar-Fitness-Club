'use client';

import React, { useEffect } from 'react';
import { X, Phone, MessageSquare, MapPin, Instagram } from 'lucide-react';
import { SATKAR_DATA, buildWhatsAppLink } from '@/data/satkarFitnessData';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { name: string; href: string }[];
}

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  // Body scroll locking when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-bgDark/98 backdrop-blur-2xl transition-all duration-300 md:hidden overflow-y-auto">
      {/* Header inside drawer */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
        <div className="flex flex-col">
          <span className="font-heading text-lg font-extrabold text-white">
            SATKAR <span className="text-accentLime">FITNESS</span> CLUB
          </span>
          <span className="text-[10px] tracking-widest text-textMuted uppercase">
            {SATKAR_DATA.tagline}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full border border-white/10 text-white hover:text-accentLime hover:border-accentLime transition-colors focus:outline-none focus:ring-2 focus:ring-accentLime"
          aria-label="Close menu"
        >
          <X size={24} />
        </button>
      </div>

      {/* Nav links */}
      <div className="flex-1 px-6 py-8 flex flex-col space-y-6">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={onClose}
            className="font-heading text-2xl font-bold text-whiteClean hover:text-accentLime transition-colors uppercase tracking-wide border-b border-white/5 pb-3 flex items-center justify-between"
          >
            <span>{link.name}</span>
            <span className="text-xs text-accentLime font-mono">→</span>
          </a>
        ))}

        {/* Quick action buttons inside mobile menu */}
        <div className="pt-6 space-y-3">
          <a
            href={buildWhatsAppLink("Hi Satkar Fitness Club, I would like to know about membership.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full flex items-center justify-center space-x-2 bg-accentLime text-bgDark font-heading font-bold text-sm uppercase py-3.5 rounded-lg shadow-lg hover:bg-accentLime/90 transition-all glow-accent"
          >
            <MessageSquare size={18} />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            href={`tel:${SATKAR_DATA.primaryPhoneRaw}`}
            onClick={onClose}
            className="w-full flex items-center justify-center space-x-2 bg-cardDark border border-white/10 text-white font-heading font-semibold text-sm uppercase py-3 rounded-lg hover:border-accentLime hover:text-accentLime transition-all"
          >
            <Phone size={18} />
            <span>Call 07277568289</span>
          </a>

          <a
            href={SATKAR_DATA.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full flex items-center justify-center space-x-2 bg-secondaryDark border border-white/5 text-textMuted text-xs py-2.5 rounded-lg hover:text-white transition-all"
          >
            <MapPin size={14} className="text-accentLime" />
            <span>Get Directions (Purani Bazar)</span>
          </a>
        </div>
      </div>

      {/* Footer in mobile menu */}
      <div className="px-6 py-6 border-t border-white/10 text-center text-xs text-textMuted">
        <div className="flex justify-center items-center space-x-4 mb-2">
          <a
            href={SATKAR_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-accentLime hover:underline"
          >
            <Instagram size={14} />
            <span>{SATKAR_DATA.instagramUsername}</span>
          </a>
        </div>
        <p>4.6★ Google Rating · 366 Reviews</p>
      </div>
    </div>
  );
}
