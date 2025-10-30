import { TrendingUp, Sparkles, AlertCircle, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Recommendation } from '@/types';

interface RecommendationCardProps {
  recommendation: Recommendation;
  onViewCreator?: (creatorId: string) => void;
}

export function RecommendationCard({ recommendation, onViewCreator }: RecommendationCardProps) {
  const priorityConfig = {
    high: {
      bg: 'bg-gradient-to-br from-tiktok-red/10 to-red-100/50',
      border: 'border-tiktok-red',
      badge: 'bg-tiktok-red text-white',
      icon: AlertCircle,
      label: 'Высокий приоритет',
    },
    medium: {
      bg: 'bg-gradient-to-br from-yellow-50 to-orange-50',
      border: 'border-yellow-400',
      badge: 'bg-yellow-500 text-white',
      icon: TrendingUp,
      label: 'Средний приоритет',
    },
    low: {
      bg: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      border: 'border-blue-400',
      badge: 'bg-blue-500 text-white',
      icon: Sparkles,
      label: 'Низкий приоритет',
    },
  };

  const config = priorityConfig[recommendation.priority];
  const PriorityIcon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative rounded-xl p-6 border-2 ${config.border} ${config.bg} flex flex-col h-full`}
    >
      {/* Priority badge */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${config.badge} flex items-center gap-1`}>
          <PriorityIcon className="w-3 h-3" />
          {config.label}
        </span>
        {recommendation.type === 'creator' && (
          <span className="text-xs text-tiktok-gray-500 bg-white/60 px-2 py-1 rounded-full">
            Блогер
          </span>
        )}
        {recommendation.type === 'trend' && (
          <span className="text-xs text-tiktok-gray-500 bg-white/60 px-2 py-1 rounded-full flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            Тренд
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-tiktok-gray-900 mb-3 flex-shrink-0">
        {recommendation.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-tiktok-gray-700 mb-4 leading-relaxed flex-grow">
        {recommendation.description}
      </p>

      {/* Metrics */}
      {recommendation.metrics && (
        <div className="flex flex-wrap gap-4 mb-4 flex-shrink-0">
          {recommendation.metrics.growthRate !== undefined && (
            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/60 rounded-lg">
                <TrendingUp className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-lg font-bold text-green-600">
                  +{recommendation.metrics.growthRate}%
                </div>
                <div className="text-xs text-tiktok-gray-600">Рост</div>
              </div>
            </div>
          )}
          {recommendation.metrics.engagement !== undefined && (
            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/60 rounded-lg">
                <Sparkles className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <div className="text-lg font-bold text-purple-600">
                  {recommendation.metrics.engagement}%
                </div>
                <div className="text-xs text-tiktok-gray-600">Вовлечённость</div>
              </div>
            </div>
          )}
          {recommendation.metrics.potential !== undefined && (
            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/60 rounded-lg">
                <AlertCircle className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <div className="text-lg font-bold text-orange-600">
                  {recommendation.metrics.potential}/100
                </div>
                <div className="text-xs text-tiktok-gray-600">Потенциал</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Reason */}
      <div className={`p-3 bg-white/60 rounded-lg flex-shrink-0 ${recommendation.creatorId ? 'mb-4' : ''}`}>
        <p className="text-sm text-tiktok-gray-700">
          <span className="font-semibold">Почему мы рекомендуем:</span> {recommendation.reason}
        </p>
      </div>

      {/* Action */}
      {recommendation.creatorId && onViewCreator && (
        <button
          onClick={() => onViewCreator(recommendation.creatorId!)}
          className="btn-primary w-full flex items-center justify-center gap-2 flex-shrink-0 mt-auto"
        >
          Посмотреть профиль
          <ArrowUpRight className="w-4 h-4" />
        </button>
      )}
    </motion.div>
  );
}

