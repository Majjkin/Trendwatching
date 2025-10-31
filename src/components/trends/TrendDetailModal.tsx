import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Hash, Eye, Heart, Share2, Lightbulb, Target, Zap, Clock, ChevronRight } from 'lucide-react';
import type { Hashtag } from '@/types';

interface TrendDetailModalProps {
  hashtag: Hashtag;
  isOpen: boolean;
  onClose: () => void;
}

export function TrendDetailModal({ hashtag, isOpen, onClose }: TrendDetailModalProps) {
  if (!isOpen) return null;

  // Вычисляем trendScore на основе метрик
  const trendScore = Math.min(100, Math.round(
    (hashtag.metrics.growthRate / 10) + 
    (hashtag.metrics.engagement * 5) + 
    (hashtag.metrics.rankChange > 0 ? 20 : 0)
  ));

  // Генерируем описание на основе категории и метрик
  const description = hashtag.category 
    ? `Тренд в категории ${hashtag.category}. Рост ${hashtag.metrics.growthRate}% за период.`
    : `Активный тренд с ростом ${hashtag.metrics.growthRate}% и вовлеченностью ${hashtag.metrics.engagement}%.`;

  // Определяем стадию lifecycle на основе роста
  const lifecycleStage = {
    current: hashtag.metrics.growthRate > 200 ? 'Growth' : hashtag.metrics.growthRate > 100 ? 'Rising' : 'Maturity',
    progress: Math.min(100, Math.round((hashtag.metrics.growthRate / 300) * 100)), // % до пика
    daysToOpportunity: hashtag.metrics.growthRate > 200 ? '5-7 дней' : hashtag.metrics.growthRate > 100 ? '10-14 дней' : '15-20 дней',
    confidence: Math.min(100, Math.round(trendScore * 0.85))
  };

  const detailedMetrics = {
    totalPosts: hashtag.metrics.postsCount,
    growth7d: hashtag.metrics.growthRate,
    avgEngagement: hashtag.metrics.engagement,
    platforms: [
      { name: 'TikTok', percentage: 60, color: 'from-black to-cyan-400' },
      { name: 'VK', percentage: 30, color: 'from-blue-600 to-blue-400' },
      { name: 'Instagram', percentage: 10, color: 'from-pink-600 to-orange-400' }
    ]
  };

  const aiInsights = {
    whyWorks: [
      'Сезонность + эстетика создают эмоциональный отклик',
      'Transformation контент вызывает engagement',
      'Warm color palette резонирует с осенним настроением'
    ],
    visualTechniques: [
      'Мягкий естественный свет',
      'Натуральные текстуры (шерсть, вязаный трикотаж)',
      'Before/after transitions',
      'Теплая цветокоррекция'
    ],
    keyMessages: [
      'Смена гардероба как обновление себя',
      'Уют и комфорт',
      'Индивидуальность через стиль'
    ],
    targetAudience: 'Женщины 18-35, Urban, Fashion-interested, активные пользователи соцсетей',
    applicability: 'ВЫСОКАЯ - подходит для fashion, beauty, lifestyle категорий',
    roi: '+150-200% ER по сравнению со стандартным контентом'
  };

  const topExamples = [
    { id: 1, views: '1.2M', thumbnail: '🎥', author: '@fashion_vibe' },
    { id: 2, views: '980K', thumbnail: '🎥', author: '@style_daily' },
    { id: 3, views: '850K', thumbnail: '🎥', author: '@autumn_mood' },
    { id: 4, views: '720K', thumbnail: '🎥', author: '@casual_look' }
  ];

  const similarHashtags = [
    { name: '#осеннийстиль', similarity: 89, score: 82 },
    { name: '#уютнаяосень', similarity: 82, score: 78 },
    { name: '#осеннийгардероб', similarity: 78, score: 75 }
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-6xl max-h-[90vh] overflow-hidden bg-white rounded-2xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-gradient-to-r from-tiktok-red/5 to-tiktok-blue/5 backdrop-blur-md border-b border-tiktok-gray-200">
            <div className="flex items-start justify-between p-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Hash className="w-8 h-8 text-tiktok-red" />
                  <h2 className="text-3xl font-bold text-tiktok-gray-900">{hashtag.hashtag}</h2>
                  <span className={`px-4 py-1.5 rounded-full text-sm font-semibold ${
                    trendScore >= 80 
                      ? 'bg-red-100 text-red-700 border border-red-300' 
                      : 'bg-orange-100 text-orange-700 border border-orange-300'
                  }`}>
                    {trendScore >= 80 ? '🔥 Viral' : '⚡ Rising'} • Score: {trendScore}
                  </span>
                </div>
                <p className="text-sm text-tiktok-gray-600">{description}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-tiktok-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-tiktok-gray-600" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-120px)]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
              {/* Main Content - 2 columns */}
              <div className="lg:col-span-2 space-y-6">
                {/* Lifecycle & Opportunity */}
                <div className="card p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-orange-200">
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="w-6 h-6 text-orange-600" />
                    <div>
                      <h3 className="text-xl font-bold text-tiktok-gray-900">Lifecycle & Opportunity Window</h3>
                      <p className="text-sm text-tiktok-gray-600">
                        {lifecycleStage.current} стадия • {lifecycleStage.progress}% до пика
                      </p>
                    </div>
                  </div>

                  {/* Lifecycle Graph */}
                  <div className="bg-white rounded-lg p-6 mb-4">
                    <div className="relative h-32 flex items-end justify-center">
                      <svg viewBox="0 0 300 100" className="w-full h-full">
                        {/* Grid lines */}
                        <line x1="0" y1="80" x2="300" y2="80" stroke="#E5E7EB" strokeWidth="1" />
                        
                        {/* Lifecycle curve */}
                        <path
                          d="M 20,80 Q 60,60 80,40 T 120,30 Q 160,28 180,30 Q 200,35 220,50 Q 240,70 280,85"
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        
                        {/* Current position marker */}
                        <circle cx="120" cy="30" r="6" fill="#EF4444" />
                        <text x="120" y="20" textAnchor="middle" className="text-xs fill-red-600 font-semibold">
                          Вы здесь
                        </text>
                        
                        {/* Peak marker */}
                        <circle cx="180" cy="30" r="4" fill="#F59E0B" opacity="0.6" />
                        <text x="180" y="20" textAnchor="middle" className="text-xs fill-orange-600">
                          Пик
                        </text>
                        
                        {/* Stage labels */}
                        <text x="50" y="95" textAnchor="middle" className="text-xs fill-gray-500">Intro</text>
                        <text x="120" y="95" textAnchor="middle" className="text-xs fill-gray-700 font-semibold">Growth</text>
                        <text x="180" y="95" textAnchor="middle" className="text-xs fill-gray-500">Maturity</text>
                        <text x="250" y="95" textAnchor="middle" className="text-xs fill-gray-500">Decline</text>
                        
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#EF4444" />
                            <stop offset="50%" stopColor="#F59E0B" />
                            <stop offset="100%" stopColor="#10B981" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>

                  {/* Opportunity Alert */}
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg p-4 flex items-center gap-3">
                    <Zap className="w-6 h-6 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-lg">⚡ ОКНО ВОЗМОЖНОСТЕЙ: {lifecycleStage.daysToOpportunity}</p>
                      <p className="text-sm opacity-90">
                        Оптимальное время для запуска контента. Confidence: {lifecycleStage.confidence}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Detailed Metrics */}
                <div className="card p-6">
                  <h3 className="text-xl font-bold text-tiktok-gray-900 mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-tiktok-red" />
                    Детальные метрики
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
                      <p className="text-sm text-tiktok-gray-600 mb-1">Всего постов</p>
                      <p className="text-3xl font-bold text-tiktok-gray-900">
                        {(detailedMetrics.totalPosts / 1000000).toFixed(1)}M
                      </p>
                    </div>
                    
                    <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg">
                      <p className="text-sm text-tiktok-gray-600 mb-1">Рост (7 дней)</p>
                      <p className="text-3xl font-bold text-green-600">
                        +{detailedMetrics.growth7d}%
                      </p>
                    </div>
                    
                    <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg">
                      <p className="text-sm text-tiktok-gray-600 mb-1">Avg Engagement</p>
                      <p className="text-3xl font-bold text-blue-600">
                        {detailedMetrics.avgEngagement}%
                      </p>
                    </div>
                    
                    <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg">
                      <p className="text-sm text-tiktok-gray-600 mb-1">Платформы</p>
                      <p className="text-sm font-semibold text-tiktok-gray-900">
                        TikTok • VK • Instagram
                      </p>
                    </div>
                  </div>

                  {/* Platform Breakdown */}
                  <div>
                    <p className="text-sm font-medium text-tiktok-gray-700 mb-3">Распределение по платформам:</p>
                    {detailedMetrics.platforms.map((platform) => (
                      <div key={platform.name} className="mb-3 last:mb-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-tiktok-gray-700">{platform.name}</span>
                          <span className="text-sm font-bold text-tiktok-gray-900">{platform.percentage}%</span>
                        </div>
                        <div className="relative w-full h-2 bg-tiktok-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`absolute h-full bg-gradient-to-r ${platform.color} rounded-full transition-all duration-500`}
                            style={{ width: `${platform.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Examples */}
                <div className="card p-6">
                  <h3 className="text-xl font-bold text-tiktok-gray-900 mb-4 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-tiktok-blue" />
                    Топ примеры ({detailedMetrics.totalPosts.toLocaleString()} постов)
                  </h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {topExamples.map((example) => (
                      <div
                        key={example.id}
                        className="group relative aspect-square bg-gradient-to-br from-tiktok-red/10 to-tiktok-blue/10 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
                      >
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-6xl">{example.thumbnail}</div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                          <p className="text-white text-xs font-medium mb-1">{example.author}</p>
                          <div className="flex items-center gap-1 text-white">
                            <Eye className="w-3 h-3" />
                            <span className="text-xs font-semibold">{example.views}</span>
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <ChevronRight className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <button className="mt-4 w-full py-3 bg-tiktok-gray-100 hover:bg-tiktok-gray-200 text-tiktok-gray-700 font-medium rounded-lg transition-colors">
                    Показать еще ({(detailedMetrics.totalPosts - 4).toLocaleString()})
                  </button>
                </div>

                {/* Similar Hashtags */}
                <div className="card p-6">
                  <h3 className="text-xl font-bold text-tiktok-gray-900 mb-4 flex items-center gap-2">
                    <Hash className="w-5 h-5 text-tiktok-red" />
                    Похожие хештеги
                  </h3>
                  
                  <div className="space-y-3">
                    {similarHashtags.map((tag) => (
                      <div
                        key={tag.name}
                        className="flex items-center justify-between p-4 bg-tiktok-gray-50 hover:bg-tiktok-gray-100 rounded-lg cursor-pointer transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <Hash className="w-5 h-5 text-tiktok-gray-400 group-hover:text-tiktok-red transition-colors" />
                          <div>
                            <p className="font-semibold text-tiktok-gray-900">{tag.name}</p>
                            <p className="text-sm text-tiktok-gray-600">{tag.similarity}% схожесть</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 bg-orange-100 text-orange-700 text-sm font-semibold rounded-full">
                            {tag.score}
                          </span>
                          <ChevronRight className="w-5 h-5 text-tiktok-gray-400 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* AI Insights Sidebar - 1 column */}
              <div className="space-y-6">
                <div className="card p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 sticky top-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Lightbulb className="w-6 h-6 text-purple-600" />
                    <h3 className="text-xl font-bold text-tiktok-gray-900">🤖 AI Insights</h3>
                  </div>

                  {/* Why Works */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-purple-700 mb-3 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      Почему работает:
                    </h4>
                    <ul className="space-y-2">
                      {aiInsights.whyWorks.map((point, idx) => (
                        <li key={idx} className="text-sm text-tiktok-gray-700 flex gap-2">
                          <span className="text-purple-600">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual Techniques */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-purple-700 mb-3 flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Визуальные приемы:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {aiInsights.visualTechniques.map((technique, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-white text-tiktok-gray-700 text-xs font-medium rounded-full border border-purple-200"
                        >
                          {technique}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Messages */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-purple-700 mb-3 flex items-center gap-2">
                      <Hash className="w-4 h-4" />
                      Ключевые месседжи:
                    </h4>
                    <ul className="space-y-2">
                      {aiInsights.keyMessages.map((message, idx) => (
                        <li key={idx} className="text-sm text-tiktok-gray-700 flex gap-2">
                          <span className="text-purple-600">•</span>
                          <span>{message}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Target Audience */}
                  <div className="mb-6 p-4 bg-white rounded-lg border border-purple-200">
                    <h4 className="text-sm font-bold text-purple-700 mb-2 flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Целевая аудитория:
                    </h4>
                    <p className="text-sm text-tiktok-gray-700">{aiInsights.targetAudience}</p>
                  </div>

                  {/* Applicability */}
                  <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <h4 className="text-sm font-bold text-green-700 mb-2">Применимость:</h4>
                    <p className="text-sm text-tiktok-gray-700">{aiInsights.applicability}</p>
                  </div>

                  {/* ROI */}
                  <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-orange-200">
                    <h4 className="text-sm font-bold text-orange-700 mb-2">Прогноз ROI:</h4>
                    <p className="text-sm text-tiktok-gray-700">{aiInsights.roi}</p>
                  </div>

                  {/* CTAs */}
                  <div className="mt-6 space-y-3">
                    <button className="w-full py-3 bg-gradient-to-r from-tiktok-red to-tiktok-blue text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
                      <Zap className="w-5 h-5" />
                      Сгенерировать контент
                    </button>
                    <button className="w-full py-3 bg-white text-tiktok-gray-700 font-medium rounded-lg border-2 border-tiktok-gray-300 hover:border-tiktok-red hover:text-tiktok-red transition-colors flex items-center justify-center gap-2">
                      <Heart className="w-5 h-5" />
                      Сохранить в избранное
                    </button>
                    <button className="w-full py-3 bg-white text-tiktok-gray-700 font-medium rounded-lg border-2 border-tiktok-gray-300 hover:border-tiktok-blue hover:text-tiktok-blue transition-colors flex items-center justify-center gap-2">
                      <Share2 className="w-5 h-5" />
                      Поделиться
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}




