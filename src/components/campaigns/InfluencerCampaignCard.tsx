import { motion } from 'framer-motion';
import { Users, TrendingUp, DollarSign, Target, CheckCircle, Calendar, Heart, Eye } from 'lucide-react';
import type { Campaign } from '@/types';
import { formatNumber } from '@/lib/utils';

interface InfluencerCampaignCardProps {
  campaign: Campaign;
  onClick?: (campaign: Campaign) => void;
}

export function InfluencerCampaignCard({ campaign, onClick }: InfluencerCampaignCardProps) {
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

  // Цвет прогресса KPI
  const kpiProgress = metrics.kpiCurrent || 0;
  const kpiColor = kpiProgress >= 100 
    ? 'bg-green-500' 
    : kpiProgress >= 80 
    ? 'bg-blue-500' 
    : kpiProgress >= 60 
    ? 'bg-yellow-500' 
    : 'bg-red-500';

  // Цвет ROI
  const roiValue = metrics.roi || 0;
  const roiColor = roiValue >= 3 
    ? 'text-green-600' 
    : roiValue >= 2 
    ? 'text-blue-600' 
    : roiValue >= 1 
    ? 'text-yellow-600' 
    : 'text-red-600';

  // Цвет Affinity Score
  const affinityValue = metrics.affinityScore || 0;
  const affinityColor = affinityValue >= 80 
    ? 'text-green-600' 
    : affinityValue >= 60 
    ? 'text-blue-600' 
    : 'text-yellow-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => onClick?.(campaign)}
      className="card p-6 hover:shadow-xl transition-all duration-300 cursor-pointer bg-gradient-to-br from-white to-purple-50/30 border border-purple-100"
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

      <p className="text-sm text-tiktok-gray-600 mb-4">{campaign.description}</p>

      {/* Main Metrics */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {/* Reach */}
        <div className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Eye className="w-4 h-4 text-purple-600" />
            <span className="text-xs text-tiktok-gray-600">Охват</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">{formatNumber(metrics.totalReach || 0)}</p>
        </div>

        {/* Engagements */}
        <div className="p-3 bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Heart className="w-4 h-4 text-pink-600" />
            <span className="text-xs text-tiktok-gray-600">Вовлечения</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">{formatNumber(metrics.totalEngagements || 0)}</p>
          <p className="text-xs text-tiktok-gray-500 mt-1">
            ER: {metrics.avgEngagementRate?.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {/* CPM */}
        <div className="text-center p-2 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
          <DollarSign className="w-3 h-3 text-blue-600 mx-auto mb-1" />
          <p className="text-xs text-tiktok-gray-600">CPM</p>
          <p className="text-sm font-bold text-tiktok-gray-900">{metrics.cpm}₽</p>
        </div>

        {/* ROI */}
        <div className="text-center p-2 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
          <TrendingUp className="w-3 h-3 text-green-600 mx-auto mb-1" />
          <p className="text-xs text-tiktok-gray-600">ROI</p>
          <p className={`text-sm font-bold ${roiColor}`}>×{metrics.roi}</p>
        </div>

        {/* Affinity */}
        <div className="text-center p-2 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg">
          <Target className="w-3 h-3 text-amber-600 mx-auto mb-1" />
          <p className="text-xs text-tiktok-gray-600">Affinity</p>
          <p className={`text-sm font-bold ${affinityColor}`}>{metrics.affinityScore}</p>
        </div>

        {/* Content */}
        <div className="text-center p-2 bg-gradient-to-br from-violet-50 to-purple-50 rounded-lg">
          <CheckCircle className="w-3 h-3 text-violet-600 mx-auto mb-1" />
          <p className="text-xs text-tiktok-gray-600">Контент</p>
          <p className="text-sm font-bold text-tiktok-gray-900">
            {metrics.contentPublished}/{metrics.contentPlanned}
          </p>
        </div>
      </div>

      {/* Spend Info */}
      <div className="mb-4 p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg flex items-center justify-between">
        <span className="text-sm text-tiktok-gray-600">💰 Расход</span>
        <span className="text-sm font-bold text-tiktok-gray-900">
          {formatNumber(metrics.totalSpent || 0)} ₽
        </span>
      </div>

      {/* KPI Progress */}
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

