'use client';

import { useState, useEffect } from 'react';
import { Copy, Check, ThumbsUp, ThumbsDown, RefreshCw, Sparkles } from 'lucide-react';
import { Translations } from '@/lib/translations';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface SearchResultsProps {
  query: string;
  results: string;
  isLoading: boolean;
  onRegenerate?: () => void;
  onNewQuestion?: (question: string) => void;
  translations: Translations;
}

export function SearchResults({ query, results, isLoading, onRegenerate, onNewQuestion, translations }: SearchResultsProps) {
  const [copied, setCopied] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [displayedText, setDisplayedText] = useState('');

  // 打字机效果
  useEffect(() => {
    if (results && !isLoading) {
      setIsTyping(true);
      setDisplayedText('');
      let index = 0;
      
      const typeWriter = () => {
        if (index < results.length) {
          setDisplayedText(results.slice(0, index + 1));
          index++;
          setTimeout(typeWriter, 20);
        } else {
          setIsTyping(false);
        }
      };
      
      setTimeout(typeWriter, 100);
    }
  }, [results, isLoading]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(results);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  const handleFeedback = (type: 'up' | 'down') => {
    // TODO: Implement feedback functionality
    console.log(`User feedback: ${type}`);
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto px-2 sm:px-4">
        <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 animate-fade-in">
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            <div className="relative">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse-glow" />
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-bounce-gentle" />
            </div>
          </div>
              <div className="text-center">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">{translations.generating}</h3>
                <div className="mt-3 sm:mt-4 flex justify-center">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!results) return null;

    return (
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6 animate-fade-in px-2 sm:px-4">
        {/* 搜索问题展示 */}
        <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">{translations.yourQuestion}</h2>
              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">{query}</p>
            </div>
          </div>
        </div>

        {/* AI回答 */}
        <div className="glass-card-strong rounded-2xl sm:rounded-3xl overflow-hidden">
          {/* 头部工具栏 */}
          <div className="p-4 sm:p-6 border-b border-white/20 bg-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800">{translations.aiAnswer}</h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {isTyping ? translations.generating : translations.answerComplete}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-1 sm:gap-2">
                {/* 重新生成按钮 */}
                {onRegenerate && (
                  <button
                    onClick={onRegenerate}
                    className="p-1.5 sm:p-2 rounded-full liquid-button"
                    title={translations.regenerate}
                  >
                    <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" />
                  </button>
                )}
                
                {/* 复制按钮 */}
                <button
                  onClick={handleCopy}
                  className="p-1.5 sm:p-2 rounded-full liquid-button group/copy"
                  title={translations.copyAnswer}
                >
                  {copied ? (
                    <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
                  ) : (
                    <Copy className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600 group-hover/copy:text-blue-500" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* 回答内容 */}
          <div className="p-4 sm:p-6">
            <div className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
              <div className="text-gray-800 leading-relaxed text-sm sm:text-base">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{
                  // 自定义链接样式
                  a: ({node, ...props}) => (
                    <a 
                      {...props} 
                      className="text-blue-600 hover:text-blue-800 underline decoration-blue-300 hover:decoration-blue-500 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  ),
                  // 自定义代码样式
                  code: ({node, ...props}: any) => {
                    const isInline = !props.className?.includes('language-');
                    return (
                      <code 
                        {...props} 
                        className={`${isInline ? 'bg-gray-100 px-1.5 py-0.5 rounded text-sm' : 'block bg-gray-100 p-3 rounded-lg text-sm overflow-x-auto'} font-mono`}
                      />
                    );
                  },
                  // 自定义代码块样式
                  pre: ({node, ...props}) => (
                    <pre 
                      {...props} 
                      className="bg-gray-100 p-3 rounded-lg text-sm overflow-x-auto my-4"
                    />
                  ),
                  // 自定义列表样式
                  ul: ({node, ...props}) => (
                    <ul {...props} className="list-disc list-inside space-y-1 my-2" />
                  ),
                  ol: ({node, ...props}) => (
                    <ol {...props} className="list-decimal list-inside space-y-1 my-2" />
                  ),
                  // 自定义引用样式
                  blockquote: ({node, ...props}) => (
                    <blockquote 
                      {...props} 
                      className="border-l-4 border-blue-300 pl-4 italic text-gray-600 my-4" 
                    />
                  ),
                  // 自定义表格样式
                  table: ({node, ...props}) => (
                    <div className="overflow-x-auto my-4">
                      <table {...props} className="min-w-full border-collapse border border-gray-300" />
                    </div>
                  ),
                  th: ({node, ...props}) => (
                    <th {...props} className="border border-gray-300 px-4 py-2 bg-gray-50 font-semibold text-left" />
                  ),
                  td: ({node, ...props}) => (
                    <td {...props} className="border border-gray-300 px-4 py-2" />
                  ),
                }}
              >
                {displayedText}
              </ReactMarkdown>
              {isTyping && (
                <span className="inline-block w-2 h-6 bg-blue-500 ml-1 animate-pulse" />
              )}
            </div>
          </div>
        </div>

          {/* 底部反馈栏 */}
          <div className="p-3 sm:p-4 border-t border-white/20 bg-white/5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-4">
                <span className="text-xs sm:text-sm text-gray-600">{translations.wasThisHelpful}</span>
                <div className="flex items-center gap-1 sm:gap-2">
                  <button
                    onClick={() => handleFeedback('up')}
                    className="p-1.5 sm:p-2 rounded-full liquid-button hover:bg-green-500/20 hover:text-green-600"
                    title={translations.helpful}
                  >
                    <ThumbsUp className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    onClick={() => handleFeedback('down')}
                    className="p-1.5 sm:p-2 rounded-full liquid-button hover:bg-red-500/20 hover:text-red-600"
                    title={translations.notHelpful}
                  >
                    <ThumbsDown className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
              
              {copied && (
                <div className="text-xs sm:text-sm text-green-600 flex items-center gap-1">
                  <Check className="w-3 h-3 sm:w-4 sm:h-4" />
                  {translations.copiedToClipboard}
                </div>
              )}
            </div>
          </div>

          {/* 连续对话输入框 */}
          {onNewQuestion && (
            <div className="p-3 sm:p-4 border-t border-white/20 bg-white/5">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="继续提问..."
                  className="flex-1 px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl liquid-input text-xs sm:text-sm"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                      onNewQuestion(e.currentTarget.value.trim());
                      e.currentTarget.value = '';
                    }
                  }}
                />
                <button
                  onClick={(e) => {
                    const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                    if (input.value.trim()) {
                      onNewQuestion(input.value.trim());
                      input.value = '';
                    }
                  }}
                  className="px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl liquid-button text-xs sm:text-sm"
                >
                  发送
                </button>
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
