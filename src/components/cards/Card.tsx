import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, Save, Eye, Heart, Repeat2, MessageCircle, TrendingUp, Star, Flame, Award, Hash, Lightbulb, Zap } from 'lucide-react';
import type { Item, Hashtag } from '@/types';
import { formatNumber } from '@/lib/utils';
import { downloadCSVRow } from '@/lib/csvExport';
import { showToast } from '@/components/layout/Toast';
import { useNavigate } from 'react-router-dom';
import { BookmarkButton } from '@/components/bookmarks/BookmarkButton';

interface CardProps {
  item: Item;
  showActions?: boolean;
  onTitleClick?: () => void;
  allHashtags?: Hashtag[];
  onTrendClick?: (hashtag: Hashtag) => void;
}

const badgeConfig: Record<string, { icon: typeof Star; color: string }> = {
  'Новость часа': { icon: Star, color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
  'Идея недели': { icon: Flame, color: 'bg-orange-100 text-orange-700 border-orange-300' },
  'Пост дня': { icon: TrendingUp, color: 'bg-blue-100 text-blue-700 border-blue-300' },
  'Товар недели': { icon: Star, color: 'bg-green-100 text-green-700 border-green-300' },
  'Автор дня': { icon: Award, color: 'bg-purple-100 text-purple-700 border-purple-300' },
};

export function Card({ item, showActions = false, onTitleClick, allHashtags = [], onTrendClick }: CardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  // Извлекаем хештеги из текста поста
  const extractHashtags = (text: string): string[] => {
    const hashtagRegex = /#[\wа-яА-ЯёЁ]+/gi;
    const matches = text.match(hashtagRegex);
    return matches || [];
  };

  // Находим связанные тренды по хештегам
  const findRelatedTrends = (): Hashtag[] => {
    if (!allHashtags.length || item.type !== 'post') return [];
    
    const hashtagsInText = extractHashtags(item.text + ' ' + item.title);
    if (!hashtagsInText.length) return [];

    return allHashtags
      .filter(trend => {
        const trendName = trend.hashtag.toLowerCase().replace('#', '');
        return hashtagsInText.some(tag => {
          const tagName = tag.toLowerCase().replace('#', '');
          return trendName.includes(tagName) || tagName.includes(trendName);
        });
      })
      .slice(0, 3) // Показываем максимум 3 связанных тренда
      .sort((a, b) => b.metrics.growthRate - a.metrics.growthRate); // Сортируем по росту
  };

  const relatedTrends = findRelatedTrends();

  // Генерируем Quick AI Insight для первого связанного тренда
  const getQuickInsight = () => {
    if (relatedTrends.length === 0 || !onTrendClick) return null;
    
    const topTrend = relatedTrends[0];
    const growthRate = topTrend.metrics.growthRate;
    const isHighGrowth = growthRate > 150;
    
    // Генерируем краткий инсайт на основе метрик тренда
    const insights = [];
    if (isHighGrowth) {
      insights.push(`Тренд ${topTrend.hashtag} показывает взрывной рост +${growthRate}%`);
    }
    if (topTrend.metrics.engagement > 7) {
      insights.push(`Вовлеченность ${topTrend.metrics.engagement}% выше среднего`);
    }
    if (topTrend.category) {
      insights.push(`Категория: ${topTrend.category}`);
    }
    
    return insights.length > 0 ? insights.join(' • ') : null;
  };

  const quickInsight = getQuickInsight();

  // Определяем окно возможности запуска для тренда
  const getOpportunityWindow = () => {
    if (relatedTrends.length === 0 || !onTrendClick) return null;
    
    const topTrend = relatedTrends[0];
    const growthRate = topTrend.metrics.growthRate;
    
    // Если рост > 200% - тренд в стадии роста, до пика 5-7 дней
    // Если рост > 100% - тренд растет, до пика 10-14 дней
    if (growthRate > 200) {
      return { daysToPeak: '5-7 дней', urgent: true };
    } else if (growthRate > 100) {
      return { daysToPeak: '10-14 дней', urgent: false };
    }
    
    return null;
  };

  const opportunityWindow = getOpportunityWindow();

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

      {/* Related Trends */}
      {relatedTrends.length > 0 && onTrendClick && (
        <div className="mb-4 pb-4 border-b border-tiktok-gray-100">
          <p className="text-xs text-tiktok-gray-500 mb-2 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            ⚡ Связанные тренды:
          </p>
          <div className="flex flex-wrap gap-2">
            {relatedTrends.map((trend) => (
              <button
                key={trend.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onTrendClick(trend);
                }}
                className="px-2 py-1 bg-tiktok-red/10 text-tiktok-red text-xs rounded-md hover:bg-tiktok-red/20 flex items-center gap-1 transition-colors"
              >
                <Hash className="w-3 h-3" />
                {trend.hashtag}
                <TrendingUp className="w-3 h-3" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quick AI Insight */}
      {quickInsight && relatedTrends.length > 0 && onTrendClick && (
        <div className="mb-4 pb-4 border-b border-tiktok-gray-100">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-l-4 border-purple-500 p-3 rounded-r-lg">
            <div className="flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs font-medium text-purple-900 mb-1">💡 Быстрый инсайт:</p>
                <p className="text-xs text-purple-700 mb-2">{quickInsight}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTrendClick(relatedTrends[0]);
                  }}
                  className="text-xs text-purple-600 hover:underline font-medium flex items-center gap-1"
                >
                  Открыть детальный анализ →
                  <TrendingUp className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Opportunity Window Badge */}
      {opportunityWindow && (
        <div className="mb-4 pb-4 border-b border-tiktok-gray-100">
          <div className={`bg-gradient-to-r ${opportunityWindow.urgent ? 'from-orange-500 to-red-500' : 'from-blue-500 to-cyan-500'} text-white px-4 py-2.5 rounded-lg text-xs font-medium flex items-center gap-2 shadow-md`}>
            <Zap className="w-4 h-4 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-bold">
                {opportunityWindow.urgent ? '⚡ Запустить сейчас' : '📈 Пик скоро'}
              </p>
              <p className="text-xs opacity-90 mt-0.5">
                {opportunityWindow.daysToPeak} до пика • Оптимальное время для запуска контента
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      {showActions && (
        <div className="flex flex-wrap items-center gap-2">
          <BookmarkButton item={item} type="post" />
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
