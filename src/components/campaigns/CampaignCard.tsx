import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Calendar, DollarSign, Eye, MousePointer, ShoppingCart, Target } from 'lucide-react';
import type { Campaign } from '@/types';

interface CampaignCardProps {
  campaign: Campaign;
  onClick?: (campaign: Campaign) => void;
}

export function CampaignCard({ campaign, onClick }: CampaignCardProps) {
  const { metrics } = campaign;
  
  // Вычисляем процент потраченного бюджета
  const budget = metrics.budget ?? 0;
  const spent = metrics.spent ?? 0;
  const budgetProgress = budget > 0 ? (spent / budget) * 100 : 0;
  const budgetLeft = budget - spent;
  
  // Определяем статус выполнения KPI
  const kpiProgress = (metrics.kpiCurrent / metrics.kpiTarget) * 100;
  const kpiStatus = metrics.kpiCurrent >= metrics.kpiTarget ? 'success' : 
                    metrics.kpiCurrent >= metrics.kpiTarget * 0.8 ? 'warning' : 'danger';
  
  // Цвета для статусов
  const statusColors = {
    active: 'bg-green-100 text-green-700 border-green-300',
    paused: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    completed: 'bg-blue-100 text-blue-700 border-blue-300',
    draft: 'bg-gray-100 text-gray-700 border-gray-300',
  };
  
  const kpiColors = {
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    danger: 'bg-red-500',
  };
  
  const statusLabels = {
    active: 'Активна',
    paused: 'На паузе',
    completed: 'Завершена',
    draft: 'Черновик',
  };
  
  // Форматирование даты
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
  };
  
  // Иконка изменения KPI
  const KpiIcon = metrics.kpiCurrent >= metrics.kpiTarget ? TrendingUp : 
                  metrics.kpiCurrent >= metrics.kpiTarget * 0.8 ? Minus : TrendingDown;
  
  const kpiIconColor = metrics.kpiCurrent >= metrics.kpiTarget ? 'text-green-600' : 
                       metrics.kpiCurrent >= metrics.kpiTarget * 0.8 ? 'text-yellow-600' : 'text-red-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="card p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
      onClick={() => onClick?.(campaign)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-tiktok-gray-900 mb-2">{campaign.name}</h3>
          {campaign.description && (
            <p className="text-sm text-tiktok-gray-600 mb-2">{campaign.description}</p>
          )}
          <div className="flex items-center gap-2 text-xs text-tiktok-gray-500">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(campaign.startDate)} — {formatDate(campaign.endDate)}</span>
          </div>
        </div>
        <span className={`badge border text-xs ${statusColors[campaign.status]}`}>
          {statusLabels[campaign.status]}
        </span>
      </div>

      {/* Budget Progress */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-tiktok-gray-600" />
            <span className="text-sm font-medium text-tiktok-gray-700">Бюджет</span>
          </div>
          <div className="text-sm">
            <span className="font-bold text-tiktok-gray-900">{spent.toLocaleString()} ₽</span>
            <span className="text-tiktok-gray-500"> / {budget.toLocaleString()} ₽</span>
          </div>
        </div>
        <div className="w-full bg-tiktok-gray-100 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-tiktok-blue to-tiktok-red h-full transition-all duration-500"
            style={{ width: `${Math.min(budgetProgress, 100)}%` }}
          />
        </div>
        <div className="text-xs text-tiktok-gray-500 mt-1">
          Остаток: {budgetLeft.toLocaleString()} ₽
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Eye className="w-3 h-3 text-tiktok-gray-500" />
          </div>
          <div className="text-lg font-bold text-tiktok-gray-900">
            {metrics.impressions ? ((metrics.impressions / 1000).toFixed(0)) + 'K' : '—'}
          </div>
          <div className="text-xs text-tiktok-gray-500">Показы</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <MousePointer className="w-3 h-3 text-tiktok-gray-500" />
          </div>
          <div className="text-lg font-bold text-tiktok-gray-900">
            {metrics.ctr ? metrics.ctr.toFixed(1) + '%' : '—'}
          </div>
          <div className="text-xs text-tiktok-gray-500">CTR</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <ShoppingCart className="w-3 h-3 text-tiktok-gray-500" />
          </div>
          <div className="text-lg font-bold text-tiktok-gray-900">
            {metrics.cr ? metrics.cr.toFixed(1) + '%' : '—'}
          </div>
          <div className="text-xs text-tiktok-gray-500">CR</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <DollarSign className="w-3 h-3 text-tiktok-gray-500" />
          </div>
          <div className="text-lg font-bold text-tiktok-gray-900">
            {metrics.cpa ? metrics.cpa.toFixed(0) + ' ₽' : '—'}
          </div>
          <div className="text-xs text-tiktok-gray-500">CPA</div>
        </div>
      </div>

      {/* KPI Progress */}
      <div className="pt-4 border-t border-tiktok-gray-100">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-tiktok-gray-600" />
            <span className="text-sm font-medium text-tiktok-gray-700">Достижение KPI</span>
          </div>
          <div className="flex items-center gap-1">
            <KpiIcon className={`w-4 h-4 ${kpiIconColor}`} />
            <span className={`text-sm font-bold ${kpiIconColor}`}>
              {metrics.kpiCurrent}%
            </span>
          </div>
        </div>
        <div className="w-full bg-tiktok-gray-100 rounded-full h-2 overflow-hidden">
          <div 
            className={`${kpiColors[kpiStatus]} h-full transition-all duration-500`}
            style={{ width: `${Math.min(kpiProgress, 100)}%` }}
          />
        </div>
        <div className="text-xs text-tiktok-gray-500 mt-1">
          Цель: {metrics.kpiTarget}%
        </div>
      </div>
    </motion.div>
  );
}

