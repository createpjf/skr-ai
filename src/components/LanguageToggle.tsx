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
        className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 liquid-button text-gray-600 hover:text-blue-600 group"
        title={currentLang === 'en' ? 'Switch to Chinese' : '切换到英文'}
      >
        <span className="group-hover:hidden">{currentLang === 'en' ? 'EN' : '中文'}</span>
        <span className="hidden group-hover:inline">{currentLang === 'en' ? '中文' : 'EN'}</span>
      </button>
    </div>
  );
}