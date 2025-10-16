'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, Loader2, Sparkles, Wifi, Brain } from 'lucide-react';
import { Translations } from '@/lib/translations';

interface SearchBarProps {
  onSearch: (query: string, enableWebSearch?: boolean, enableThinking?: boolean) => void;
  isLoading: boolean;
  translations: Translations;
}

export function SearchBar({ onSearch, isLoading, translations }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [enableWebSearch, setEnableWebSearch] = useState(true);
  const [enableThinking, setEnableThinking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim(), enableWebSearch, enableThinking);
      setQuery(''); // 搜索后清除输入框
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === '/' && !isFocused) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isFocused]);

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4">
      {/* 控制按钮组 - 移到搜索框上方 */}
      <div className="flex justify-center mb-3 sm:mb-4">
        <div className="flex items-center gap-3 sm:gap-4">
          {/* 推理思考开关 */}
          <div className="relative group/thinking-container">
            <button
              type="button"
              onClick={() => setEnableThinking(!enableThinking)}
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg sm:rounded-xl liquid-button group/thinking ${
                enableThinking 
                  ? 'liquid-tab-active bg-purple-500/20' 
                  : ''
              }`}
              title={enableThinking ? translations.disableThinking : translations.enableThinking}
            >
              <Brain className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${
                enableThinking 
                  ? 'text-purple-600' 
                  : 'text-gray-500 group-hover/thinking:text-purple-500'
              }`} />
            </button>
            {/* Hover提示 */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover/thinking-container:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
              推理模型
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
            </div>
          </div>

          {/* 联网搜索开关 */}
          <div className="relative group/web-container">
            <button
              type="button"
              onClick={() => setEnableWebSearch(!enableWebSearch)}
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg sm:rounded-xl liquid-button group/web ${
                enableWebSearch 
                  ? 'liquid-tab-active bg-blue-500/20' 
                  : ''
              }`}
              title={enableWebSearch ? translations.webSearchDisabled : translations.webSearchEnabled}
            >
              <Wifi className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${
                enableWebSearch 
                  ? 'text-blue-600' 
                  : 'text-gray-500 group-hover/web:text-blue-500'
              }`} />
            </button>
            {/* Hover提示 */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover/web-container:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
              打开联网搜索
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative">
          {/* 搜索图标 */}
          <div className="absolute left-4 sm:left-6 lg:left-8 top-1/2 transform -translate-y-1/2 z-10">
            {isLoading ? (
              <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-500 animate-spin" />
            ) : (
              <Search className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-gray-500 group-hover:text-blue-500 transition-colors duration-300" />
            )}
          </div>

          {/* 输入框 */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={translations.searchPlaceholder}
            className={`search-input pl-12 sm:pl-16 lg:pl-20 pr-16 sm:pr-20 lg:pr-24 py-4 sm:py-5 lg:py-6 text-base sm:text-lg transition-all duration-500 ${
              isFocused ? 'scale-105 shadow-2xl' : 'scale-100'
            } ${isLoading ? 'cursor-not-allowed opacity-70' : ''}`}
            disabled={isLoading}
          />

          {/* 搜索按钮 */}
          <div className="absolute right-2 sm:right-4 lg:right-6 top-1/2 transform -translate-y-1/2">
            <button
              type="submit"
              disabled={!query.trim() || isLoading}
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl sm:rounded-2xl font-medium transition-all duration-300 text-sm sm:text-base ${
                !query.trim() || isLoading
                  ? 'opacity-50 cursor-not-allowed scale-100 liquid-button'
                  : 'liquid-button hover:scale-105 active:scale-95'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center gap-1 sm:gap-2">
                  <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
                  <span className="hidden sm:inline">{translations.searching}</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 sm:gap-2">
                  <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">{translations.search}</span>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* 聚焦时的光晕效果 */}
        {isFocused && (
          <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-xl -z-10 animate-pulse-glow" />
        )}
      </form>
    </div>
  );
}