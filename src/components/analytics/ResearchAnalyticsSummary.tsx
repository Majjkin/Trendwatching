import { motion } from 'framer-motion';
import { FileText, Download, TrendingUp, Lightbulb } from 'lucide-react';

interface ResearchAnalyticsSummaryProps {
  data: {
    presentationsCreated: number; // Создано презентаций за период
    presentationsChange: number; // Изменение количества (%)
    totalDownloads: number; // Всего скачиваний
    downloadsChange: number; // Изменение скачиваний (%)
    adoptionRate: number; // Процент использования инсайтов (%)
    adoptionChange: number; // Изменение adoption rate
    topInsight: string; // Топовый инсайт периода
    topInsightDownloads: number; // Количество скачиваний топового инсайта
  };
}

export function ResearchAnalyticsSummary({ data }: ResearchAnalyticsSummaryProps) {
  const presentationsTrend = data.presentationsChange >= 0;
  const downloadsTrend = data.downloadsChange >= 0;
  const adoptionTrend = data.adoptionChange >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6 bg-gradient-to-br from-white to-indigo-50/30"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-tiktok-gray-900">Исследовательская активность</h2>
          <p className="text-sm text-tiktok-gray-600">Производство и внедрение инсайтов</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* Presentations Created */}
        <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Презентации</span>
            <FileText className={`w-4 h-4 ${presentationsTrend ? 'text-green-600' : 'text-red-600'}`} />
          </div>
          <p className="text-3xl font-bold text-tiktok-gray-900 mb-1">{data.presentationsCreated}</p>
          <p className={`text-sm font-medium ${presentationsTrend ? 'text-green-600' : 'text-red-600'}`}>
            {presentationsTrend ? '+' : ''}{data.presentationsChange}% за период
          </p>
        </div>

        {/* Downloads */}
        <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Скачивания</span>
            <Download className={`w-4 h-4 ${downloadsTrend ? 'text-green-600' : 'text-red-600'}`} />
          </div>
          <p className="text-3xl font-bold text-tiktok-gray-900 mb-1">{data.totalDownloads}</p>
          <p className={`text-sm font-medium ${downloadsTrend ? 'text-green-600' : 'text-red-600'}`}>
            {downloadsTrend ? '+' : ''}{data.downloadsChange}% скачиваний
          </p>
        </div>

        {/* Adoption Rate */}
        <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Adoption Rate</span>
            <TrendingUp className={`w-4 h-4 ${adoptionTrend ? 'text-green-600' : 'text-red-600'}`} />
          </div>
          <p className="text-3xl font-bold text-tiktok-gray-900 mb-1">{data.adoptionRate}%</p>
          <p className={`text-sm font-medium ${adoptionTrend ? 'text-green-600' : 'text-red-600'}`}>
            {adoptionTrend ? '+' : ''}{data.adoptionChange}% использования
          </p>
        </div>
      </div>

      {/* Top Insight Highlight */}
      <div className="p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg border border-amber-200">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-tiktok-gray-700">💡 Топовый инсайт периода</span>
              <span className="text-xs text-tiktok-gray-600">
                <Download className="w-3 h-3 inline mr-1" />
                {data.topInsightDownloads} скачиваний
              </span>
            </div>
            <p className="text-base font-bold text-tiktok-gray-900">{data.topInsight}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

