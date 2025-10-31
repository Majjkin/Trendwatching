import { motion } from 'framer-motion';
import { Target, TrendingUp, Award, Activity } from 'lucide-react';

interface ProfileAnalyticsSummaryProps {
  data: {
    personalKPI: number; // Личный KPI (%)
    kpiChange: number; // Изменение KPI
    personalROI: number; // Личный ROI
    roiChange: number; // Изменение ROI
    teamRating: number; // Рейтинг в команде (из 10)
    ratingChange: number; // Изменение рейтинга
    activeCampaigns: number; // Активных кампаний
    completedThisMonth: number; // Завершено в этом месяце
  };
}

export function ProfileAnalyticsSummary({ data }: ProfileAnalyticsSummaryProps) {
  const kpiTrend = data.kpiChange >= 0;
  const roiTrend = data.roiChange >= 0;
  const ratingTrend = data.ratingChange >= 0;

  // KPI color
  const kpiColor = data.personalKPI >= 100 
    ? 'text-green-600' 
    : data.personalKPI >= 80 
    ? 'text-blue-600' 
    : data.personalKPI >= 60 
    ? 'text-yellow-600' 
    : 'text-red-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 bg-gradient-to-br from-white to-purple-50/30"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <Target className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-tiktok-gray-900">Персональная эффективность</h2>
          <p className="text-sm text-tiktok-gray-600">Ваши метрики и достижения</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Personal KPI */}
        <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Личный KPI</span>
            <Target className={`w-4 h-4 ${kpiTrend ? 'text-green-600' : 'text-red-600'}`} />
          </div>
          <p className={`text-3xl font-bold mb-1 ${kpiColor}`}>{data.personalKPI}%</p>
          <p className={`text-sm font-medium ${kpiTrend ? 'text-green-600' : 'text-red-600'}`}>
            {kpiTrend ? '+' : ''}{data.kpiChange}% за период
          </p>
        </div>

        {/* Personal ROI */}
        <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Личный ROI</span>
            <TrendingUp className={`w-4 h-4 ${roiTrend ? 'text-green-600' : 'text-red-600'}`} />
          </div>
          <p className="text-3xl font-bold text-tiktok-gray-900 mb-1">×{data.personalROI}</p>
          <p className={`text-sm font-medium ${roiTrend ? 'text-green-600' : 'text-red-600'}`}>
            {roiTrend ? '+' : ''}{data.roiChange} за период
          </p>
        </div>

        {/* Team Rating */}
        <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Рейтинг</span>
            <Award className={`w-4 h-4 ${ratingTrend ? 'text-green-600' : 'text-red-600'}`} />
          </div>
          <p className="text-3xl font-bold text-tiktok-gray-900 mb-1">{data.teamRating}/10</p>
          <p className={`text-sm font-medium ${ratingTrend ? 'text-green-600' : 'text-red-600'}`}>
            {ratingTrend ? '+' : ''}{data.ratingChange.toFixed(1)} в команде
          </p>
        </div>

        {/* Activity */}
        <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Активность</span>
            <Activity className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-tiktok-gray-900 mb-1">{data.activeCampaigns}</p>
          <p className="text-sm text-tiktok-gray-600">
            завершено: {data.completedThisMonth} в месяц
          </p>
        </div>
      </div>
    </motion.div>
  );
}

