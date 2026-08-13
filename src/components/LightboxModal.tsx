'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '@/data/satkarFitnessData';

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export default function LightboxModal({
  item,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount
}: LightboxModalProps) {
  // Key bindings & scroll lock
  useEffect(() => {
    if (!item) return;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Image preview: ${item.title}`}
    >
      {/* Container preventing backdrop click close inside box */}
      <div
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Controls */}
        <div className="w-full flex items-center justify-between py-3 px-2 border-b border-white/10 text-white mb-2">
          <div>
            <span className="font-heading font-bold text-sm sm:text-base text-accentLime uppercase">
              {item.category}
            </span>
            <span className="text-xs text-textMuted ml-3 font-mono">
              {currentIndex + 1} / {totalCount}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full border border-white/10 text-white hover:text-accentLime hover:border-accentLime transition-colors focus:outline-none focus:ring-2 focus:ring-accentLime"
            aria-label="Close Lightbox (Esc)"
            title="Close (Esc)"
          >
            <X size={24} />
          </button>
        </div>

        {/* Main Image Container */}
        <div className="relative w-full h-[55vh] sm:h-[70vh] rounded-lg overflow-hidden border border-white/10 bg-black/40">
          <Image
            src={item.imageUrl}
            alt={item.alt}
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Caption & Navigation Controls */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between pt-4 gap-4">
          <div>
            <h3 className="font-heading text-lg font-bold text-white uppercase">{item.title}</h3>
            <p className="text-xs text-textMuted">{item.alt}</p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onPrev}
              className="p-3 rounded-full border border-white/15 bg-cardDark text-white hover:border-accentLime hover:text-accentLime transition-all focus:outline-none focus:ring-2 focus:ring-accentLime"
              aria-label="Previous Image"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={onNext}
              className="p-3 rounded-full border border-white/15 bg-cardDark text-white hover:border-accentLime hover:text-accentLime transition-all focus:outline-none focus:ring-2 focus:ring-accentLime"
              aria-label="Next Image"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
