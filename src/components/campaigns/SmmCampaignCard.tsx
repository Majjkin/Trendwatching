import { motion } from 'framer-motion';
import { Calendar, Target, TrendingUp, Clock, Zap, Users } from 'lucide-react';
import type { Campaign } from '@/types';

interface SmmCampaignCardProps {
  campaign: Campaign;
  onClick?: (campaign: Campaign) => void;
}

export function SmmCampaignCard({ campaign, onClick }: SmmCampaignCardProps) {
  const { name, status, startDate, endDate, metrics } = campaign;
  
  // Статус кампании
  const statusConfig = {
    active: { label: 'Активна', color: 'bg-green-100 text-green-700 border-green-300' },
    paused: { label: 'На паузе', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
    completed: { label: 'Завершена', color: 'bg-blue-100 text-blue-700 border-blue-300' },
    draft: { label: 'Черновик', color: 'bg-gray-100 text-gray-700 border-gray-300' }
  };

  // Форматирование дат
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', { 
      day: 'numeric', 
      month: 'short' 
    });
  };

  // Прогресс контент-плана
  const contentProgress = ((metrics.contentPlanCompleted || 0) / (metrics.contentPlanTotal || 1)) * 100;
  
  // Прогресс охвата
  const reachProgress = ((metrics.reachCurrent || 0) / (metrics.reachTarget || 1)) * 100;
  
  // Цвет прогресса KPI
  const kpiProgress = metrics.kpiCurrent || 0;
  const kpiColor = kpiProgress >= 100 
    ? 'bg-green-500' 
    : kpiProgress >= 80 
    ? 'bg-blue-500' 
    : kpiProgress >= 60 
    ? 'bg-yellow-500' 
    : 'bg-red-500';

  // Форматирование чисел
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => onClick?.(campaign)}
      className="card p-6 hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-tiktok-gray-900 mb-2">{name}</h3>
          <div className="flex items-center gap-2 text-sm text-tiktok-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(startDate)} — {formatDate(endDate)}</span>
          </div>
        </div>
        <span className={`badge border text-xs ${statusConfig[status].color}`}>
          {statusConfig[status].label}
        </span>
      </div>

      {/* Контент-план */}
      <div className="mb-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-tiktok-gray-700">📝 Контент-план</span>
          <span className="text-sm font-bold text-purple-600">
            {metrics.contentPlanCompleted}/{metrics.contentPlanTotal}
          </span>
        </div>
        <div className="relative w-full h-2 bg-white rounded-full overflow-hidden">
          <div
            className="absolute h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(contentProgress, 100)}%` }}
          ></div>
        </div>
      </div>

      {/* Метрики в 2 колонки */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {/* Средний ER */}
        <div className="p-3 bg-gradient-to-br from-tiktok-red/10 to-tiktok-blue/10 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-tiktok-red" />
            <span className="text-xs text-tiktok-gray-600">Средний ER</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">{metrics.avgEngagementRate}%</p>
        </div>

        {/* Вирусность */}
        <div className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-green-600" />
            <span className="text-xs text-tiktok-gray-600">Вирусность</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">×{metrics.viralCoefficient}</p>
        </div>

        {/* CPE */}
        <div className="p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Target className="w-4 h-4 text-blue-600" />
            <span className="text-xs text-tiktok-gray-600">CPE</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">{metrics.costPerEngagement}₽</p>
        </div>

        {/* Лучшее время */}
        <div className="p-3 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-amber-600" />
            <span className="text-xs text-tiktok-gray-600">Лучшее время</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">{metrics.bestPostingTime}</p>
        </div>
      </div>

      {/* Охват */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-tiktok-gray-600" />
            <span className="text-sm font-medium text-tiktok-gray-700">Охват</span>
          </div>
          <span className="text-sm font-bold text-tiktok-gray-900">
            {formatNumber(metrics.reachCurrent || 0)} / {formatNumber(metrics.reachTarget || 0)}
          </span>
        </div>
        <div className="relative w-full h-2 bg-tiktok-gray-200 rounded-full overflow-hidden">
          <div
            className={`absolute h-full rounded-full transition-all duration-500 ${
              reachProgress >= 100 ? 'bg-green-500' : 'bg-blue-500'
            }`}
            style={{ width: `${Math.min(reachProgress, 100)}%` }}
          ></div>
        </div>
      </div>

      {/* Достижение KPI */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-tiktok-gray-700">🎯 Достижение KPI</span>
          <span className="text-sm font-bold text-tiktok-gray-900">{kpiProgress}%</span>
        </div>
        <div className="relative w-full h-2 bg-tiktok-gray-200 rounded-full overflow-hidden">
          <div
            className={`absolute h-full rounded-full transition-all duration-500 ${kpiColor}`}
            style={{ width: `${Math.min(kpiProgress, 100)}%` }}
          ></div>
        </div>
      </div>
    </motion.div>
  );
}

