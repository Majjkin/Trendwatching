import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, TrendingUp, Hash, BarChart2, FileText } from 'lucide-react';
import type { NewsItem, NewsCategory, NewsSentiment, Hashtag } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { NewsCard } from '@/components/news/NewsCard';
import { TrendDetailModal } from '@/components/trends/TrendDetailModal';
import { useFiltersStore } from '@/store/useFiltersStore';
import { CompetitorAnalyticsSummary } from '@/components/analytics/CompetitorAnalyticsSummary';
import { SearchBar } from '@/components/filters/SearchBar';
import { CategoryChips } from '@/components/filters/CategoryChips';
import { Sorter } from '@/components/filters/Sorter';
import { ConversationalSearchModal } from '@/components/search/ConversationalSearchModal';
import { SavedSearchesList } from '@/components/search/SavedSearches';
import { ReportGeneratorModal } from '@/components/reports/ReportGeneratorModal';

type FilterCategory = 'all' | NewsCategory;

export function CompetitorsPage() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [hashtags, setHashtags] = useState<Hashtag[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('all');
  const [isAISearchOpen, setIsAISearchOpen] = useState(false);
  const [selectedTrend, setSelectedTrend] = useState<Hashtag | null>(null);
  const [isTrendModalOpen, setIsTrendModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const { searchQuery, selectedCategories, selectedPeriod, selectedSentiment, selectedPlatform, sortBy, setSearchQuery, toggleCategory, setSortBy } = useFiltersStore();

  useEffect(() => {
    async function loadData() {
      try {
        const [items, hashtagsData] = await Promise.all([
          dataClient.getNewsItems(),
          dataClient.getHashtags(),
        ]);
        setNewsItems(items);
        setHashtags(hashtagsData);
      } catch (error) {
        console.error('Failed to load news:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayItems = newsItems.filter(item => item.detectedAt.startsWith(today));

  // Статистика для мониторинга
  const stats = useMemo(() => {
    const positive = newsItems.filter(item => item.sentiment === 'positive').length;
    const neutral = newsItems.filter(item => item.sentiment === 'neutral').length;
    const negative = newsItems.filter(item => item.sentiment === 'negative').length;
    
    return {
      total: newsItems.length,
      today: todayItems.length,
      relevant: newsItems.filter(item => item.relevanceScore >= 70).length,
      positive,
      neutral,
      negative,
      sources: new Set(newsItems.map(item => item.source)).size,
    };
  }, [newsItems, todayItems]);

  // Фильтрация новостей
  const filteredItems = useMemo(() => {
    let filtered = [...newsItems];

    // Поиск по тексту
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        item =>
          item.autoSummary.toLowerCase().includes(query) ||
          item.originalText.toLowerCase().includes(query) ||
          item.source.toLowerCase().includes(query) ||
          item.keywords.some(k => k.toLowerCase().includes(query))
      );
    }

    // Фильтр по категории
    if (filterCategory !== 'all') {
      filtered = filtered.filter(item => item.category === filterCategory);
    }

    // Фильтр по категориям из глобального store
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(item => {
        // Маппинг категорий новостей к общим категориям
        const categoryMap: Record<NewsCategory, string> = {
          product_announce: 'Fashion',
          promotion: 'Beauty',
          feature: 'Tech',
          partnership: 'Lifestyle',
          other: 'Other',
        };
        return selectedCategories.includes(categoryMap[item.category] || item.category);
      });
    }

    // Фильтр по периоду
    const now = new Date();
    const periodDays: Record<string, number> = {
      '1day': 1,
      '7days': 7,
      '30days': 30,
      '90days': 90,
    };
    const daysAgo = periodDays[selectedPeriod];
    if (daysAgo) {
      const periodStart = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
      filtered = filtered.filter(item => {
        const itemDate = new Date(item.detectedAt);
        return itemDate >= periodStart;
      });
    }

    // Фильтр по тональности
    if (selectedSentiment !== 'ALL') {
      filtered = filtered.filter(item => item.sentiment === selectedSentiment);
    }

    // Сортировка
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'new':
          return new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime();
        case 'trend':
          return b.relevanceScore - a.relevanceScore;
        case 'views':
        case 'reactions':
          // Для новостей используем relevanceScore как аналог просмотров
          return b.relevanceScore - a.relevanceScore;
        default:
          return 0;
      }
    });

    return filtered;
  }, [newsItems, searchQuery, filterCategory, selectedCategories, selectedPeriod, selectedSentiment, sortBy]);

  // Топ источников
  const topSources = useMemo(() => {
    const sourceCounts = newsItems.reduce((acc, item) => {
      acc[item.source] = (acc[item.source] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(sourceCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([source, count]) => ({ source, count }));
  }, [newsItems]);

  // Топ категории
  const topCategories = useMemo(() => {
    const categoryCounts = newsItems.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(categoryCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([category, count]) => ({ category, count }));
  }, [newsItems]);

  const handleTrendClick = (hashtag: Hashtag) => {
    setSelectedTrend(hashtag);
    setIsTrendModalOpen(true);
  };

  const handleCloseTrendModal = () => {
    setIsTrendModalOpen(false);
    setSelectedTrend(null);
  };

  // Mock data for competitor analytics
  const competitorAnalytics = {
    shareOfVoice: 34,
    shareOfVoiceChange: 5.2,
    totalMentions: newsItems.length,
    mentionsChange: 12.4,
    sentimentPositive: stats.positive > 0 ? Math.round((stats.positive / newsItems.length) * 100) : 0,
    sentimentNeutral: stats.neutral > 0 ? Math.round((stats.neutral / newsItems.length) * 100) : 0,
    sentimentNegative: stats.negative > 0 ? Math.round((stats.negative / newsItems.length) * 100) : 0,
    sentimentDelta: stats.positive - stats.negative,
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

  const categoryLabels: Record<string, string> = {
    product_announce: 'Анонсы',
    promotion: 'Акции',
    feature: 'Фичи',
    partnership: 'Партнерства',
    other: 'Другое',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-3xl font-bold text-tiktok-gray-900">📰 Мониторинг конкурентов</h1>
          <p className="text-sm text-tiktok-gray-500 mt-2">Автоматический сбор и анализ новостей конкурентов</p>
        </div>
        <div className="flex items-center gap-2">
          <SavedSearchesList
            onLoadSearch={(search) => {
              setSearchQuery(search.query);
              if (search.filters.categories) {
                search.filters.categories.forEach(cat => {
                  if (!selectedCategories.includes(cat)) {
                    toggleCategory(cat);
                  }
                });
              }
            }}
          />
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            <FileText className="w-4 h-4" />
            Отчет
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw className="w-5 h-5" />
            Обновить
          </button>
        </div>
      </div>

      {/* Competitor Analytics */}
      <CompetitorAnalyticsSummary data={competitorAnalytics} />

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <div className="card p-4">
          <div className="text-2xl font-bold text-tiktok-gray-900">{stats.total}</div>
          <div className="text-sm text-tiktok-gray-600">Всего новостей</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-yellow-600">{stats.today}</div>
          <div className="text-sm text-tiktok-gray-600">Сегодня</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-green-600">{stats.relevant}</div>
          <div className="text-sm text-tiktok-gray-600">Релевантных</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-green-600">{stats.positive}</div>
          <div className="text-sm text-tiktok-gray-600">Позитивных</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-gray-600">{stats.neutral}</div>
          <div className="text-sm text-tiktok-gray-600">Нейтральных</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-red-600">{stats.negative}</div>
          <div className="text-sm text-tiktok-gray-600">Негативных</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-blue-600">{stats.sources}</div>
          <div className="text-sm text-tiktok-gray-600">Источников</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card p-6 space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Поиск по новостям конкурентов..."
          showSaveButton={true}
        />
        <CategoryChips 
          selected={selectedCategories} 
          onToggle={toggleCategory}
          onAIClick={() => setIsAISearchOpen(true)}
        />
        
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-tiktok-gray-600">Категория:</span>
            <div className="flex gap-2">
              {(['all', 'product_announce', 'promotion', 'feature', 'partnership', 'other'] as FilterCategory[]).map((category) => (
                <button
                  key={category}
                  onClick={() => setFilterCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filterCategory === category
                      ? 'bg-tiktok-red text-white'
                      : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                  }`}
                >
                  {category === 'all' ? 'Все' : categoryLabels[category]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Sorter active={sortBy} onChange={setSortBy} />
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Sources */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <BarChart2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-tiktok-gray-900">Топ источников</h3>
              <p className="text-sm text-tiktok-gray-600">Наиболее активные источники новостей</p>
            </div>
          </div>
          <div className="space-y-2">
            {topSources.map((source, index) => (
              <div key={source.source} className="flex items-center justify-between p-2 bg-tiktok-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-tiktok-gray-600 w-6">#{index + 1}</span>
                  <span className="text-sm font-medium text-tiktok-gray-900">{source.source}</span>
                </div>
                <span className="text-sm font-bold text-tiktok-red">{source.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Categories */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Hash className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-tiktok-gray-900">Топ категории</h3>
              <p className="text-sm text-tiktok-gray-600">Самые упоминаемые категории</p>
            </div>
          </div>
          <div className="space-y-2">
            {topCategories.map((category, index) => (
              <div key={category.category} className="flex items-center justify-between p-2 bg-tiktok-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-tiktok-gray-600 w-6">#{index + 1}</span>
                  <span className="text-sm font-medium text-tiktok-gray-900">
                    {categoryLabels[category.category] || category.category}
                  </span>
                </div>
                <span className="text-sm font-bold text-tiktok-red">{category.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* News List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-tiktok-gray-900">
            Новости ({filteredItems.length})
          </h2>
          {filteredItems.length !== newsItems.length && (
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterCategory('all');
              }}
              className="text-sm text-tiktok-red hover:underline"
            >
              Сбросить фильтры
            </button>
          )}
        </div>
        
        {filteredItems.length > 0 ? (
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                allHashtags={hashtags}
                onTrendClick={handleTrendClick}
              />
            ))}
          </div>
        ) : (
          <div className="card p-12 text-center">
            <p className="text-tiktok-gray-500 text-lg">
              {searchQuery || filterCategory !== 'all' || selectedCategories.length > 0
                ? 'Ничего не найдено. Попробуйте изменить фильтры.'
                : 'Новости отсутствуют'}
            </p>
          </div>
        )}
      </div>

      {/* Trend Detail Modal */}
      {selectedTrend && (
        <TrendDetailModal
          hashtag={selectedTrend}
          isOpen={isTrendModalOpen}
          onClose={handleCloseTrendModal}
        />
      )}

      {/* AI Search Modal */}
      <ConversationalSearchModal
        isOpen={isAISearchOpen}
        onClose={() => setIsAISearchOpen(false)}
      />

      {/* Report Generator Modal */}
      <ReportGeneratorModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        currentFilters={{
          categories: selectedCategories.length > 0 ? selectedCategories : undefined,
          platforms: selectedPlatform !== 'ALL' ? [selectedPlatform] : undefined,
          sentiment: selectedSentiment !== 'ALL' ? selectedSentiment : undefined,
        }}
      />
    </motion.div>
  );
}