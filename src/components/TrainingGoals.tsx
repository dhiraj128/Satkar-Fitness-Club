'use client';

import React from 'react';
import { SATKAR_DATA, buildWhatsAppLink } from '@/data/satkarFitnessData';
import { Trophy, Activity, Dumbbell, ArrowUpRight } from 'lucide-react';

export default function TrainingGoals() {
  const goalIcons = [Trophy, Activity, Dumbbell];

  return (
    <section className="py-20 bg-bgDark border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
            <span>FITNESS GOALS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase tracking-tight">
            WHAT IS YOUR <span className="text-accentLime">GOAL?</span>
          </h2>
          <p className="text-sm text-textMuted mt-3">
            Satkar Fitness Club provides guidance and equipment supporting key fitness outcomes.
          </p>
        </div>

        {/* 3 Training Goal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SATKAR_DATA.trainingGoals.map((goal, idx) => {
            const IconComp = goalIcons[idx] || Dumbbell;
            const message = `Hi Satkar Fitness Club, my primary goal is ${goal.title.toLowerCase()}. I would like to know how your gym can support me.`;

            return (
              <div
                key={goal.id}
                className="bg-cardDark p-8 rounded-xl border border-white/10 flex flex-col justify-between hover:border-accentLime/80 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-secondaryDark border border-white/10 flex items-center justify-center text-accentLime mb-6 group-hover:bg-accentLime group-hover:text-bgDark transition-colors">
                    <IconComp size={24} />
                  </div>

                  <h3 className="font-heading text-xl font-extrabold text-white uppercase tracking-tight mb-3 group-hover:text-accentLime transition-colors">
                    {goal.title}
                  </h3>

                  <p className="text-sm text-textMuted leading-relaxed mb-6">
                    {goal.description}
                  </p>
                </div>

                <a
                  href={buildWhatsAppLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between text-xs font-bold font-heading text-white uppercase pt-4 border-t border-white/5 group-hover:text-accentLime transition-colors"
                >
                  <span>ASK ABOUT {goal.title}</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
