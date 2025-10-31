import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Hash, Eye, Heart, ChevronRight } from 'lucide-react';
import type { Hashtag } from '@/types';
import { formatNumber } from '@/lib/utils';
import { BookmarkButton } from '@/components/bookmarks/BookmarkButton';

interface HashtagTrendCardProps {
  hashtag: Hashtag;
  onClick?: (hashtag: Hashtag) => void;
}

const categoryColors: Record<string, string> = {
  'Развлечения': 'bg-pink-100 text-pink-700',
  'Лайфстайл': 'bg-blue-100 text-blue-700',
  'Спорт': 'bg-orange-100 text-orange-700',
  'Новости': 'bg-red-100 text-red-700',
  'Мода': 'bg-purple-100 text-purple-700',
  'Технологии': 'bg-green-100 text-green-700',
};

export function HashtagTrendCard({ hashtag, onClick }: HashtagTrendCardProps) {
  const { metrics } = hashtag;

  const getRankChangeIcon = () => {
    if (metrics.trendDirection === 'up') return <TrendingUp className="w-4 h-4 text-green-600" />;
    if (metrics.trendDirection === 'down') return <TrendingDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-gray-600" />;
  };

  const getRankChangeColor = () => {
    if (metrics.rankChange > 0) return 'text-green-600';
    if (metrics.rankChange < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const getTrendColor = () => {
    if (metrics.trendDirection === 'up') return 'text-green-600';
    if (metrics.trendDirection === 'down') return 'text-red-600';
    return 'text-gray-600';
  };

  // Simple sparkline visualization
  const maxValue = Math.max(...hashtag.trendData);
  const sparklinePoints = hashtag.trendData.map((value, index) => {
    const x = (index / (hashtag.trendData.length - 1)) * 100;
    const y = 100 - (value / maxValue) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      onClick={() => onClick?.(hashtag)}
      className={`card p-5 hover:shadow-md transition-all ${onClick ? 'cursor-pointer group' : ''}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        {/* Rank & Change */}
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold text-tiktok-gray-900">
            {hashtag.rank}
          </div>
          <div className={`flex items-center gap-1 ${getRankChangeColor()}`}>
            {getRankChangeIcon()}
            <span className="text-sm font-medium">
              {Math.abs(metrics.rankChange)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Category */}
          {hashtag.category && (
            <span className={`px-2 py-1 rounded-full text-xs ${categoryColors[hashtag.category]}`}>
              {hashtag.category}
            </span>
          )}
          <BookmarkButton item={hashtag} type="trend" />
        </div>
      </div>

      {/* Hashtag */}
      <div className="flex items-center gap-2 mb-3">
        <Hash className="w-5 h-5 text-tiktok-red" />
        <h3 className="text-xl font-bold text-tiktok-gray-900">
          {hashtag.hashtag}
        </h3>
      </div>

      {/* Posts Count */}
      <div className="flex items-baseline gap-2 mb-4">
        <span className="text-2xl font-bold text-tiktok-gray-900">
          {formatNumber(metrics.postsCount)}
        </span>
        <span className="text-sm text-tiktok-gray-600">постов</span>
      </div>

      {/* Trend Chart */}
      <div className="mb-4">
        <svg viewBox="0 0 100 30" className="w-full h-12">
          <polyline
            points={sparklinePoints}
            fill="none"
            stroke={metrics.trendDirection === 'up' ? '#22c55e' : metrics.trendDirection === 'down' ? '#ef4444' : '#6b7280'}
            strokeWidth="2"
            className="transition-all"
          />
        </svg>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
        <div className="flex items-center gap-1.5 text-tiktok-gray-600">
          <Eye className="w-4 h-4" />
          <span>{formatNumber(metrics.reach)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-tiktok-gray-600">
          <Heart className="w-4 h-4" />
          <span>{metrics.engagement}%</span>
        </div>
        <div className={`col-span-2 font-medium ${getTrendColor()}`}>
          Рост: +{metrics.growthRate}%
        </div>
      </div>

      {/* Action Button */}
      {onClick && (
        <div className="pt-3 border-t border-tiktok-gray-100">
          <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-tiktok-gray-50 hover:bg-tiktok-gray-100 text-tiktok-gray-700 rounded-lg transition-colors text-sm font-medium group-hover:bg-tiktok-red/10 group-hover:text-tiktok-red">
            <span>Открыть детали</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}
    </motion.div>
  );
}

