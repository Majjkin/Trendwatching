import { motion } from 'framer-motion';
import { TrendingUp, Eye, Heart, Sparkles, Target, X } from 'lucide-react';
import type { Item } from '@/types';
import { Card } from '@/components/cards/Card';
import { formatNumber } from '@/lib/utils';
import { getTopRecommendationExplanation } from '@/lib/searchParser';
import type { ParsedQuery } from '@/lib/searchParser';

interface SearchResultsProps {
  items: Item[];
  parsedQuery: ParsedQuery;
  onItemClick?: (item: Item) => void;
  onClose: () => void;
}

export function SearchResults({ items, parsedQuery, onItemClick, onClose }: SearchResultsProps) {
  // Находим топ-рекомендацию
  const getTopRecommendation = (): Item | null => {
    if (items.length === 0) return null;

    // Сортируем по метрике
    const sorted = [...items].sort((a, b) => {
      if (parsedQuery.metric === 'engagement') {
        const aEngagement = a.metrics.views > 0 ? (a.metrics.reactions_total / a.metrics.views) * 100 : 0;
        const bEngagement = b.metrics.views > 0 ? (b.metrics.reactions_total / b.metrics.views) * 100 : 0;
        return bEngagement - aEngagement;
      }
      if (parsedQuery.metric === 'views') {
        return b.metrics.views - a.metrics.views;
      }
      if (parsedQuery.metric === 'shares') {
        return (b.metrics.reposts || 0) - (a.metrics.reposts || 0);
      }
      return b.metrics.trend_score - a.metrics.trend_score;
    });

    return sorted[0];
  };

  const topRecommendation = getTopRecommendation();
  const otherResults = items.filter(item => item.id !== topRecommendation?.id);

  const getQueryDescription = (): string => {
    const parts: string[] = [];
    
    if (parsedQuery.platform && parsedQuery.platform.length > 0) {
      const platformNames: Record<string, string> = {
        TT: 'TikTok',
        VK: 'VK',
        IG: 'Instagram',
        TG: 'Telegram',
        YT: 'YouTube',
      };
      parts.push(parsedQuery.platform.map(p => platformNames[p] || p).join(', '));
    } else {
      parts.push('все платформы');
    }

    if (parsedQuery.category) {
      parts.push(`в категории ${parsedQuery.category}`);
    }

    const periodNames: Record<string, string> = {
      '1day': '24 часа',
      '7days': '7 дней',
      '30days': '30 дней',
      '90days': '3 месяца',
    };
    if (parsedQuery.period) {
      parts.push(`за ${periodNames[parsedQuery.period] || parsedQuery.period}`);
    }

    const metricNames: Record<string, string> = {
      engagement: 'высокий engagement',
      views: 'большое количество просмотров',
      shares: 'много репостов',
      trend: 'высокий trend score',
    };
    if (parsedQuery.metric) {
      parts.push(metricNames[parsedQuery.metric] || parsedQuery.metric);
    }

    return parts.join(', ');
  };

  return (
    <div className="space-y-6">
      {/* Заголовок с описанием запроса */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-tiktok-gray-600 mb-1">Найдено для:</p>
          <p className="text-base font-medium text-tiktok-gray-900">
            "{parsedQuery.query}" • {getQueryDescription()}
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-tiktok-gray-400 hover:text-tiktok-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Топ-рекомендация */}
      {topRecommendation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 rounded-r-lg p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-purple-600" />
            <h3 className="text-lg font-bold text-tiktok-gray-900">Топ рекомендация:</h3>
            {topRecommendation.metrics.trend_score >= 80 && (
              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full font-semibold border border-red-300">
                🔥 Viral
              </span>
            )}
          </div>

          <div className="space-y-3">
            <div>
              <h4 className="text-lg font-semibold text-tiktok-gray-900 mb-1">
                {topRecommendation.title}
              </h4>
              <p className="text-sm text-purple-700 mb-2">
                💡 Почему это работает:
              </p>
              <p className="text-sm text-tiktok-gray-700">
                {getTopRecommendationExplanation(topRecommendation, parsedQuery.metric || 'trend')}
              </p>
            </div>

            <div className="flex items-center gap-4 text-sm text-tiktok-gray-600">
              <div className="flex items-center gap-1.5">
                <Eye className="w-4 h-4" />
                <span>{formatNumber(topRecommendation.metrics.views)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Heart className="w-4 h-4" />
                <span>{formatNumber(topRecommendation.metrics.reactions_total)}</span>
              </div>
              <div className="flex items-center gap-1.5 text-tiktok-red">
                <TrendingUp className="w-4 h-4" />
                <span className="font-bold">{topRecommendation.metrics.trend_score.toFixed(1)}</span>
              </div>
            </div>

            {onItemClick && (
              <button
                onClick={() => onItemClick(topRecommendation)}
                className="text-sm text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1 transition-colors"
              >
                Посмотреть детали →
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* Остальные результаты */}
      {otherResults.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-tiktok-gray-900">
            Другие результаты ({otherResults.length}):
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherResults.slice(0, 12).map((item) => (
              <Card
                key={item.id}
                item={item}
                showActions={false}
                onTitleClick={onItemClick ? () => onItemClick(item) : undefined}
              />
            ))}
          </div>
        </div>
      )}

      {/* Пустое состояние */}
      {items.length === 0 && (
        <div className="text-center py-12">
          <Sparkles className="w-16 h-16 text-tiktok-gray-300 mx-auto mb-4" />
          <p className="text-lg font-medium text-tiktok-gray-900 mb-2">Ничего не найдено</p>
          <p className="text-sm text-tiktok-gray-600 mb-4">
            Попробуйте изменить запрос или убрать некоторые фильтры
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-tiktok-red text-white rounded-lg text-sm font-medium hover:bg-tiktok-red/90 transition-colors"
          >
            Новый поиск
          </button>
        </div>
      )}
    </div>
  );
}

