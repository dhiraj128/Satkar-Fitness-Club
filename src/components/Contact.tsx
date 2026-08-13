'use client';

import React from 'react';
import { MapPin, Phone, Clock, MessageSquare, Instagram as InstagramIcon, ExternalLink } from 'lucide-react';
import { SATKAR_DATA, buildWhatsAppLink } from '@/data/satkarFitnessData';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-bgDark border-b border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center space-x-2 text-accentLime text-xs font-bold uppercase tracking-widest mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accentLime" />
                <span>VISIT SATKAR FITNESS CLUB</span>
              </div>

              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight leading-[1.08] mb-8">
                YOUR NEXT <br />
                <span className="text-accentLime">WORKOUT STARTS HERE.</span>
              </h2>

              <div className="space-y-6 mb-8">
                {/* Location */}
                <div className="flex items-start space-x-4 bg-cardDark p-5 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-accentLime/10 text-accentLime flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xs font-bold text-white uppercase mb-1">ADDRESS</h3>
                    <p className="text-sm text-textMuted leading-relaxed">
                      {SATKAR_DATA.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4 bg-cardDark p-5 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-accentLime/10 text-accentLime flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xs font-bold text-white uppercase mb-1">PRIMARY PHONE</h3>
                    <a
                      href={`tel:${SATKAR_DATA.primaryPhoneRaw}`}
                      className="text-base font-bold text-white hover:text-accentLime transition-colors font-mono"
                    >
                      {SATKAR_DATA.primaryPhone}
                    </a>
                    <p className="text-xs text-textMuted mt-1">
                      (Instagram listed contact: {SATKAR_DATA.instagramPhone})
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start space-x-4 bg-cardDark p-5 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-accentLime/10 text-accentLime flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="font-heading text-xs font-bold text-white uppercase mb-1">OPENING HOURS</h3>
                    <p className="text-sm font-semibold text-accentLime font-mono">
                      {SATKAR_DATA.openingHours}
                    </p>
                    <p className="text-[11px] text-textMuted mt-1">
                      Schedule based on current Google business listing.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Action Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
              <a
                href={`tel:${SATKAR_DATA.primaryPhoneRaw}`}
                className="flex items-center justify-center space-x-2 bg-accentLime text-bgDark font-heading font-extrabold text-xs uppercase py-3 px-3 rounded hover:bg-accentLime/90 transition-all text-center"
              >
                <Phone size={14} />
                <span>CALL NOW</span>
              </a>

              <a
                href={buildWhatsAppLink("Hi Satkar Fitness Club, I would like to visit your gym.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-cardDark border border-white/15 text-white font-heading font-bold text-xs uppercase py-3 px-3 rounded hover:border-accentLime hover:text-accentLime transition-all text-center"
              >
                <MessageSquare size={14} />
                <span>WHATSAPP</span>
              </a>

              <a
                href={SATKAR_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-cardDark border border-white/15 text-white font-heading font-bold text-xs uppercase py-3 px-3 rounded hover:border-accentLime hover:text-accentLime transition-all text-center"
              >
                <MapPin size={14} />
                <span>DIRECTIONS</span>
              </a>

              <a
                href={SATKAR_DATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-cardDark border border-white/15 text-white font-heading font-bold text-xs uppercase py-3 px-3 rounded hover:border-accentLime hover:text-accentLime transition-all text-center"
              >
                <InstagramIcon size={14} />
                <span>INSTAGRAM</span>
              </a>
            </div>
          </div>

          {/* Interactive Map Visual */}
          <div className="lg:col-span-6 relative">
            <div className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden border border-white/15 bg-cardDark relative shadow-2xl">
              <iframe
                title="Satkar Fitness Club Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.8970425717316!2d85.3854!3d26.1209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbooDA3JzE1LjIiTiA4NcKwMjMnMDcuNCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(120%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[400px]"
              />
              
              <div className="absolute top-4 right-4 bg-bgDark/90 backdrop-blur-md p-4 rounded-xl border border-white/10 text-xs text-white max-w-xs shadow-lg">
                <strong className="font-bold block text-accentLime font-heading">SATKAR FITNESS CLUB</strong>
                <span>Satkar Complex, Sabji Mandi Rd, Purani Bazar, Muzaffarpur</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
