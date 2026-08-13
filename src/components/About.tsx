'use client';

import React from 'react';
import Image from 'next/image';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { SATKAR_DATA } from '@/data/satkarFitnessData';

export default function About() {
  const highlights = [
    "Modern equipment",
    "Branded equipment",
    "Advanced equipment",
    "Supportive trainers",
    "Clean facilities",
    "Comfortable environment",
    "Disciplined atmosphere",
    "Women-friendly environment"
  ];

  return (
    <section id="about" className="py-20 bg-bgDark border-b border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
              <span>ABOUT SATKAR FITNESS CLUB</span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase tracking-tight leading-[1.08] mb-6">
              MORE THAN <br />
              <span className="text-accentLime">A GYM.</span>
            </h2>

            <p className="text-base sm:text-lg text-whiteClean/80 leading-relaxed mb-8">
              Satkar Fitness Club is a fitness destination in Purani Bazar, Muzaffarpur, offering modern equipment, professional guidance and a clean, motivating environment for people working toward their fitness goals.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center space-x-3 bg-secondaryDark/60 border border-white/5 px-4 py-3 rounded-lg">
                  <CheckCircle2 size={18} className="text-accentLime flex-shrink-0" />
                  <span className="text-sm font-semibold text-whiteClean">{item}</span>
                </div>
              ))}
            </div>

            {/* Factual note badge */}
            <div className="inline-flex items-center space-x-2 text-xs text-textMuted bg-cardDark/80 border border-white/10 px-4 py-2.5 rounded-lg">
              <ShieldCheck size={16} className="text-accentLime flex-shrink-0" />
              <span>Verified 4.6★ rating across 366+ local Google reviews</span>
            </div>
          </div>

          {/* Right Column: Visual Feature Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl group">
              <div className="relative h-[420px] sm:h-[480px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=80"
                  alt="Satkar Fitness Club Facility"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bgDark via-bgDark/40 to-transparent" />
              </div>

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 glass-card p-5 rounded-xl border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-heading text-lg font-bold text-white uppercase">SATKAR COMPLEX</div>
                    <div className="text-xs text-textMuted">Sabji Mandi Rd, Purani Bazar, Muzaffarpur</div>
                  </div>
                  <div className="bg-accentLime text-bgDark font-heading font-extrabold px-3 py-1.5 rounded text-xs">
                    4.6 ★
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
