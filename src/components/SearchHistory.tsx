'use client';

import { useState, useEffect } from 'react';
import { History, X, Clock, TrendingUp, Sparkles } from 'lucide-react';
import { Translations } from '@/lib/translations';

interface SearchHistoryProps {
  history: string[];
  onSelect: (query: string) => void;
  onClear: () => void;
  maxItems?: number;
  translations: Translations;
}

export function SearchHistory({ 
  history, 
  onSelect, 
  onClear, 
  maxItems = 3,
  translations
}: SearchHistoryProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    setRecentSearches(history.slice(0, maxItems));
  }, [history, maxItems]);

  if (history.length === 0) return null;

  const displaySearches = isExpanded ? history : recentSearches;
  const hasMore = history.length > maxItems;

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4">
      <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 animate-slide-up">
        {/* 头部 */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full liquid-icon flex items-center justify-center">
              <History className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-gray-800">{translations.searchHistory}</h3>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3">
            {hasMore && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-xs sm:text-sm liquid-button rounded-full"
                title={isExpanded ? translations.collapse : translations.showAll}
              >
                <div className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6,9 12,15 18,9"></polyline>
                  </svg>
                </div>
              </button>
            )}
            <button
              onClick={onClear}
              className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full liquid-button hover:bg-red-500/20 hover:text-red-600 group/clear"
              title={translations.clearHistory}
            >
              <X className="w-3 h-3 sm:w-4 sm:h-4 group-hover/clear:rotate-90 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* 搜索记录列表 */}
        <div className={`space-y-1 sm:space-y-2 transition-all duration-300 overflow-hidden ${
          isExpanded ? 'max-h-none' : 'max-h-64 sm:max-h-96'
        }`}>
          {displaySearches.map((search, index) => (
            <div
              key={index}
              className="group relative"
            >
              <button
                onClick={() => onSelect(search)}
                className="w-full p-3 sm:p-4 rounded-xl sm:rounded-2xl liquid-button text-left group-hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full liquid-icon flex items-center justify-center flex-shrink-0">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm sm:text-base text-gray-800 font-medium truncate group-hover:text-blue-600 transition-colors">
                      {search}
                    </p>
                    <div className="flex items-center gap-1 sm:gap-2 mt-1">
                      <span className="text-xs text-gray-500">
                        {index === 0 ? translations.justNow : translations.minutesAgo(index + 1)}
                      </span>
                      {index < 3 && (
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-green-500" />
                          <span className="text-xs text-green-600">{translations.trending}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* 底部提示 */}
        {hasMore && !isExpanded && (
          <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/20">
            <p className="text-center text-xs sm:text-sm text-gray-500">
              {history.length - maxItems} more history items
            </p>
          </div>
        )}
      </div>
    </div>
  );
}