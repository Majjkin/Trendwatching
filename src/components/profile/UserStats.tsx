import { motion } from 'framer-motion';
import { Eye, Sparkles, TrendingUp, BookOpen, Zap } from 'lucide-react';

interface UserStatsProps {
  viewedTrends?: number;
  savedPrompts?: number;
  launchedCampaigns?: number;
  favoriteCategories?: string[];
}

// Моковые данные для демонстрации UI
const defaultStats = {
  viewedTrends: 28,
  savedPrompts: 12,
  launchedCampaigns: 5,
  favoriteCategories: ['Fashion', 'Beauty', 'Lifestyle'],
};

export function UserStats({
  viewedTrends = defaultStats.viewedTrends,
  savedPrompts = defaultStats.savedPrompts,
  launchedCampaigns = defaultStats.launchedCampaigns,
  favoriteCategories = defaultStats.favoriteCategories,
}: UserStatsProps) {
  const stats = [
    {
      label: 'Просмотрено трендов',
      value: viewedTrends,
      icon: Eye,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'Сохранено промптов',
      value: savedPrompts,
      icon: Sparkles,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      label: 'Запущено кампаний',
      value: launchedCampaigns,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 space-y-5"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-tiktok-red to-tiktok-blue rounded-xl flex items-center justify-center shadow-md">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-tiktok-gray-900">
            Активность
          </h2>
          <p className="text-sm text-tiktok-gray-600 mt-1">
            Ваша статистика по использованию платформы
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`${stat.bgColor} p-4 rounded-lg border-2 border-transparent hover:border-tiktok-gray-200 transition-all`}
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-sm font-medium text-tiktok-gray-700">
                  {stat.label}
                </span>
              </div>
              <div className={`text-3xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Favorite Categories */}
      {favoriteCategories.length > 0 && (
        <div className="pt-4 border-t border-tiktok-gray-200">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-tiktok-gray-600" />
            <span className="text-sm font-medium text-tiktok-gray-700">
              Популярные категории
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {favoriteCategories.map((category) => (
              <span
                key={category}
                className="px-3 py-1.5 bg-tiktok-gray-100 text-tiktok-gray-700 rounded-lg text-sm font-medium hover:bg-tiktok-gray-200 transition-colors"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

