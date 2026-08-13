'use client';

import React from 'react';
import Image from 'next/image';
import { Instagram as InstagramIcon, ExternalLink } from 'lucide-react';
import { SATKAR_DATA } from '@/data/satkarFitnessData';

export default function Instagram() {
  const instaGrid = [
    "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <section className="py-20 bg-secondaryDark border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-cardDark border border-white/15 rounded-2xl p-8 sm:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
                <InstagramIcon size={16} />
                <span>INSTAGRAM COMMUNITY</span>
              </div>

              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight leading-[1.08] mb-4">
                FOLLOW <br />
                <span className="text-accentLime">SATKAR FITNESS CLUB.</span>
              </h2>

              <p className="text-sm sm:text-base text-textMuted mb-6">
                Stay updated with training highlights, workout motivation, and gym atmosphere from Purani Bazar · Muzaffarpur.
              </p>

              <div className="flex items-center space-x-4 mb-8">
                <span className="font-mono text-sm font-bold text-white bg-secondaryDark px-4 py-2 rounded border border-white/10">
                  {SATKAR_DATA.instagramUsername}
                </span>
                <span className="text-xs text-textMuted">Official Instagram Profile</span>
              </div>

              <a
                href={SATKAR_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-accentLime text-bgDark font-heading font-extrabold text-sm uppercase px-8 py-4 rounded hover:bg-accentLime/90 transition-all glow-accent"
              >
                <span>FOLLOW ON INSTAGRAM ↗</span>
              </a>
            </div>

            {/* Right Visual Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              {instaGrid.map((imgUrl, i) => (
                <a
                  key={i}
                  href={SATKAR_DATA.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative h-36 sm:h-44 rounded-lg overflow-hidden border border-white/10 group"
                >
                  <Image
                    src={imgUrl}
                    alt="Satkar Fitness Club Instagram Preview"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-bgDark/40 group-hover:bg-bgDark/10 transition-colors flex items-center justify-center">
                    <InstagramIcon className="text-white opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-110" size={28} />
                  </div>
                </a>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
