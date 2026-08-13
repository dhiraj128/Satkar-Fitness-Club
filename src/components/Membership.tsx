'use client';

import React from 'react';
import { MessageSquare, CheckCircle, Info } from 'lucide-react';
import { SATKAR_DATA, buildWhatsAppLink } from '@/data/satkarFitnessData';

export default function Membership() {
  const membershipMessage = "Hi Satkar Fitness Club, I would like to know about your current membership plans and pricing.";

  return (
    <section id="membership" className="py-24 bg-secondaryDark border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-cardDark border border-white/15 rounded-2xl p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-2xl">
          {/* Ambient glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-accentLime/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-3xl relative z-10">
            <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
              <span>MEMBERSHIP</span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight leading-[1.08] mb-6">
              FIND THE RIGHT <br />
              <span className="text-accentLime">OPTION FOR YOU.</span>
            </h2>

            <p className="text-base sm:text-lg text-whiteClean/80 leading-relaxed mb-8">
              Ask the Satkar Fitness Club team about current membership plans, pricing and available offers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="flex items-center space-x-3 bg-secondaryDark p-4 rounded-lg border border-white/5">
                <CheckCircle className="text-accentLime flex-shrink-0" size={18} />
                <span className="text-sm text-white font-medium">Flexible & Direct Inquiries</span>
              </div>
              <div className="flex items-center space-x-3 bg-secondaryDark p-4 rounded-lg border border-white/5">
                <CheckCircle className="text-accentLime flex-shrink-0" size={18} />
                <span className="text-sm text-white font-medium">Access to Modern Equipment</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={buildWhatsAppLink(membershipMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-3 bg-accentLime text-bgDark font-heading font-extrabold text-sm uppercase px-8 py-4 rounded hover:bg-accentLime/90 transition-all glow-accent"
              >
                <MessageSquare size={18} />
                <span>GET MEMBERSHIP DETAILS</span>
              </a>

              <a
                href={`tel:${SATKAR_DATA.primaryPhoneRaw}`}
                className="inline-flex items-center justify-center bg-secondaryDark border border-white/20 text-white font-heading font-bold text-sm uppercase px-7 py-4 rounded hover:border-accentLime hover:text-accentLime transition-all"
              >
                CALL {SATKAR_DATA.primaryPhone}
              </a>
            </div>

            <div className="mt-6 flex items-center space-x-2 text-xs text-textMuted">
              <Info size={14} className="text-accentLime flex-shrink-0" />
              <span>Direct pricing and offer details supplied directly by gym staff on WhatsApp or call.</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
