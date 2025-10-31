import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, Smile, Meh, Frown, BarChart2 } from 'lucide-react';

interface CompetitorAnalyticsSummaryProps {
  data: {
    shareOfVoice: number; // Доля упоминаний (%)
    shareOfVoiceChange: number; // Изменение доли упоминаний
    totalMentions: number; // Всего упоминаний
    mentionsChange: number; // Изменение упоминаний (%)
    sentimentPositive: number; // Позитивные упоминания (%)
    sentimentNeutral: number; // Нейтральные упоминания (%)
    sentimentNegative: number; // Негативные упоминания (%)
    sentimentDelta: number; // Баланс тональности (+ или -)
  };
}

export function CompetitorAnalyticsSummary({ data }: CompetitorAnalyticsSummaryProps) {
  const sovTrend = data.shareOfVoiceChange >= 0;
  const mentionsTrend = data.mentionsChange >= 0;
  const sentimentTrend = data.sentimentDelta >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 bg-gradient-to-br from-white to-orange-50/30"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
          <BarChart2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-tiktok-gray-900">Мониторинг конкурентов</h2>
          <p className="text-sm text-tiktok-gray-600">Анализ присутствия и sentiment в инфополе</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Доля упоминаний */}
        <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Доля упоминаний</span>
            {sovTrend ? (
              <TrendingUp className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600" />
            )}
          </div>
          <p className="text-3xl font-bold text-tiktok-gray-900 mb-1">{data.shareOfVoice}%</p>
          <p className={`text-sm font-medium ${sovTrend ? 'text-green-600' : 'text-red-600'}`}>
            {sovTrend ? '+' : ''}{data.shareOfVoiceChange}% за период
          </p>
        </div>

        {/* Activity Tracking */}
        <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Активность</span>
            <Activity className={`w-4 h-4 ${mentionsTrend ? 'text-green-600' : 'text-red-600'}`} />
          </div>
          <p className="text-3xl font-bold text-tiktok-gray-900 mb-1">{data.totalMentions}</p>
          <p className={`text-sm font-medium ${mentionsTrend ? 'text-green-600' : 'text-red-600'}`}>
            {mentionsTrend ? '+' : ''}{data.mentionsChange}% упоминаний
          </p>
        </div>

        {/* Баланс тональности */}
        <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Баланс тональности</span>
            {sentimentTrend ? (
              <Smile className="w-4 h-4 text-green-600" />
            ) : (
              <Frown className="w-4 h-4 text-red-600" />
            )}
          </div>
          <p className="text-3xl font-bold text-tiktok-gray-900 mb-1">
            {sentimentTrend ? '+' : ''}{data.sentimentDelta}
          </p>
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1">
              <Smile className="w-3 h-3 text-green-600" />
              <span>{data.sentimentPositive}%</span>
            </div>
            <div className="flex items-center gap-1">
              <Meh className="w-3 h-3 text-yellow-600" />
              <span>{data.sentimentNeutral}%</span>
            </div>
            <div className="flex items-center gap-1">
              <Frown className="w-3 h-3 text-red-600" />
              <span>{data.sentimentNegative}%</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

