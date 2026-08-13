'use client';

import React from 'react';
import { Phone, MessageSquare, MapPin } from 'lucide-react';
import { SATKAR_DATA, buildWhatsAppLink } from '@/data/satkarFitnessData';

export default function QuickActions() {
  return (
    <div className="w-full bg-secondaryDark/90 border-y border-white/10 py-4 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {/* CALL */}
        <a
          href={`tel:${SATKAR_DATA.primaryPhoneRaw}`}
          className="flex items-center justify-between p-3.5 bg-cardDark/90 border border-white/10 rounded-lg hover:border-accentLime/80 transition-all group"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-accentLime/10 border border-accentLime/30 flex items-center justify-center text-accentLime group-hover:bg-accentLime group-hover:text-bgDark transition-colors">
              <Phone size={18} />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-textMuted">CALL NOW</div>
              <div className="font-heading font-bold text-sm text-white group-hover:text-accentLime transition-colors">
                {SATKAR_DATA.primaryPhone}
              </div>
            </div>
          </div>
          <span className="text-accentLime font-mono text-sm opacity-0 group-hover:opacity-100 transition-opacity">→</span>
        </a>

        {/* WHATSAPP */}
        <a
          href={buildWhatsAppLink("Hi Satkar Fitness Club, I would like to know more about membership.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-3.5 bg-cardDark/90 border border-white/10 rounded-lg hover:border-accentLime/80 transition-all group"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-accentLime/10 border border-accentLime/30 flex items-center justify-center text-accentLime group-hover:bg-accentLime group-hover:text-bgDark transition-colors">
              <MessageSquare size={18} />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-textMuted">WHATSAPP</div>
              <div className="font-heading font-bold text-sm text-white group-hover:text-accentLime transition-colors">
                Chat with us
              </div>
            </div>
          </div>
          <span className="text-accentLime font-mono text-sm opacity-0 group-hover:opacity-100 transition-opacity">→</span>
        </a>

        {/* DIRECTIONS */}
        <a
          href={SATKAR_DATA.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-3.5 bg-cardDark/90 border border-white/10 rounded-lg hover:border-accentLime/80 transition-all group"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-accentLime/10 border border-accentLime/30 flex items-center justify-center text-accentLime group-hover:bg-accentLime group-hover:text-bgDark transition-colors">
              <MapPin size={18} />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-textMuted">DIRECTIONS</div>
              <div className="font-heading font-bold text-sm text-white group-hover:text-accentLime transition-colors truncate max-w-[170px] xs:max-w-none">
                Satkar Complex, Purani Bazar
              </div>
            </div>
          </div>
          <span className="text-accentLime font-mono text-sm opacity-0 group-hover:opacity-100 transition-opacity">→</span>
        </a>
      </div>
    </div>
  );
}
