'use client';

import React from 'react';
import { 
  Activity, 
  HeartHandshake, 
  Flame, 
  Bike, 
  Swords, 
  UserCheck, 
  Dumbbell, 
  Sparkles, 
  Zap, 
  Music,
  ArrowUpRight
} from 'lucide-react';
import { FitnessService, buildWhatsAppLink } from '@/data/satkarFitnessData';

interface ServiceCardProps {
  service: FitnessService;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  // Map icon names to Lucide icons
  const getIcon = (name: string) => {
    switch (name) {
      case 'Activity': return <Activity size={24} />;
      case 'HeartHandshake': return <HeartHandshake size={24} />;
      case 'Flame': return <Flame size={24} />;
      case 'Bike': return <Bike size={24} />;
      case 'Swords': return <Swords size={24} />;
      case 'UserCheck': return <UserCheck size={24} />;
      case 'Dumbbell': return <Dumbbell size={24} />;
      case 'Sparkles': return <Sparkles size={24} />;
      case 'Zap': return <Zap size={24} />;
      case 'Music': return <Music size={24} />;
      default: return <Activity size={24} />;
    }
  };

  const whatsappMessage = `Hi Satkar Fitness Club, I would like to know more about your ${service.name} training.`;

  return (
    <div className="bg-cardDark p-6 sm:p-7 rounded-xl border border-white/10 flex flex-col justify-between hover:border-accentLime transition-all duration-300 hover:-translate-y-1 group relative">
      <div>
        {/* Top bar: Number & Icon */}
        <div className="flex items-center justify-between mb-5">
          <span className="font-mono text-sm font-bold text-accentLime bg-accentLime/10 px-2.5 py-1 rounded">
            {service.number}
          </span>
          <div className="w-12 h-12 rounded-lg bg-secondaryDark border border-white/10 flex items-center justify-center text-accentLime group-hover:bg-accentLime group-hover:text-bgDark transition-colors">
            {getIcon(service.iconName)}
          </div>
        </div>

        {/* Service Name */}
        <h3 className="font-heading text-xl font-extrabold text-white uppercase tracking-tight mb-3 group-hover:text-accentLime transition-colors">
          {service.name}
        </h3>

        {/* Service Description */}
        <p className="text-sm text-textMuted leading-relaxed mb-6">
          {service.description}
        </p>
      </div>

      {/* Action CTA */}
      <div className="pt-4 border-t border-white/5">
        <a
          href={buildWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center space-x-2 bg-secondaryDark border border-white/15 text-white font-heading font-bold text-xs uppercase py-3 rounded hover:bg-accentLime hover:text-bgDark hover:border-accentLime transition-all"
        >
          <span>ENQUIRE NOW</span>
          <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}
