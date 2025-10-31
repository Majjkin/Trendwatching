import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingUp, Sparkles, ArrowRight, Eye } from 'lucide-react';
import type { Item, Hashtag } from '@/types';
import { Card } from '@/components/cards/Card';
import { TrendDetailModal } from '@/components/trends/TrendDetailModal';

interface PersonalRecommendationsProps {
  recommendedItems?: Item[];
  recommendedTrends?: Hashtag[];
  onTrendClick?: (hashtag: Hashtag) => void;
}

// Моковые данные для демонстрации UI
const mockRecommendedItems: Item[] = [
  {
    id: 'rec1',
    type: 'post',
    platform: 'TT',
    title: 'Осенние тренды в fashion',
    text: 'Укороченные носки и кружева становятся вирусными',
    author: 'fashion_trends',
    url: '#',
    category: 'Fashion',
    metrics: {
      views: 1250000,
      reactions_total: 89000,
      trend_score: 92,
    },
    badges: ['Пост дня'],
  },
  {
    id: 'rec2',
    type: 'post',
    platform: 'IG',
    title: 'Мягкий свет и макро кружева',
    text: 'Визуальный контент с мягким светом показывает высокую вовлеченность',
    author: 'visual_studio',
    url: '#',
    category: 'Beauty',
    metrics: {
      views: 890000,
      reactions_total: 67000,
      trend_score: 88,
    },
  },
];

const mockRecommendedTrends: Hashtag[] = [
  {
    id: 'trend1',
    rank: 1,
    hashtag: '#укороченныеноски',
    category: 'Мода',
    metrics: {
      postsCount: 12500,
      rankChange: 15,
      trendDirection: 'up',
      growthRate: 245,
      engagement: 8.5,
      reach: 2500000,
    },
    relatedCreators: [],
    trendData: [10, 15, 25, 40, 65, 85, 100],
    createdAt: '2025-10-20',
    updatedAt: '2025-10-30',
  },
  {
    id: 'trend2',
    rank: 3,
    hashtag: '#макрокружева',
    category: 'Мода',
    metrics: {
      postsCount: 8900,
      rankChange: 8,
      trendDirection: 'up',
      growthRate: 182,
      engagement: 7.8,
      reach: 1800000,
    },
    relatedCreators: [],
    trendData: [8, 12, 20, 35, 55, 75, 100],
    createdAt: '2025-10-22',
    updatedAt: '2025-10-30',
  },
];

export function PersonalRecommendations({
  recommendedItems = mockRecommendedItems,
  recommendedTrends = mockRecommendedTrends,
  onTrendClick,
}: PersonalRecommendationsProps) {
  const [selectedTrend, setSelectedTrend] = useState<Hashtag | null>(null);
  const [allHashtags] = useState<Hashtag[]>(recommendedTrends);

  const handleTrendClick = (hashtag: Hashtag) => {
    setSelectedTrend(hashtag);
    if (onTrendClick) {
      onTrendClick(hashtag);
    }
  };

  // Определяем actionable badges для трендов
  const getActionableBadge = (trend: Hashtag) => {
    const growthRate = trend.metrics.growthRate;
    
    if (growthRate > 200) {
      return {
        label: '⚡ Запустить сейчас',
        description: '5-7 дней до пика',
        color: 'bg-gradient-to-r from-red-500 to-orange-500',
        urgent: true,
      };
    } else if (growthRate > 100) {
      return {
        label: '📈 Пик скоро',
        description: '10-14 дней до пика',
        color: 'bg-gradient-to-r from-blue-500 to-cyan-500',
        urgent: false,
      };
    }
    
    return null;
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-md">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-tiktok-gray-900">
                Рекомендации контента и трендов
              </h2>
              <p className="text-sm text-tiktok-gray-600 mt-1">
                Подобрано специально для вас на основе ваших интересов
              </p>
            </div>
          </div>
        </div>

        {/* Recommended Content */}
        {recommendedItems.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-tiktok-gray-900 flex items-center gap-2">
              <Eye className="w-5 h-5 text-tiktok-red" />
              Рекомендуемый контент
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendedItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card
                    item={item}
                    showActions={true}
                    allHashtags={allHashtags}
                    onTrendClick={handleTrendClick}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Trends */}
        {recommendedTrends.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-tiktok-gray-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-tiktok-red" />
              Рекомендуемые тренды
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendedTrends.map((trend) => {
                const badge = getActionableBadge(trend);
                
                return (
                  <motion.div
                    key={trend.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="card p-5 hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => handleTrendClick(trend)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-tiktok-gray-900 mb-1">
                          {trend.hashtag}
                        </h4>
                        {trend.category && (
                          <span className="text-sm text-tiktok-gray-600">
                            {trend.category}
                          </span>
                        )}
                      </div>
                      {badge && (
                        <div className={`${badge.color} text-white px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap ml-2`}>
                          {badge.label}
                        </div>
                      )}
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="bg-tiktok-gray-50 p-2 rounded-lg">
                        <div className="text-xs text-tiktok-gray-600 mb-1">Рост</div>
                        <div className="text-lg font-bold text-green-600">
                          +{trend.metrics.growthRate}%
                        </div>
                      </div>
                      <div className="bg-tiktok-gray-50 p-2 rounded-lg">
                        <div className="text-xs text-tiktok-gray-600 mb-1">Вовлеченность</div>
                        <div className="text-lg font-bold text-blue-600">
                          {trend.metrics.engagement}%
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    {badge && (
                      <div className="text-xs text-tiktok-gray-600 mb-2">
                        {badge.description}
                      </div>
                    )}

                    {/* Action */}
                    <div className="flex items-center gap-2 text-sm text-tiktok-red font-medium mt-3">
                      Открыть детали
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {recommendedItems.length === 0 && recommendedTrends.length === 0 && (
          <div className="text-center py-12">
            <Sparkles className="w-16 h-16 text-tiktok-gray-300 mx-auto mb-4" />
            <p className="text-tiktok-gray-500 text-lg">
              Рекомендации появятся после просмотра контента
            </p>
          </div>
        )}
      </motion.div>

      {/* Trend Detail Modal */}
      {selectedTrend && (
        <TrendDetailModal
          hashtag={selectedTrend}
          isOpen={!!selectedTrend}
          onClose={() => setSelectedTrend(null)}
        />
      )}
    </>
  );
}

