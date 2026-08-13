'use client';

import React from 'react';
import { SATKAR_DATA } from '@/data/satkarFitnessData';
import ServiceCard from './ServiceCard';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-bgDark border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
              <span>OUR SERVICES</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight">
              COMPREHENSIVE <span className="text-accentLime">FITNESS.</span>
            </h2>
          </div>
          <p className="text-sm text-textMuted max-w-md mt-4 md:mt-0">
            Satkar Fitness Club offers 10 primary fitness services tailored for all levels of experience in Muzaffarpur.
          </p>
        </div>

        {/* 10 Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SATKAR_DATA.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

      </div>
    </section>
  );
}
