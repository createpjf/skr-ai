'use client';

import { useState, useEffect } from 'react';

interface LanguageToggleProps {
  onLanguageChange: (lang: 'en' | 'zh') => void;
}

export function LanguageToggle({ onLanguageChange }: LanguageToggleProps) {
  const [currentLang, setCurrentLang] = useState<'en' | 'zh'>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('skr-ai-language') as 'en' | 'zh';
    if (savedLang) {
      setCurrentLang(savedLang);
    }
  }, []);

  const handleLanguageChange = (lang: 'en' | 'zh') => {
    setCurrentLang(lang);
    onLanguageChange(lang);
    localStorage.setItem('skr-ai-language', lang);
  };

  return (
    <div className="flex items-center">
      <button
        onClick={() => handleLanguageChange(currentLang === 'en' ? 'zh' : 'en')}
        className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl text-xs sm:text-sm font-medium transition-all duration-200
                  bg-white/50 backdrop-blur-2xl backdrop-saturate-150 border border-white/60
                  shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:bg-white/60 hover:shadow-[0_8px_32px_rgba(0,0,0,0.15)]
                  active:scale-95 text-gray-700 group"
        title={currentLang === 'en' ? 'Switch to Chinese' : '切换到英文'}
      >
        <span className="group-hover:hidden">{currentLang === 'en' ? 'EN' : '中文'}</span>
        <span className="hidden group-hover:inline">{currentLang === 'en' ? '中文' : 'EN'}</span>
      </button>
    </div>
  );
}