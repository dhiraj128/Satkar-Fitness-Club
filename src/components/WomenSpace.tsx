'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, HeartHandshake, Sparkles, ArrowRight } from 'lucide-react';
import { buildWhatsAppLink } from '@/data/satkarFitnessData';

export default function WomenSpace() {
  const whatsappMessage = "Hi Satkar Fitness Club, I would like to know more about workouts and the environment for women at your gym.";

  return (
    <section className="py-20 bg-secondaryDark border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Side */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <div className="relative h-[380px] sm:h-[450px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1000&q=80"
                  alt="Women Fitness Environment at Satkar Fitness Club"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bgDark via-bgDark/20 to-transparent" />
              </div>
              
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-cardDark/90 backdrop-blur-md rounded-xl border border-white/10 flex items-center space-x-3">
                <ShieldCheck className="text-accentLime flex-shrink-0" size={24} />
                <div className="text-xs text-whiteClean">
                  <strong>Safe & Welcoming Atmosphere:</strong> Highlighted as a comfortable gym environment in verified Google reviews.
                </div>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
              <span>A COMFORTABLE SPACE</span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight leading-[1.08] mb-6">
              TRAIN WITH <br />
              <span className="text-accentLime">CONFIDENCE.</span>
            </h2>

            <p className="text-base sm:text-lg text-whiteClean/80 leading-relaxed mb-8">
              Satkar Fitness Club provides a comfortable and welcoming environment for women, making fitness more accessible and confidence-driven.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-center space-x-3 bg-cardDark p-3.5 rounded-lg border border-white/5">
                <HeartHandshake className="text-accentLime" size={18} />
                <span className="text-sm font-semibold text-white">Clean & Respectful Atmosphere</span>
              </div>
              <div className="flex items-center space-x-3 bg-cardDark p-3.5 rounded-lg border border-white/5">
                <Sparkles className="text-accentLime" size={18} />
                <span className="text-sm font-semibold text-white">Supportive Staff & Guidance</span>
              </div>
            </div>

            <a
              href={buildWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-3 bg-accentLime text-bgDark font-heading font-extrabold text-sm uppercase px-7 py-4 rounded hover:bg-accentLime/90 transition-all glow-accent"
            >
              <span>ENQUIRE NOW</span>
              <ArrowRight size={18} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
