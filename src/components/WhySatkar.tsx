'use client';

import React from 'react';
import { SATKAR_DATA } from '@/data/satkarFitnessData';
import { Dumbbell, Users, Sparkles, Shield } from 'lucide-react';

export default function WhySatkar() {
  const icons = [Dumbbell, Users, Sparkles, Shield];

  return (
    <section className="py-20 bg-secondaryDark border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
            <span>WHY CHOOSE US</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
            BUILT FOR <span className="text-accentLime">RESULTS.</span>
          </h2>
          <p className="text-sm sm:text-base text-textMuted mt-3">
            Discover why local fitness enthusiasts rate Satkar Fitness Club 4.6★ in Muzaffarpur.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SATKAR_DATA.strengths.map((item, idx) => {
            const IconComp = icons[idx] || Dumbbell;
            return (
              <div
                key={item.number}
                className="bg-cardDark p-8 rounded-xl border border-white/10 flex flex-col justify-between hover:border-accentLime/80 transition-all hover:-translate-y-1 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-2xl font-bold text-accentLime">
                      {item.number}
                    </span>
                    <div className="w-12 h-12 rounded-lg bg-secondaryDark border border-white/10 flex items-center justify-center text-accentLime group-hover:bg-accentLime group-hover:text-bgDark transition-colors">
                      <IconComp size={22} />
                    </div>
                  </div>

                  <h3 className="font-heading text-lg font-extrabold text-white uppercase mb-3 group-hover:text-accentLime transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-textMuted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-whiteClean/70 group-hover:text-accentLime">
                  <span>VERIFIED STRENGTH</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
