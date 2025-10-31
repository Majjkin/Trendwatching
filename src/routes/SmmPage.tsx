import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Item, Hashtag, Campaign } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { useFiltersStore } from '@/store/useFiltersStore';
import { useFilteredItems } from '@/lib/useFilteredItems';
import { SearchBar } from '@/components/filters/SearchBar';
import { CategoryChips } from '@/components/filters/CategoryChips';
import { Sorter } from '@/components/filters/Sorter';
import { CardList } from '@/components/cards/CardList';
import { Tile } from '@/components/cards/Tile';
import { HashtagTrendCard } from '@/components/hashtags/HashtagTrendCard';
import { SmmCampaignCard } from '@/components/campaigns/SmmCampaignCard';
import { Hash, TrendingUp, Sparkles, ChevronRight } from 'lucide-react';

export function SmmPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [postOfDay, setPostOfDay] = useState<Item | null>(null);
  const [hashtags, setHashtags] = useState<Hashtag[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  const { searchQuery, selectedCategories, selectedPeriod, selectedSentiment, sortBy, setSearchQuery, toggleCategory, setSortBy } = useFiltersStore();

  useEffect(() => {
    async function loadData() {
      try {
        const [itemsData, hashtagsData, campaignsData] = await Promise.all([
          dataClient.getItems(),
          dataClient.getHashtags(),
          dataClient.getCampaigns(),
        ]);
        // Get all posts
        const viralItems = itemsData.filter(item => item.type === 'post');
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
        // Фильтруем только SMM кампании
        setCampaigns(campaignsData.filter(c => c.type === 'smm'));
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

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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

      {/* Quick Navigation */}
      {(campaigns.length > 0 || hashtags.length > 0) && (
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-tiktok-gray-600">Быстрый переход:</span>
          
          {hashtags.length > 0 && (
            <button
              onClick={() => scrollToSection('emerging-trends')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-tiktok-red/10 to-tiktok-blue/10 hover:from-tiktok-red/20 hover:to-tiktok-blue/20 text-tiktok-gray-900 rounded-lg transition-all duration-200 border border-tiktok-red/20 hover:border-tiktok-red/30 hover:shadow-md group"
            >
              <Hash className="w-4 h-4 text-tiktok-red group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">Зарождающиеся тренды</span>
              <span className="text-xs px-2 py-0.5 bg-tiktok-red text-white rounded-full">
                {hashtags.length}
              </span>
              <ChevronRight className="w-4 h-4 text-tiktok-gray-400 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
          
          {campaigns.length > 0 && (
            <button
              onClick={() => scrollToSection('smm-campaigns')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-tiktok-gray-900 rounded-lg transition-all duration-200 border border-purple-200 hover:border-purple-300 hover:shadow-md group"
            >
              <Sparkles className="w-4 h-4 text-purple-600 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">Производительность контента</span>
              <span className="text-xs px-2 py-0.5 bg-purple-600 text-white rounded-full">
                {campaigns.length}
              </span>
              <ChevronRight className="w-4 h-4 text-tiktok-gray-400 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      )}

      {/* Emerging Trends Section */}
      {hashtags.length > 0 && (
        <motion.div
          id="emerging-trends"
          className="scroll-mt-20"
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

      {/* SMM Campaigns Section */}
      {campaigns.length > 0 && (
        <div id="smm-campaigns" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-tiktok-gray-900">Производительность контента</h2>
              <p className="text-sm text-tiktok-gray-600">Отслеживайте метрики активных SMM-кампаний</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {campaigns.map((campaign) => (
              <SmmCampaignCard 
                key={campaign.id} 
                campaign={campaign}
                onClick={(c) => console.log('SMM Campaign clicked:', c)}
              />
            ))}
          </div>
        </div>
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

      {/* Content */}
      <div id="smm-list">
        <CardList items={filteredItems} showActions={true} limit={10} showLoadMore={true} />
      </div>
    </motion.div>
  );
}


