'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { SearchBar } from '@/components/SearchBar';
import { SearchResults } from '@/components/SearchResults';
import { SearchHistory } from '@/components/SearchHistory';
import { FeatureCards } from '@/components/FeatureCards';
import { LanguageToggle } from '@/components/LanguageToggle';
import { HomeButton } from '@/components/HomeButton';
import { Sparkles, Zap, Globe } from 'lucide-react';
import { translations, Translations } from '@/lib/translations';

export default function Home() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [conversationHistory, setConversationHistory] = useState<Array<{role: 'user' | 'assistant', content: string}>>([]);
  const [currentLang, setCurrentLang] = useState<'en' | 'zh'>('en');
  const [t, setT] = useState<Translations>(translations.en);

  // 从localStorage加载搜索历史和语言设置
  useEffect(() => {
    const savedHistory = localStorage.getItem('skr-ai-history');
    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('加载搜索历史失败:', error);
      }
    }

    const savedLang = localStorage.getItem('skr-ai-language') as 'en' | 'zh';
    if (savedLang) {
      setCurrentLang(savedLang);
      setT(translations[savedLang]);
    }
  }, []);


  // 保存搜索历史到localStorage
  const saveSearchHistory = (newHistory: string[]) => {
    setSearchHistory(newHistory);
    localStorage.setItem('skr-ai-history', JSON.stringify(newHistory));
  };

  const handleSearch = async (searchQuery: string, enableWebSearch: boolean = true, enableThinking: boolean = false) => {
    if (!searchQuery.trim()) return;
    
    setIsLoading(true);
    setQuery(searchQuery);
    
    // 如果是新问题（不是连续对话），才清空结果
    if (!conversationHistory.length) {
      setResults('');
    }
    
    // 添加到搜索历史
    const newHistory = [searchQuery, ...searchHistory.filter(item => item !== searchQuery)].slice(0, 20);
    saveSearchHistory(newHistory);
    
    try {
          const response = await fetch('/api/search', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              query: searchQuery, 
              enableWebSearch,
              enableThinking,
              conversationHistory: conversationHistory
            })
          });
      
      if (!response.ok) {
        throw new Error('搜索失败');
      }
      
      const data = await response.json();
      
      // 更新对话历史
      setConversationHistory(prev => [
        ...prev,
        { role: 'user', content: searchQuery },
        { role: 'assistant', content: data.result }
      ]);
      
      // 更新显示的结果（累积显示）
      setResults(prev => {
        if (prev) {
          return prev + '\n\n---\n\n**新问题：** ' + searchQuery + '\n\n**回答：**\n' + data.result;
        } else {
          return data.result;
        }
      });
    } catch (error) {
      console.error('Search error:', error);
      setResults('Sorry, an error occurred during the search. Please try again later. If the problem persists, please check your network connection or contact technical support.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = () => {
    if (query) {
      handleSearch(query);
    }
  };

  const handleLanguageChange = (lang: 'en' | 'zh') => {
    setCurrentLang(lang);
    setT(translations[lang]);
  };

  const handleHome = () => {
    setQuery('');
    setResults('');
    setIsLoading(false);
    setConversationHistory([]);
  };

  const handleNewQuestion = (newQuery: string) => {
    handleSearch(newQuery, true, false);
  };

  const handleClearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('skr-ai-history');
  };

      return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-300 via-gray-300 to-blue-300 p-4 sm:p-6 lg:p-8 font-sans">
          {/* iOS 26液态背景 */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-200/80 via-gray-200/70 to-blue-200/80"></div>
          <div className="absolute top-1/4 left-1/5 h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96 animate-pulse rounded-full bg-gradient-to-br from-blue-400/15 to-indigo-400/15 blur-3xl"></div>
          <div className="absolute right-1/5 bottom-1/4 h-48 w-48 sm:h-64 sm:w-64 lg:h-80 lg:w-80 animate-pulse rounded-full bg-gradient-to-br from-purple-400/15 to-pink-400/15 blur-3xl delay-1000"></div>

          <div className="relative z-10">
                {/* Header */}
                <header className="container mx-auto px-2 sm:px-4 py-4 sm:py-6 lg:py-8">
                  {/* 右上角语言切换 */}
                  <div className="flex justify-end mb-2 sm:mb-4">
                    <LanguageToggle onLanguageChange={handleLanguageChange} />
                  </div>
                  
                  <div className="text-center mb-8 sm:mb-10 lg:mb-12 animate-fade-in">
                    <div className="flex items-center justify-center gap-2 sm:gap-3 lg:gap-4 mb-4 sm:mb-6 lg:mb-8">
                      <div className="flex h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-[0_4px_16px_rgba(59,130,246,0.3)] backdrop-blur-sm">
                        <Sparkles className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-white" />
                      </div>
                      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 tracking-tight">
                        {t.title}
                      </h1>
                    </div>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed px-4">
                      {t.description}
                    </p>
                  </div>

          {/* Search Section */}
          <div className="mb-6 sm:mb-8 lg:mb-10 animate-slide-up animation-delay-200">
            <div className="flex justify-center mb-4 sm:mb-6">
              <HomeButton 
                onHome={handleHome} 
                isVisible={!!query || !!results} 
                lang={currentLang}
              />
            </div>
                <SearchBar 
                  onSearch={handleSearch} 
                  isLoading={isLoading}
                  translations={t}
                />
          </div>

          {/* Search History */}
          {searchHistory.length > 0 && !query && (
            <div className="mb-6 sm:mb-8 lg:mb-10 animate-slide-up animation-delay-400">
              <SearchHistory 
                history={searchHistory} 
                onSelect={handleSearch}
                onClear={handleClearHistory}
                translations={t}
              />
            </div>
          )}

              {/* Search Results */}
              {query && (
                <div className="mb-6 sm:mb-8 lg:mb-10 animate-fade-in">
                  <SearchResults 
                    query={query}
                    results={results}
                    isLoading={isLoading}
                    onRegenerate={handleRegenerate}
                    onNewQuestion={handleNewQuestion}
                    translations={t}
                  />
                </div>
              )}

          {/* Features Section */}
          {!query && (
            <div className="animate-fade-in animation-delay-600">
              <FeatureCards translations={t} />
            </div>
          )}
        </header>

            {/* Footer */}
            <footer className="container mx-auto px-2 sm:px-4 py-6 sm:py-8 lg:py-10 text-center">
              <div className="glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-4 lg:p-6 max-w-4xl mx-auto">
                <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  <span className="text-base sm:text-lg font-semibold text-gray-800">{t.footerTitle}</span>
                </div>
                <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 px-2">
                  {t.footerDescription}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 lg:gap-8 text-xs sm:text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{t.fastResponse}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{t.multiLanguage}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>{t.smartUnderstanding}</span>
                  </div>
                </div>
              </div>
            </footer>
      </div>
    </div>
  );
}
