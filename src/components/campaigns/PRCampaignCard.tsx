import { motion } from 'framer-motion';
import { Newspaper, TrendingUp, Link, Smile, Meh, Frown, Award, Calendar } from 'lucide-react';
import type { Campaign } from '@/types';
import { formatNumber } from '@/lib/utils';

interface PRCampaignCardProps {
  campaign: Campaign;
  onClick?: (campaign: Campaign) => void;
}

export function PRCampaignCard({ campaign, onClick }: PRCampaignCardProps) {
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

  // Общий sentiment (weighted average)
  const totalSentiment = (metrics.sentimentPositive || 0) + (metrics.sentimentNeutral || 0) + (metrics.sentimentNegative || 0);
  const sentimentScore = totalSentiment > 0 
    ? ((metrics.sentimentPositive || 0) / totalSentiment) * 100 
    : 0;
  
  const sentimentColor = sentimentScore >= 70 
    ? 'text-green-600' 
    : sentimentScore >= 50 
    ? 'text-yellow-600' 
    : 'text-red-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => onClick?.(campaign)}
      className="card p-6 hover:shadow-xl transition-all duration-300 cursor-pointer bg-gradient-to-br from-white to-blue-50/30 border border-blue-100"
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
        {/* Media Reach */}
        <div className="p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Newspaper className="w-4 h-4 text-blue-600" />
            <span className="text-xs text-tiktok-gray-600">Охват СМИ</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">{formatNumber(metrics.mediaReach || 0)}</p>
          <p className="text-xs text-tiktok-gray-500 mt-1">
            {metrics.publications} публикаций
          </p>
        </div>

        {/* MIV */}
        <div className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Award className="w-4 h-4 text-purple-600" />
            <span className="text-xs text-tiktok-gray-600">MIV</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">{formatNumber(metrics.miv || 0)} ₽</p>
          <p className="text-xs text-tiktok-gray-500 mt-1">
            медийная ценность
          </p>
        </div>
      </div>

      {/* Sentiment Analysis */}
      <div className="mb-4 p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-tiktok-gray-700">Тональность упоминаний</span>
          <span className={`text-sm font-bold ${sentimentColor}`}>
            {sentimentScore.toFixed(0)}% позитив
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <Smile className="w-3 h-3 text-green-600" />
            <span className="text-tiktok-gray-600">{metrics.sentimentPositive}%</span>
          </div>
          <div className="flex items-center gap-1">
            <Meh className="w-3 h-3 text-yellow-600" />
            <span className="text-tiktok-gray-600">{metrics.sentimentNeutral}%</span>
          </div>
          <div className="flex items-center gap-1">
            <Frown className="w-3 h-3 text-red-600" />
            <span className="text-tiktok-gray-600">{metrics.sentimentNegative}%</span>
          </div>
        </div>
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {/* Backlinks */}
        <div className="text-center p-2 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg">
          <Link className="w-3 h-3 text-emerald-600 mx-auto mb-1" />
          <p className="text-xs text-tiktok-gray-600">Backlinks</p>
          <p className="text-sm font-bold text-tiktok-gray-900">{metrics.backlinks}</p>
        </div>

        {/* Growth */}
        <div className="text-center p-2 bg-gradient-to-br from-green-50 to-lime-50 rounded-lg">
          <TrendingUp className="w-3 h-3 text-green-600 mx-auto mb-1" />
          <p className="text-xs text-tiktok-gray-600">Рост</p>
          <p className="text-sm font-bold text-green-600">+{metrics.growthRate}%</p>
        </div>

        {/* Top outlets */}
        <div className="text-center p-2 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg">
          <Award className="w-3 h-3 text-indigo-600 mx-auto mb-1" />
          <p className="text-xs text-tiktok-gray-600">Топ СМИ</p>
          <p className="text-sm font-bold text-tiktok-gray-900">{metrics.topMediaOutlets}</p>
        </div>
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

