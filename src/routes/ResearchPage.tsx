import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, TrendingUp, Sparkles } from 'lucide-react';
import type { Presentation, PresentationCategory } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { PresentationCard } from '@/components/presentations/PresentationCard';
import { PresentationTile } from '@/components/presentations/PresentationTile';
import { ResearchAnalyticsSummary } from '@/components/analytics/ResearchAnalyticsSummary';
import { ConversationalSearchModal } from '@/components/search/ConversationalSearchModal';

export function ResearchPage() {
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<PresentationCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAISearchOpen, setIsAISearchOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await dataClient.getPresentations();
        setPresentations(data);
      } catch (error) {
        console.error('Failed to load presentations:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const categories: Array<PresentationCategory | 'ALL'> = ['ALL', 'Тренды', 'Аналитика', 'Рынок', 'Конкуренты', 'Стратегия'];

  // Filtered presentations
  const filteredPresentations = useMemo(() => {
    let filtered = [...presentations];

    // Category filter
    if (selectedCategory !== 'ALL') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.author.toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [presentations, selectedCategory, searchQuery]);

  // Latest presentation (for the top tile)
  const latestPresentation = presentations.length > 0 ? presentations[0] : null;

  // Other presentations (excluding the latest)
  const otherPresentations = filteredPresentations.slice(1);

  // Statistics
  const stats = useMemo(() => {
    const totalDownloads = presentations.reduce((sum, p) => sum + p.metrics.downloads, 0);
    const totalViews = presentations.reduce((sum, p) => sum + p.metrics.views, 0);
    return {
      total: presentations.length,
      totalDownloads,
      totalViews,
      avgDownloads: presentations.length > 0 ? Math.round(totalDownloads / presentations.length) : 0,
    };
  }, [presentations]);

  // Research analytics mock data
  const researchAnalytics = {
    presentationsCreated: 24,
    presentationsChange: 15.2,
    totalDownloads: stats.totalDownloads,
    downloadsChange: 28.5,
    adoptionRate: 78,
    adoptionChange: 12,
    topInsight: 'Тренды 2026: Микро-инфлюенсеры и аутентичность',
    topInsightDownloads: 342,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-tiktok-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-tiktok-gray-600">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-3xl font-bold text-tiktok-gray-900">📊 Исследования</h1>
          <p className="text-sm text-tiktok-gray-500 mt-2">
            Презентации, аналитика и исследования для команды
          </p>
        </div>
      </div>

      {/* Research Analytics */}
      <ResearchAnalyticsSummary data={researchAnalytics} />

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="text-2xl font-bold text-tiktok-gray-900">{stats.total}</div>
          <div className="text-sm text-tiktok-gray-600">Всего презентаций</div>
        </div>
        <div className="card p-6">
          <div className="text-2xl font-bold text-tiktok-red">{stats.totalDownloads.toLocaleString()}</div>
          <div className="text-sm text-tiktok-gray-600">Скачиваний</div>
        </div>
        <div className="card p-6">
          <div className="text-2xl font-bold text-blue-600">{stats.totalViews.toLocaleString()}</div>
          <div className="text-sm text-tiktok-gray-600">Просмотров</div>
        </div>
        <div className="card p-6">
          <div className="text-2xl font-bold text-green-600">{stats.avgDownloads}</div>
          <div className="text-sm text-tiktok-gray-600">Среднее скачиваний</div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="card p-8 space-y-5">
        {/* Search */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск по названию, автору, тегам..."
            className="flex-1 px-4 py-3 border border-tiktok-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-tiktok-red focus:border-transparent"
          />
          <button
            onClick={() => setIsAISearchOpen(true)}
            className="flex items-center gap-1.5 px-3 py-3 rounded-lg text-sm font-medium bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-purple-700 border border-purple-200 hover:border-purple-300 transition-all whitespace-nowrap"
            title="AI Поиск"
          >
            <Sparkles className="w-4 h-4" />
            AI
          </button>
        </div>

        {/* Category filter */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-5 h-5 text-tiktok-gray-600" />
            <span className="text-sm font-medium text-tiktok-gray-700">Категория:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-tiktok-red text-white'
                    : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                }`}
              >
                {category === 'ALL' ? 'Все' : category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Latest presentation tile */}
      {latestPresentation && (
        <PresentationTile
          presentation={latestPresentation}
          title="Свежая презентация"
          subtitle="Самое актуальное исследование команды"
        />
      )}

      {/* Other presentations */}
      {otherPresentations.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-tiktok-red" />
            <h2 className="text-xl font-bold text-tiktok-gray-900">Все презентации</h2>
            <span className="text-sm text-tiktok-gray-500">({otherPresentations.length})</span>
          </div>
          <div className="space-y-4">
            {otherPresentations.map((presentation) => (
              <PresentationCard key={presentation.id} presentation={presentation} />
            ))}
          </div>
        </div>
      ) : (
        <div className="card p-12 text-center">
          <FileText className="w-16 h-16 text-tiktok-gray-300 mx-auto mb-4" />
          <p className="text-tiktok-gray-500 text-lg">
            {searchQuery || selectedCategory !== 'ALL'
              ? 'Ничего не найдено. Попробуйте изменить фильтры.'
              : 'Презентации отсутствуют'}
          </p>
        </div>
      )}

      {/* AI Search Modal */}
      <ConversationalSearchModal
        isOpen={isAISearchOpen}
        onClose={() => setIsAISearchOpen(false)}
      />
    </motion.div>
  );
}

