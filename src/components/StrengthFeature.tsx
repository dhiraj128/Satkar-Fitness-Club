'use client';

import React from 'react';
import Image from 'next/image';
import { Dumbbell, Flame, Swords, Bike, Check } from 'lucide-react';

export default function StrengthFeature() {
  const highlights = [
    { title: "Weight Training", icon: Dumbbell, desc: "Modern branded equipment" },
    { title: "CrossFit", icon: Flame, desc: "High intensity functional training" },
    { title: "Kickboxing", icon: Swords, desc: "Technique and movement training" },
    { title: "Cycling", icon: Bike, desc: "Energetic cardio sessions" }
  ];

  return (
    <section className="py-24 bg-bgDark border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
              <span>STRENGTH & CONDITIONING</span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase tracking-tight leading-[1.05] mb-6">
              BUILD <br />
              <span className="text-accentLime">REAL STRENGTH.</span>
            </h2>

            <p className="text-base sm:text-lg text-whiteClean/80 leading-relaxed mb-8">
              Train consistently in a disciplined environment with modern and advanced equipment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div key={idx} className="bg-cardDark p-4 rounded-xl border border-white/10 flex items-start space-x-3">
                    <div className="w-9 h-9 rounded-lg bg-accentLime/10 text-accentLime flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IconComp size={18} />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-sm text-white uppercase">{item.title}</div>
                      <div className="text-xs text-textMuted">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="#services"
              className="inline-flex items-center space-x-2 bg-cardDark border border-white/20 text-white font-heading font-bold text-xs uppercase px-7 py-3.5 rounded hover:border-accentLime hover:text-accentLime transition-all"
            >
              <span>EXPLORE TRAINING</span>
              <span>↓</span>
            </a>
          </div>

          {/* Visual Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <div className="relative h-[400px] sm:h-[480px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80"
                  alt="Build Real Strength at Satkar Fitness Club"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-bgDark/90 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-cardDark/80 backdrop-blur-md rounded-lg border border-white/10 text-xs text-textMuted">
                Disciplined gym atmosphere with advanced strength training equipment in Purani Bazar, Muzaffarpur.
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
