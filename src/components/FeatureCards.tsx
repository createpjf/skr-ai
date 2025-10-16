'use client';

import { Zap, Globe, Brain, Wifi, Sparkles, Shield } from 'lucide-react';
import { Translations } from '@/lib/translations';

interface FeatureCardsProps {
  translations: Translations;
}

export function FeatureCards({ translations }: FeatureCardsProps) {
  if (!translations) {
    return null;
  }

  const features = [
    {
      icon: Zap,
      title: translations.fast,
      description: translations.fastDesc
    },
    {
      icon: Globe,
      title: translations.global,
      description: translations.globalDesc
    },
    {
      icon: Sparkles,
      title: translations.smartSearch,
      description: translations.smartSearchDesc
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4">
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 mb-2 sm:mb-3 tracking-tight">
          {translations.featuresTitle}
        </h2>
        <p className="text-xs sm:text-sm lg:text-base text-gray-600 max-w-xl mx-auto leading-relaxed px-4">
          {translations.featuresDescription}
        </p>
      </div>
      
      <div className="flex justify-center gap-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="rounded-2xl p-6 text-center group hover:scale-105 transition-all duration-200 flex-1
                      bg-white/40 backdrop-blur-2xl backdrop-saturate-150 border border-white/60
                      shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]"
          >
            <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-white/50 backdrop-blur-2xl backdrop-saturate-150
                          border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.12)] flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <feature.icon className="w-6 h-6 text-gray-700" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2 whitespace-nowrap">{feature.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed hidden sm:block">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
