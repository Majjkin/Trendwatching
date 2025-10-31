import { motion } from 'framer-motion';
import { Calendar, ShoppingCart, TrendingUp, Star, DollarSign, Percent } from 'lucide-react';
import type { Campaign } from '@/types';

interface CommerceCampaignCardProps {
  campaign: Campaign;
  onClick?: (campaign: Campaign) => void;
}

export function CommerceCampaignCard({ campaign, onClick }: CommerceCampaignCardProps) {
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

  // Форматирование чисел
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  const formatCurrency = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M ₽`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K ₽`;
    return `${num} ₽`;
  };

  // Рейтинг звездами
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'fill-yellow-400 text-yellow-400'
            : i < rating
            ? 'fill-yellow-400 text-yellow-400 opacity-50'
            : 'text-gray-300'
        }`}
      />
    ));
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

      {/* Revenue & Orders */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="w-4 h-4 text-green-600" />
            <span className="text-xs text-tiktok-gray-600">Выручка</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">{formatCurrency(metrics.revenue || 0)}</p>
        </div>

        <div className="p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <ShoppingCart className="w-4 h-4 text-blue-600" />
            <span className="text-xs text-tiktok-gray-600">Заказы</span>
          </div>
          <p className="text-2xl font-bold text-tiktok-gray-900">{metrics.orders || 0}</p>
          <p className="text-xs text-tiktok-gray-500 mt-1">
            ср. чек {formatCurrency(metrics.averageCheck || 0)}
          </p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {/* Conversion */}
        <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-purple-600" />
            <span className="text-xs text-tiktok-gray-600">CR</span>
          </div>
          <p className="text-xl font-bold text-tiktok-gray-900">{metrics.conversion}%</p>
        </div>

        {/* Margin */}
        <div className="text-center p-3 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Percent className="w-3 h-3 text-amber-600" />
            <span className="text-xs text-tiktok-gray-600">Маржа</span>
          </div>
          <p className="text-xl font-bold text-tiktok-gray-900">{metrics.margin}%</p>
        </div>

        {/* ROAS */}
        <div className="text-center p-3 bg-gradient-to-br from-tiktok-red/10 to-tiktok-blue/10 rounded-lg">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-tiktok-red" />
            <span className="text-xs text-tiktok-gray-600">ROAS</span>
          </div>
          <p className="text-xl font-bold text-tiktok-gray-900">×{metrics.roas}</p>
        </div>
      </div>

      {/* Rating */}
      <div className="mb-4 p-3 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-tiktok-gray-700">Рейтинг товаров</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {renderStars(metrics.rating || 0)}
            </div>
            <span className="text-sm font-bold text-tiktok-gray-900">{metrics.rating}</span>
            <span className="text-xs text-tiktok-gray-500">({metrics.reviewsCount} отзывов)</span>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="flex items-center justify-between text-xs text-tiktok-gray-600 mb-4 pb-4 border-b border-tiktok-gray-200">
        <span>📦 Возвраты: <span className="font-semibold text-tiktok-gray-900">{metrics.returnRate}%</span></span>
        <span>💰 Расход на рекламу: <span className="font-semibold text-tiktok-gray-900">{formatCurrency(metrics.adSpend || 0)}</span></span>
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

