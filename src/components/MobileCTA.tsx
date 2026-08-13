'use client';

import React from 'react';
import { Phone, MessageSquare, Send } from 'lucide-react';
import { SATKAR_DATA, buildWhatsAppLink } from '@/data/satkarFitnessData';

export default function MobileCTA() {
  return (
    <aside
      aria-label="Quick Mobile Actions"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden glass-nav border-t border-white/10 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-3 gap-2">
        {/* CALL */}
        <a
          href={`tel:${SATKAR_DATA.primaryPhoneRaw}`}
          className="flex flex-col items-center justify-center py-2 px-1 bg-cardDark border border-white/10 rounded-lg text-white hover:border-accentLime hover:text-accentLime transition-colors"
        >
          <Phone size={18} className="text-accentLime mb-0.5" />
          <span className="font-heading text-[10px] font-bold uppercase tracking-wider">CALL</span>
        </a>

        {/* WHATSAPP */}
        <a
          href={buildWhatsAppLink("Hi Satkar Fitness Club, I would like to know more about membership.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 bg-accentLime text-bgDark rounded-lg font-bold hover:bg-accentLime/90 transition-colors shadow-md glow-accent"
        >
          <MessageSquare size={18} className="mb-0.5" />
          <span className="font-heading text-[10px] font-extrabold uppercase tracking-wider">WHATSAPP</span>
        </a>

        {/* ENQUIRE */}
        <a
          href="#enquire"
          className="flex flex-col items-center justify-center py-2 px-1 bg-cardDark border border-white/10 rounded-lg text-white hover:border-accentLime hover:text-accentLime transition-colors"
        >
          <Send size={18} className="text-accentLime mb-0.5" />
          <span className="font-heading text-[10px] font-bold uppercase tracking-wider">ENQUIRE</span>
        </a>
      </div>
    </aside>
  );
}
