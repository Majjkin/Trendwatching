import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Item, TabType, Hashtag } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { useFiltersStore } from '@/store/useFiltersStore';
import { useFilteredItems } from '@/lib/useFilteredItems';
import { SearchBar } from '@/components/filters/SearchBar';
import { CategoryChips } from '@/components/filters/CategoryChips';
import { Sorter } from '@/components/filters/Sorter';
import { Tabs3 } from '@/components/tabs/Tabs3';
import { CardList } from '@/components/cards/CardList';
import { Tile } from '@/components/cards/Tile';
import { HashtagTrendCard } from '@/components/hashtags/HashtagTrendCard';
import { Hash, TrendingUp } from 'lucide-react';

export function SmmPage() {
  const [activeTab, setActiveTab] = useState<TabType>('trend');
  const [items, setItems] = useState<Item[]>([]);
  const [postOfDay, setPostOfDay] = useState<Item | null>(null);
  const [hashtags, setHashtags] = useState<Hashtag[]>([]);
  const [loading, setLoading] = useState(true);

  const { searchQuery, selectedCategories, selectedPeriod, selectedSentiment, sortBy, setSearchQuery, toggleCategory, setSortBy } = useFiltersStore();

  useEffect(() => {
    async function loadData() {
      try {
        const [itemsData, widgetsData, hashtagsData] = await Promise.all([
          dataClient.getItems(),
          dataClient.getWidgets(),
          dataClient.getHashtags(),
        ]);
        // Get viral posts
        const viralIds = [
          ...widgetsData.viralPosts.topByViews,
          ...widgetsData.viralPosts.topByTrend,
          ...widgetsData.viralPosts.topByReactions,
        ];
        const uniqueIds = Array.from(new Set(viralIds));
        const viralItems = itemsData.filter(item => uniqueIds.includes(item.id) || item.type === 'post');
        setItems(viralItems);
        // Set post of day (item with "Пост дня" badge)
        const postDayItem = viralItems.find(item => item.badges?.includes('Пост дня'));
        if (postDayItem) {
          setPostOfDay(postDayItem);
        } else if (viralItems.length > 0) {
          setPostOfDay(viralItems[0]);
        }
        // Get trending hashtags (top 5 with positive growth)
        const trendingHashtags = hashtagsData
          .filter(h => h.metrics.trendDirection === 'up')
          .sort((a, b) => b.metrics.growthRate - a.metrics.growthRate)
          .slice(0, 5);
        setHashtags(trendingHashtags);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredItems = useFilteredItems({
    items,
    searchQuery,
    selectedCategories,
    selectedPeriod,
    selectedSentiment,
    sortBy,
  });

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

  const scrollToList = () => {
    document.getElementById('smm-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <h1 className="text-3xl font-bold text-tiktok-gray-900 mb-2">SMM & Креатив / Вирусные посты</h1>

      {/* Post of Day Tile */}
      {postOfDay && (
        <Tile
          item={postOfDay}
          title="Пост дня"
          subtitle="Самый вирусный пост по версии TrendWatch"
          onClick={scrollToList}
        />
      )}

      {/* Emerging Trends Section */}
      {hashtags.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-tiktok-red to-tiktok-blue rounded-lg flex items-center justify-center">
                <Hash className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-tiktok-gray-900">Зарождающиеся тренды</h2>
                <p className="text-sm text-tiktok-gray-600">
                  Топ-5 хештегов с самым быстрым ростом
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-tiktok-red">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">Актуально сейчас</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {hashtags.map((hashtag) => (
              <HashtagTrendCard key={hashtag.id} hashtag={hashtag} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <div className="card p-6 space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Поиск вирусных постов..."
        />
        <CategoryChips selected={selectedCategories} onToggle={toggleCategory} />
        <Sorter active={sortBy} onChange={setSortBy} />
      </div>

      {/* Tabs */}
      <Tabs3 active={activeTab} onChange={setActiveTab} />

      {/* Content */}
      <div id="smm-list">
        <CardList items={filteredItems} showActions={true} limit={10} showLoadMore={true} />
      </div>
    </motion.div>
  );
}


