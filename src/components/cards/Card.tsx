import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, Save, Eye, Heart, Repeat2, MessageCircle, TrendingUp, Star, Flame, Award } from 'lucide-react';
import type { Item } from '@/types';
import { formatNumber } from '@/lib/utils';
import { downloadCSVRow } from '@/lib/csvExport';
import { showToast } from '@/components/layout/Toast';
import { useNavigate } from 'react-router-dom';

interface CardProps {
  item: Item;
  showActions?: boolean;
  onTitleClick?: () => void;
}

const badgeConfig: Record<string, { icon: typeof Star; color: string }> = {
  'Новость часа': { icon: Star, color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
  'Идея недели': { icon: Flame, color: 'bg-orange-100 text-orange-700 border-orange-300' },
  'Пост дня': { icon: TrendingUp, color: 'bg-blue-100 text-blue-700 border-blue-300' },
  'Товар недели': { icon: Star, color: 'bg-green-100 text-green-700 border-green-300' },
  'Автор дня': { icon: Award, color: 'bg-purple-100 text-purple-700 border-purple-300' },
};

export function Card({ item, showActions = false, onTitleClick }: CardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const handleSave = () => {
    downloadCSVRow(item);
    showToast('Сохранено в Google Sheets!', 'success');
  };

  const handleMakeSimilar = () => {
    navigate(`/generator/${item.id}`);
  };

  const handleOriginal = () => {
    window.open(item.url, '_blank');
  };

  const needsReadMore = item.text.length > 150;
  const displayText = isExpanded || !needsReadMore ? item.text : item.text.slice(0, 150) + '...';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="card p-5"
    >
      {/* Badges */}
      {item.badges && item.badges.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {item.badges.map((badge) => {
            const config = badgeConfig[badge];
            if (!config) return null;
            const Icon = config.icon;
            return (
              <span key={badge} className={`badge border ${config.color}`}>
                <Icon className="w-3 h-3" />
                {badge}
              </span>
            );
          })}
        </div>
      )}

      {/* Title */}
      <h3
        className={`text-lg font-semibold text-tiktok-gray-900 mb-2 line-clamp-2 ${
          onTitleClick ? 'cursor-pointer hover:text-tiktok-red transition-colors' : ''
        }`}
        onClick={onTitleClick}
      >
        {item.title}
      </h3>

      {/* Text */}
      <p className="text-sm text-tiktok-gray-600 mb-3 whitespace-pre-wrap">
        {displayText}
        {needsReadMore && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="ml-2 text-tiktok-red font-medium hover:underline"
          >
            {isExpanded ? 'Свернуть' : 'Читать полностью'}
          </button>
        )}
      </p>

      {/* Author */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm text-tiktok-gray-500">
          {item.platform === 'NEWS' ? '📰' : item.platform === 'TG' ? '✈️' : item.platform === 'TT' ? '🎵' : '📸'}
        </span>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-tiktok-gray-700 hover:text-tiktok-red transition-colors hover:underline"
        >
          {item.author}
        </a>
        <span className="text-xs text-tiktok-gray-400">• {item.category}</span>
      </div>

      {/* Metrics */}
      <div className="flex flex-wrap items-center gap-3 mb-4 pb-4 border-b border-tiktok-gray-100">
        <div className="flex items-center gap-1.5 text-tiktok-gray-600">
          <Eye className="w-4 h-4" />
          <span className="text-sm font-medium">{formatNumber(item.metrics.views)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-tiktok-gray-600">
          <Heart className="w-4 h-4" />
          <span className="text-sm font-medium">{formatNumber(item.metrics.reactions_total)}</span>
        </div>
        {(item.platform === 'TT' || item.platform === 'IG') && item.metrics.reposts !== undefined && (
          <div className="flex items-center gap-1.5 text-tiktok-gray-600">
            <Repeat2 className="w-4 h-4" />
            <span className="text-sm font-medium">{formatNumber(item.metrics.reposts)}</span>
          </div>
        )}
        {(item.platform === 'TT' || item.platform === 'IG') && item.metrics.comments !== undefined && (
          <div className="flex items-center gap-1.5 text-tiktok-gray-600">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm font-medium">{formatNumber(item.metrics.comments)}</span>
          </div>
        )}
        <div className="flex items-center gap-1.5 text-tiktok-red">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-bold">{item.metrics.trend_score.toFixed(1)}</span>
        </div>
      </div>

      {/* Actions */}
      {showActions && (
        <div className="flex flex-wrap gap-2">
          <button onClick={handleOriginal} className="btn-secondary text-sm flex items-center gap-1.5">
            <ExternalLink className="w-4 h-4" />
            Оригинал
          </button>
          {item.type === 'post' && (
            <button onClick={handleMakeSimilar} className="btn-primary text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Сделать похожий
            </button>
          )}
          <button onClick={handleSave} className="btn-secondary text-sm flex items-center gap-1.5">
            <Save className="w-4 h-4" />
            Сохранить
          </button>
        </div>
      )}
    </motion.div>
  );
}


