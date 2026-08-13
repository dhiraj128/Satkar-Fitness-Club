'use client';

import React from 'react';
import { Star, Quote, ExternalLink } from 'lucide-react';
import { SATKAR_DATA } from '@/data/satkarFitnessData';

export default function Reviews() {
  const googleSearchUrl = "https://www.google.com/search?q=Satkar+Fitness+Club+Purani+Bazar+Muzaffarpur";

  return (
    <section id="reviews" className="py-24 bg-secondaryDark border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
              <span>GOOGLE SOCIAL PROOF</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
              TRUSTED BY <br />
              <span className="text-accentLime">366+ REVIEWS.</span>
            </h2>
          </div>

          <div className="mt-6 md:mt-0 flex items-center space-x-4 bg-cardDark border border-white/10 p-4 rounded-xl">
            <div className="text-center">
              <div className="font-heading text-3xl font-extrabold text-accentLime">{SATKAR_DATA.rating}★</div>
              <div className="text-[10px] text-textMuted uppercase tracking-wider font-semibold">OVERALL RATING</div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div className="text-center">
              <div className="font-heading text-3xl font-extrabold text-white">{SATKAR_DATA.reviewCount}</div>
              <div className="text-[10px] text-textMuted uppercase tracking-wider font-semibold">VERIFIED REVIEWS</div>
            </div>
          </div>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {SATKAR_DATA.reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-cardDark p-8 rounded-xl border border-white/10 flex flex-col justify-between hover:border-accentLime/50 transition-colors relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={18} className="fill-amber-400" />
                    ))}
                  </div>
                  <Quote size={24} className="text-white/10 group-hover:text-accentLime/40 transition-colors" />
                </div>

                <p className="text-base text-whiteClean italic font-normal leading-relaxed mb-6">
                  “{rev.text}”
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-textMuted font-mono">
                <span>{rev.tag}</span>
                <span className="text-accentLime">Google Verified</span>
              </div>
            </div>
          ))}
        </div>

        {/* View Google Reviews Button */}
        <div className="text-center">
          <a
            href={googleSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-cardDark border border-white/20 text-white font-heading font-bold text-xs uppercase px-8 py-4 rounded hover:border-accentLime hover:text-accentLime transition-all"
          >
            <span>VIEW GOOGLE REVIEWS</span>
            <ExternalLink size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}
