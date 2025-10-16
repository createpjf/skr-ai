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
      
      <div className="flex justify-center gap-2 sm:gap-4 lg:gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="glass-card rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 text-center group hover:scale-105 transition-all duration-300 flex-1"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mx-auto mb-2 sm:mb-3 rounded-lg sm:rounded-xl lg:rounded-2xl liquid-icon flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 whitespace-nowrap">{feature.title}</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed hidden sm:block">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
