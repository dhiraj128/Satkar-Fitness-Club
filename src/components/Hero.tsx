'use client';

import React from 'react';
import Image from 'next/image';
import { Star, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { SATKAR_DATA, buildWhatsAppLink } from '@/data/satkarFitnessData';
import QuickActions from './QuickActions';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-24 pb-0 bg-bgDark overflow-hidden">
      {/* Background Image with Dark Cinematic Gradients */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85"
          alt="Satkar Fitness Club Training Environment"
          fill
          priority
          className="object-cover object-center opacity-40 mix-blend-luminosity scale-105 transition-transform duration-1000"
        />
        {/* Layered overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-bgDark via-bgDark/80 to-bgDark/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-bgDark via-bgDark/70 to-transparent" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-accentLime/10 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          {/* Label Badge */}
          <div className="inline-flex items-center space-x-2 bg-cardDark/90 border border-white/15 px-3.5 py-1.5 rounded-full mb-6 text-xs font-semibold tracking-wider text-accentLime">
            <span className="w-2 h-2 rounded-full bg-accentLime animate-ping" />
            <span>SATKAR FITNESS CLUB · MUZAFFARPUR</span>
          </div>

          {/* Editorial Main Heading */}
          <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-white leading-[1.05] mb-6">
            TRAIN HARD. <br />
            <span className="text-accentLime">STAY DISCIPLINED.</span>
          </h1>

          {/* Supporting text */}
          <p className="text-base sm:text-lg text-whiteClean/80 max-w-2xl leading-relaxed mb-8 font-normal">
            Modern equipment. Supportive trainers. A clean and motivating environment built for every fitness journey.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
            <a
              href="#enquire"
              className="inline-flex items-center justify-center space-x-3 bg-accentLime text-bgDark font-heading font-extrabold text-sm uppercase px-8 py-4 rounded hover:bg-accentLime/90 transition-all transform hover:-translate-y-0.5 glow-accent focus:outline-none focus:ring-2 focus:ring-white"
            >
              <span>START YOUR FITNESS JOURNEY</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center bg-cardDark/90 border border-white/20 text-white font-heading font-bold text-sm uppercase px-7 py-4 rounded hover:border-accentLime hover:text-accentLime transition-all"
            >
              EXPLORE SERVICES
            </a>
          </div>

          {/* Trust badges and Opening Status */}
          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-sm">
            {/* Google Rating */}
            <div className="flex items-center space-x-3 bg-cardDark/60 border border-white/10 px-4 py-2 rounded-lg">
              <div className="flex items-center text-amber-400">
                <Star size={18} className="fill-amber-400" />
                <span className="font-heading font-bold text-white ml-1 text-base">{SATKAR_DATA.rating}★</span>
              </div>
              <span className="text-xs text-textMuted border-l border-white/10 pl-3">
                <strong className="text-white font-semibold">{SATKAR_DATA.reviewCount}</strong> Google Reviews
              </span>
            </div>

            {/* Listing Hours indicator */}
            <div className="flex items-center space-x-2 text-xs text-textMuted bg-cardDark/60 border border-white/10 px-4 py-2 rounded-lg">
              <Clock size={16} className="text-accentLime" />
              <span>{SATKAR_DATA.openingHours}</span>
            </div>

            {/* Safe environment note */}
            <div className="flex items-center space-x-2 text-xs text-textMuted">
              <ShieldCheck size={16} className="text-accentLime" />
              <span>Safe & Clean Gym for Everyone</span>
            </div>
          </div>

          {/* Sample Photo Notice */}
          <p className="mt-4 text-[11px] text-textMuted/70 italic">
            * Note: Sample fitness imagery used for web presentation. Official photographs easily updated.
          </p>
        </div>
      </div>

      {/* High-conversion Quick Actions strip at the bottom of hero */}
      <div className="relative z-20">
        <QuickActions />
      </div>
    </section>
  );
}
