'use client';

import React from 'react';
import Image from 'next/image';
import { Target, UserCheck, Award, ArrowRight } from 'lucide-react';
import { buildWhatsAppLink } from '@/data/satkarFitnessData';

export default function PersonalTraining() {
  const ptMessage = "Hi Satkar Fitness Club, I am interested in personal training. Please share the details.";

  return (
    <section id="training" className="py-24 bg-secondaryDark border-b border-white/10 relative overflow-hidden">
      {/* Background glowing ambient light */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accentLime/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Side */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <div className="relative h-[420px] sm:h-[500px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=80"
                  alt="Personal Training Support at Satkar Fitness Club"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bgDark via-bgDark/30 to-transparent" />
              </div>

              {/* Stat callout badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-cardDark/90 backdrop-blur-md p-5 rounded-xl border border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-accentLime/20 text-accentLime flex items-center justify-center font-bold">
                    <UserCheck size={20} />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-white uppercase">INDIVIDUAL FOCUS</div>
                    <div className="text-xs text-textMuted">Tailored guidance for your specific fitness goals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
              <span>PERSONAL TRAINING</span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase tracking-tight leading-[1.05] mb-6">
              TRAIN WITH <br />
              <span className="text-accentLime">PURPOSE.</span>
            </h2>

            <p className="text-base sm:text-lg text-whiteClean/80 leading-relaxed mb-8">
              Get focused training support designed around your individual fitness goals.
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-start space-x-3 p-4 bg-cardDark rounded-lg border border-white/5">
                <Target className="text-accentLime flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h3 className="text-sm font-bold text-white uppercase font-heading">GOAL-ORIENTED GUIDANCE</h3>
                  <p className="text-xs text-textMuted mt-1">Direct support focused on strength building, body transformation, or endurance goals.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 bg-cardDark rounded-lg border border-white/5">
                <Award className="text-accentLime flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h3 className="text-sm font-bold text-white uppercase font-heading">SUPPORTIVE ENVIRONMENT</h3>
                  <p className="text-xs text-textMuted mt-1">Professional trainers dedicated to maintaining a disciplined, safe, and motivating atmosphere.</p>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppLink(ptMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-3 bg-accentLime text-bgDark font-heading font-extrabold text-sm uppercase px-8 py-4 rounded hover:bg-accentLime/90 transition-all glow-accent"
            >
              <span>ENQUIRE ABOUT PERSONAL TRAINING</span>
              <ArrowRight size={18} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
