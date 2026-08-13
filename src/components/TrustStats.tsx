'use client';

import React from 'react';
import { SATKAR_DATA } from '@/data/satkarFitnessData';

export default function TrustStats() {
  const stats = [
    {
      value: `${SATKAR_DATA.rating}★`,
      label: "Google Rating",
      subtext: "Based on verified Google feedback"
    },
    {
      value: `${SATKAR_DATA.reviewCount}+`,
      label: "Google Reviews",
      subtext: "Highest rated gym in Purani Bazar"
    },
    {
      value: "10",
      label: "Fitness Services",
      subtext: "Aerobics, CrossFit, Zumba & more"
    },
    {
      value: "1 HR",
      label: "Typical Visit — up to 1 hr",
      subtext: "Optimal workout time allocation"
    }
  ];

  return (
    <section className="bg-secondaryDark py-12 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-cardDark/80 p-6 rounded-xl border border-white/5 flex flex-col justify-between hover:border-accentLime/40 transition-colors"
            >
              <div>
                <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-accentLime tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="font-heading font-bold text-sm sm:text-base text-white uppercase tracking-wider mb-1">
                  {stat.label}
                </div>
              </div>
              <p className="text-xs text-textMuted mt-2">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
