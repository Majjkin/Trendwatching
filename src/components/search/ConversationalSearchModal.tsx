import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { SearchQueryInput } from './SearchQueryInput';
import { QueryClarification } from './QueryClarification';
import { SearchResults } from './SearchResults';
import { parseNaturalLanguage, needsClarification, type ParsedQuery } from '@/lib/searchParser';
import { dataClient } from '@/lib/dataClient';
import type { Item } from '@/types';

interface ConversationalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onItemClick?: (item: Item) => void;
}

type SearchState = 'input' | 'clarification' | 'results';

const EXAMPLE_QUERIES = [
  'Покажи viral тренды в electronics за последнюю неделю',
  'Какие креативы показывают лучший CTR?',
  'Emerging тренды в home декоре',
  'Fashion видео на TikTok с высоким engagement',
  'Тренды на VK за месяц',
];

export function ConversationalSearchModal({ isOpen, onClose, onItemClick }: ConversationalSearchModalProps) {
  const [state, setState] = useState<SearchState>('input');
  const [query, setQuery] = useState('');
  const [parsedQuery, setParsedQuery] = useState<ParsedQuery | null>(null);
  const [clarifiedQuery, setClarifiedQuery] = useState<ParsedQuery | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [filteredItems, setFilteredItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);

  // Загружаем данные при открытии модалки
  useEffect(() => {
    if (isOpen) {
      loadData();
    } else {
      // Сбрасываем состояние при закрытии
      setState('input');
      setQuery('');
      setParsedQuery(null);
      setClarifiedQuery(null);
      setFilteredItems([]);
    }
  }, [isOpen]);

  const loadData = async () => {
    try {
      const itemsData = await dataClient.getItems();
      setItems(itemsData);
    } catch (error) {
      console.error('Failed to load items:', error);
    }
  };

  const handleSearch = () => {
    if (!query.trim()) return;

    setLoading(true);
    const parsed = parseNaturalLanguage(query);
    setParsedQuery(parsed);

    const clarification = needsClarification(parsed);
    if (clarification.needsPlatform || clarification.needsPeriod || clarification.needsMetric) {
      setState('clarification');
    } else {
      performSearch(parsed);
    }
    setLoading(false);
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
    // Автоматически запускаем поиск через небольшую задержку
    setTimeout(() => {
      handleSearch();
    }, 100);
  };

  const handleClarify = (clarified: ParsedQuery) => {
    setClarifiedQuery(clarified);
    performSearch(clarified);
  };

  const handleSkip = () => {
    if (!parsedQuery) return;
    
    const skipped: ParsedQuery = {
      ...parsedQuery,
      platform: undefined, // Все платформы по умолчанию
      period: '7days', // По умолчанию 7 дней
      metric: parsedQuery.metric || 'trend', // По умолчанию trend
    };
    performSearch(skipped);
  };

  const performSearch = (queryToSearch: ParsedQuery) => {
    setLoading(true);
    setClarifiedQuery(queryToSearch);

    // Применяем фильтры
    let filtered = [...items];

    // Фильтр по категории
    if (queryToSearch.category) {
      filtered = filtered.filter(item => item.category === queryToSearch.category);
    }

    // Фильтр по платформе
    if (queryToSearch.platform && queryToSearch.platform.length > 0) {
      filtered = filtered.filter(item => queryToSearch.platform!.includes(item.platform));
    }

    // Фильтр по trend score
    if (queryToSearch.filters?.trendScore) {
      const { min, max } = queryToSearch.filters.trendScore;
      filtered = filtered.filter(item => {
        if (min !== undefined && item.metrics.trend_score < min) return false;
        if (max !== undefined && item.metrics.trend_score > max) return false;
        return true;
      });
    }

    // Фильтр по тексту запроса (если есть)
    if (queryToSearch.query) {
      const searchTerms = queryToSearch.query.toLowerCase().split(' ');
      filtered = filtered.filter(item => {
        const searchText = `${item.title} ${item.text}`.toLowerCase();
        return searchTerms.some(term => searchText.includes(term));
      });
    }

    // Сортировка по метрике
    filtered.sort((a, b) => {
      if (queryToSearch.metric === 'engagement') {
        const aEngagement = a.metrics.views > 0 ? (a.metrics.reactions_total / a.metrics.views) * 100 : 0;
        const bEngagement = b.metrics.views > 0 ? (b.metrics.reactions_total / b.metrics.views) * 100 : 0;
        return bEngagement - aEngagement;
      }
      if (queryToSearch.metric === 'views') {
        return b.metrics.views - a.metrics.views;
      }
      if (queryToSearch.metric === 'shares') {
        return (b.metrics.reposts || 0) - (a.metrics.reposts || 0);
      }
      return b.metrics.trend_score - a.metrics.trend_score;
    });

    setFilteredItems(filtered);
    setState('results');
    setLoading(false);
  };

  const handleBack = () => {
    if (state === 'results') {
      if (clarifiedQuery) {
        setState('clarification');
      } else {
        setState('input');
      }
    } else if (state === 'clarification') {
      setState('input');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-tiktok-gray-200">
            <h2 className="text-xl font-bold text-tiktok-gray-900">
              {state === 'input' && 'AI Поиск'}
              {state === 'clarification' && 'Уточнение запроса'}
              {state === 'results' && 'Результаты поиска'}
            </h2>
            <div className="flex items-center gap-2">
              {state !== 'input' && (
                <button
                  onClick={handleBack}
                  className="px-3 py-1.5 text-sm text-tiktok-gray-600 hover:text-tiktok-gray-900 transition-colors"
                >
                  ← Назад
                </button>
              )}
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-tiktok-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-tiktok-gray-400" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-tiktok-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-sm text-tiktok-gray-600">Анализирую запрос...</p>
                </div>
              </div>
            )}

            {!loading && state === 'input' && (
              <SearchQueryInput
                value={query}
                onChange={setQuery}
                onSearch={handleSearch}
                examples={EXAMPLE_QUERIES}
                onExampleClick={handleExampleClick}
              />
            )}

            {!loading && state === 'clarification' && parsedQuery && (
              <QueryClarification
                parsedQuery={parsedQuery}
                onClarify={handleClarify}
                onSkip={handleSkip}
              />
            )}

            {!loading && state === 'results' && clarifiedQuery && (
              <SearchResults
                items={filteredItems}
                parsedQuery={clarifiedQuery}
                onItemClick={onItemClick}
                onClose={onClose}
              />
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

