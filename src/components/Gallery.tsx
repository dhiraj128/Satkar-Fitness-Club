'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Maximize2 } from 'lucide-react';
import { SATKAR_DATA, GalleryItem } from '@/data/satkarFitnessData';
import LightboxModal from './LightboxModal';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = activeCategory === 'All'
    ? SATKAR_DATA.galleryImages
    : SATKAR_DATA.galleryImages.filter(img => img.category === activeCategory);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! === 0 ? filteredImages.length - 1 : prev! - 1));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! === filteredImages.length - 1 ? 0 : prev! + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-bgDark border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
            <span>FACILITY GALLERY</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
            INSIDE <span className="text-accentLime">SATKAR FITNESS.</span>
          </h2>
          <p className="text-sm text-textMuted mt-3">
            Explore our gym environment, equipment, and training zones.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {SATKAR_DATA.galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase transition-all font-heading ${
                activeCategory === cat
                  ? 'bg-accentLime text-bgDark shadow-lg glow-accent'
                  : 'bg-cardDark text-textMuted hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((img, idx) => (
            <div
              key={img.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative h-64 rounded-xl overflow-hidden border border-white/10 bg-cardDark cursor-pointer transform transition-all duration-300 hover:-translate-y-1 hover:border-accentLime/80"
            >
              <Image
                src={img.imageUrl}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bgDark/90 via-bgDark/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

              {/* Overlay Content */}
              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="flex justify-end">
                  <div className="w-8 h-8 rounded-full bg-bgDark/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:text-accentLime group-hover:border-accentLime transition-colors">
                    <Maximize2 size={14} />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-accentLime uppercase tracking-wider font-mono">
                    {img.category}
                  </span>
                  <h3 className="font-heading text-sm font-bold text-white uppercase truncate">
                    {img.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Notice Disclaimer */}
        <p className="mt-8 text-center text-xs text-textMuted italic">
          * Demonstrational fitness photographs. Easily updated with official Satkar Fitness Club images.
        </p>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <LightboxModal
          item={filteredImages[lightboxIndex]}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
          currentIndex={lightboxIndex}
          totalCount={filteredImages.length}
        />
      )}
    </section>
  );
}
