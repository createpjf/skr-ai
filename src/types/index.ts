export interface SearchResult {
  query: string;
  result: string;
  timestamp: string;
  id?: string;
}

export interface SearchHistoryItem {
  query: string;
  timestamp: number;
  id: string;
}

export interface QwenMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface QwenResponse {
  output: {
    text: string;
    finish_reason: string;
  };
  usage: {
    input_tokens: number;
    output_tokens: number;
    total_tokens: number;
  };
}

export interface SearchState {
  query: string;
  results: string;
  isLoading: boolean;
  error?: string;
  searchHistory: string[];
}

export interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
  delay?: number;
}

export interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

export interface SearchResultsProps {
  query: string;
  results: string;
  isLoading: boolean;
  onRegenerate?: () => void;
}

export interface SearchHistoryProps {
  history: string[];
  onSelect: (query: string) => void;
  onClear: () => void;
  maxItems?: number;
}

export type Theme = 'light' | 'dark' | 'auto';

export interface AppConfig {
  theme: Theme;
  maxHistoryItems: number;
  enableAnimations: boolean;
  enableVoiceInput: boolean;
  enableNotifications: boolean;
}
