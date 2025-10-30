import { motion } from 'framer-motion';
import { ExternalLink, Check, X, Edit, MessageCircle, Hash, Smile, Frown, Meh } from 'lucide-react';
import type { NewsItem, NewsStatus, NewsSentiment } from '@/types';
import { formatDate } from '@/lib/utils';

interface NewsCardProps {
  item: NewsItem;
  onApprove?: () => void;
  onReject?: () => void;
  onEdit?: () => void;
}

const statusConfig: Record<NewsStatus, { label: string; color: string }> = {
  pending: { label: 'Требует проверки', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
  approved: { label: 'Одобрено', color: 'bg-green-100 text-green-700 border-green-300' },
  rejected: { label: 'Пропущено', color: 'bg-gray-100 text-gray-700 border-gray-300' },
  published: { label: 'Опубликовано', color: 'bg-blue-100 text-blue-700 border-blue-300' },
};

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

export function NewsCard({ item, onApprove, onReject, onEdit }: NewsCardProps) {
  const status = statusConfig[item.status];
  const summary = item.editedSummary || item.autoSummary;
  const sentiment = item.sentiment || 'neutral'; // Fallback to neutral if missing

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
            <span className={`badge border text-xs ${status.color}`}>
              {status.label}
            </span>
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
        <a
          href={item.originalLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-tiktok-gray-400 hover:text-tiktok-red transition-colors"
        >
          <ExternalLink className="w-5 h-5" />
        </a>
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

      {/* Actions */}
      {item.status === 'pending' && (
        <div className="flex items-center gap-2 pt-3 border-t border-tiktok-gray-200">
          <button
            onClick={onApprove}
            className="btn-primary flex items-center gap-2 flex-1 justify-center"
          >
            <Check className="w-4 h-4" />
            Одобрить
          </button>
          <button
            onClick={onEdit}
            className="btn-secondary flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Редактировать
          </button>
          <button
            onClick={onReject}
            className="btn-secondary flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            Пропустить
          </button>
        </div>
      )}

      {item.status === 'approved' && (
        <div className="pt-3 border-t border-tiktok-gray-200 text-xs text-tiktok-gray-500">
          Проверено: {item.reviewedBy} • {formatDate(item.reviewedAt!)}
        </div>
      )}
    </motion.div>
  );
}

