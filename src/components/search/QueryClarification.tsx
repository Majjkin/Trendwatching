import { useState } from 'react';
import { Calendar, Target, Radio as RadioIcon, Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ParsedQuery } from '@/lib/searchParser';

interface QueryClarificationProps {
  parsedQuery: ParsedQuery;
  onClarify: (clarified: ParsedQuery) => void;
  onSkip: () => void;
}

export function QueryClarification({ parsedQuery, onClarify, onSkip }: QueryClarificationProps) {
  const [selectedPlatform, setSelectedPlatform] = useState<string[]>(parsedQuery.platform || []);
  const [selectedPeriod, setSelectedPeriod] = useState<string>(parsedQuery.period || '7days');
  const [selectedMetric, setSelectedMetric] = useState<string>(parsedQuery.metric || 'trend');

  const needsPlatform = !parsedQuery.platform || parsedQuery.platform.length === 0;
  const needsPeriod = !parsedQuery.period;
  const needsMetric = !parsedQuery.metric && (
    parsedQuery.query.toLowerCase().includes('работают') ||
    parsedQuery.query.toLowerCase().includes('лучший') ||
    parsedQuery.query.toLowerCase().includes('какие')
  );

  const platforms = [
    { value: 'ALL', label: 'Все платформы', codes: [] },
    { value: 'TT', label: 'TikTok', codes: ['TT'] },
    { value: 'VK', label: 'VK', codes: ['VK'] },
    { value: 'IG', label: 'Instagram', codes: ['IG'] },
    { value: 'TG', label: 'Telegram', codes: ['TG'] },
    { value: 'YT', label: 'YouTube', codes: ['YT'] },
  ];

  const periods = [
    { value: '1day', label: '24 часа' },
    { value: '7days', label: '7 дней' },
    { value: '30days', label: '30 дней' },
    { value: '90days', label: '3 месяца' },
  ];

  const metrics = [
    { value: 'engagement', label: 'Engagement rate' },
    { value: 'views', label: 'Views' },
    { value: 'shares', label: 'Shares' },
    { value: 'trend', label: 'Trend Score' },
  ];

  const handlePlatformChange = (codes: string[]) => {
    setSelectedPlatform(codes);
  };

  const handleSearch = () => {
    const clarified: ParsedQuery = {
      ...parsedQuery,
      platform: selectedPlatform.length > 0 ? selectedPlatform : undefined,
      period: selectedPeriod,
      metric: selectedMetric as any,
    };
    onClarify(clarified);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-tiktok-gray-700">
          <span className="font-medium">Ваш запрос:</span> "{parsedQuery.query}"
        </p>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-tiktok-gray-900">Помогите уточнить:</h3>
      </div>

      {needsPlatform && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <RadioIcon className="w-5 h-5 text-indigo-600" />
            <label className="text-sm font-medium text-tiktok-gray-700">Для какой платформы?</label>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {platforms.map((platform) => {
              const isSelected = platform.value === 'ALL' 
                ? selectedPlatform.length === 0 
                : selectedPlatform.some(p => platform.codes.includes(p));
              
              return (
                <button
                  key={platform.value}
                  onClick={() => handlePlatformChange(platform.value === 'ALL' ? [] : platform.codes)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all border-2 ${
                    isSelected
                      ? 'bg-tiktok-red text-white border-tiktok-red'
                      : 'bg-white text-tiktok-gray-700 border-tiktok-gray-200 hover:border-tiktok-red/50'
                  }`}
                >
                  {platform.label}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}

      {needsPeriod && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-600" />
            <label className="text-sm font-medium text-tiktok-gray-700">Какой период?</label>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {periods.map((period) => (
              <button
                key={period.value}
                onClick={() => setSelectedPeriod(period.value)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all border-2 ${
                  selectedPeriod === period.value
                    ? 'bg-tiktok-red text-white border-tiktok-red'
                    : 'bg-white text-tiktok-gray-700 border-tiktok-gray-200 hover:border-tiktok-red/50'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {needsMetric && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-600" />
            <label className="text-sm font-medium text-tiktok-gray-700">Какая метрика успеха?</label>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {metrics.map((metric) => (
              <button
                key={metric.value}
                onClick={() => setSelectedMetric(metric.value)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all border-2 ${
                  selectedMetric === metric.value
                    ? 'bg-tiktok-red text-white border-tiktok-red'
                    : 'bg-white text-tiktok-gray-700 border-tiktok-gray-200 hover:border-tiktok-red/50'
                }`}
              >
                {metric.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-tiktok-gray-200">
        <button
          onClick={onSkip}
          className="px-6 py-2.5 text-sm font-medium text-tiktok-gray-600 hover:text-tiktok-gray-900 transition-colors"
        >
          Пропустить
        </button>
        <button
          onClick={handleSearch}
          className="px-6 py-2.5 bg-tiktok-red text-white rounded-lg text-sm font-medium hover:bg-tiktok-red/90 transition-colors flex items-center gap-2"
        >
          Найти
          <Search className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

