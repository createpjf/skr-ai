'use client';

import { Home } from 'lucide-react';

interface HomeButtonProps {
  onHome: () => void;
  isVisible: boolean;
  lang: 'en' | 'zh';
}

export function HomeButton({ onHome, isVisible, lang }: HomeButtonProps) {
  if (!isVisible) return null;

  return (
    <button
      onClick={onHome}
      className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl liquid-button font-medium transition-all duration-300 text-sm sm:text-base ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-1 sm:gap-2">
        <Home className="w-3 h-3 sm:w-4 sm:h-4" />
        <span className="hidden sm:inline">{lang === 'zh' ? '返回主页' : 'Back to Home'}</span>
        <span className="sm:hidden">{lang === 'zh' ? '主页' : 'Home'}</span>
      </div>
    </button>
  );
}