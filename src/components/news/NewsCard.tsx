import { motion } from 'framer-motion';
import { ExternalLink, MessageCircle, Hash, Smile, Frown, Meh, TrendingUp, ChevronRight } from 'lucide-react';
import type { NewsItem, NewsSentiment, Hashtag } from '@/types';
import { formatDate } from '@/lib/utils';
import { BookmarkButton } from '@/components/bookmarks/BookmarkButton';

interface NewsCardProps {
  item: NewsItem;
  allHashtags?: Hashtag[];
  onTrendClick?: (hashtag: Hashtag) => void;
}


const categoryLabels: Record<string, string> = {
  product_announce: 'Анонсы продуктов',
  promotion: 'Акции',
  feature: 'Фичи',
  partnership: 'Партнерства',
  other: 'Другое',
};

const sentimentConfig: Record<NewsSentiment, { label: string; icon: typeof Smile; color: string; emoji: string }> = {
  positive: { label: 'Положительный', icon: Smile, color: 'bg-green-100 text-green-700 border-green-300', emoji: '😊' },
  neutral: { label: 'Нейтральный', icon: Meh, color: 'bg-gray-100 text-gray-700 border-gray-300', emoji: '😐' },
  negative: { label: 'Отрицательный', icon: Frown, color: 'bg-red-100 text-red-700 border-red-300', emoji: '😞' },
};

export function NewsCard({ item, allHashtags = [], onTrendClick }: NewsCardProps) {
  const summary = item.editedSummary || item.autoSummary;
  const sentiment = item.sentiment || 'neutral'; // Fallback to neutral if missing

  // Находим связанные тренды по keywords из новости
  const findRelatedTrends = (): Hashtag[] => {
    if (!allHashtags.length || !item.keywords.length) return [];

    return allHashtags
      .filter(trend => {
        const trendName = trend.hashtag.toLowerCase().replace('#', '');
        return item.keywords.some(keyword => {
          const keywordLower = keyword.toLowerCase();
          return trendName.includes(keywordLower) || keywordLower.includes(trendName);
        });
      })
      .slice(0, 3) // Показываем максимум 3 связанных тренда
      .sort((a, b) => b.metrics.growthRate - a.metrics.growthRate); // Сортируем по росту
  };

  const relatedTrends = findRelatedTrends();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg font-bold text-tiktok-gray-900 capitalize">
              {item.source}
            </span>
            {item.relevanceScore >= 70 && (
              <span className="badge border text-xs bg-green-100 text-green-700 border-green-300">
                ⭐ Релевантно
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-tiktok-gray-500">
            <span className="flex items-center gap-1">
              <MessageCircle className="w-3 h-3" />
              {item.sourceUrl}
            </span>
            <span>•</span>
            <span>{formatDate(item.detectedAt)}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <BookmarkButton item={item} type="news" />
          <a
            href={item.originalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-tiktok-gray-400 hover:text-tiktok-red transition-colors"
            title="Открыть оригинал"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Summary */}
      <div className="mb-4">
        <div className="flex items-start gap-2 mb-2">
          <span className="text-sm font-medium text-tiktok-gray-600">🤖 Авто-саммари:</span>
        </div>
        <p className="text-sm text-tiktok-gray-700 whitespace-pre-wrap bg-tiktok-gray-50 p-3 rounded-lg">
          {summary}
        </p>
      </div>

      {/* Metadata */}
      <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-tiktok-gray-600">
        <span className="flex items-center gap-1">
          <span className="font-medium">🏷️ Категория:</span>
          {categoryLabels[item.category] || item.autoCategory}
        </span>
        <span className="flex items-center gap-1">
          <Hash className="w-3 h-3" />
          Релевантность: {item.relevanceScore}%
        </span>
        {sentiment && (
          <span className={`badge border text-xs flex items-center gap-1 ${sentimentConfig[sentiment].color}`}>
            {sentimentConfig[sentiment].emoji}
            {sentimentConfig[sentiment].label}
          </span>
        )}
      </div>

      {/* Keywords */}
      {item.keywords.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-1.5">
            {item.keywords.map((keyword) => (
              <span
                key={keyword}
                className="px-2 py-1 bg-tiktok-blue/10 text-tiktok-blue text-xs rounded-md border border-tiktok-blue/20"
              >
                #{keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Related Trends */}
      {relatedTrends.length > 0 && onTrendClick && (
        <div className="mb-4 pt-3 border-t border-tiktok-gray-200">
          <p className="text-xs text-tiktok-gray-500 mb-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            📊 Связанные тренды:
          </p>
          <div className="flex flex-wrap gap-2">
            {relatedTrends.map((trend) => (
              <button
                key={trend.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onTrendClick(trend);
                }}
                className="px-2 py-1 bg-tiktok-blue/10 text-tiktok-blue text-xs rounded-md hover:bg-tiktok-blue/20 flex items-center gap-1 transition-colors"
              >
                {trend.hashtag}
                <ChevronRight className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      )}

    </motion.div>
  );
}

