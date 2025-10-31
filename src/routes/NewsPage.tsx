import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Item, TrackedChannel, Campaign } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { useFiltersStore } from '@/store/useFiltersStore';
import { useFilteredItems } from '@/lib/useFilteredItems';
import { SearchBar } from '@/components/filters/SearchBar';
import { CategoryChips } from '@/components/filters/CategoryChips';
import { Sorter } from '@/components/filters/Sorter';
import { CardList } from '@/components/cards/CardList';
import { TrackedChannels } from '@/components/tracked/TrackedChannels';
import { Tile } from '@/components/cards/Tile';
import { PRCampaignCard } from '@/components/campaigns/PRCampaignCard';
import { ConversationalSearchModal } from '@/components/search/ConversationalSearchModal';
import { SavedSearchesList } from '@/components/search/SavedSearches';
import { ReportGeneratorModal } from '@/components/reports/ReportGeneratorModal';
import { Newspaper, ChevronRight, FileText } from 'lucide-react';

export function NewsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [channels, setChannels] = useState<TrackedChannel[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [newsOfHour, setNewsOfHour] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAISearchOpen, setIsAISearchOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const { searchQuery, selectedCategories, selectedPeriod, selectedSentiment, selectedPlatform, sortBy, setSearchQuery, toggleCategory, setSortBy } = useFiltersStore();

  useEffect(() => {
    async function loadData() {
      try {
        const [itemsData, channelsData, campaignsData] = await Promise.all([
          dataClient.getItems(),
          dataClient.getTrackedChannels(),
          dataClient.getCampaigns(),
        ]);
        // Filter only news items
        const newsItems = itemsData.filter(item => item.type === 'news');
        setItems(newsItems);
        setChannels(channelsData.news);
        // Фильтруем только PR кампании
        setCampaigns(campaignsData.filter(c => c.type === 'pr'));
        // Set news of hour (item with "Новость часа" badge)
        const newsHourItem = newsItems.find(item => item.badges?.includes('Новость часа'));
        if (newsHourItem) {
          setNewsOfHour(newsHourItem);
        } else if (newsItems.length > 0) {
          setNewsOfHour(newsItems[0]);
        }
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Показываем все items с фильтрацией и сортировкой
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
    document.getElementById('news-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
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
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-bold text-tiktok-gray-900">PR / Новости</h1>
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
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            <FileText className="w-4 h-4" />
            Отчет
          </button>
        </div>
      </div>

      {/* News of Hour Tile */}
      {newsOfHour && (
        <Tile
          item={newsOfHour}
          title="Новость часа"
          subtitle="Самая актуальная новость по версии TrendWatch"
          onClick={scrollToList}
        />
      )}

      {/* Filters */}
      <div className="card p-6 space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Поиск по новостям..."
          showSaveButton={true}
        />
        <CategoryChips 
          selected={selectedCategories} 
          onToggle={toggleCategory}
          onAIClick={() => setIsAISearchOpen(true)}
        />
        <Sorter active={sortBy} onChange={setSortBy} />
      </div>

      {/* Quick Navigation */}
      {campaigns.length > 0 && (
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-tiktok-gray-600">Быстрый переход к аналитике:</span>
          <button
            onClick={() => scrollToSection('pr-campaigns')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 text-tiktok-gray-900 rounded-lg transition-all duration-200 border border-blue-200 hover:border-blue-300 hover:shadow-md group"
          >
            <Newspaper className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Активные PR-кампании</span>
            <span className="text-xs px-2 py-0.5 bg-blue-600 text-white rounded-full">
              {campaigns.length}
            </span>
            <ChevronRight className="w-4 h-4 text-tiktok-gray-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

      {/* Content */}
      <div id="news-list">
        <CardList items={filteredItems} showActions={true} limit={10} showLoadMore={true} />
      </div>

      {/* Tracked Channels */}
      <TrackedChannels channels={channels} />

      {/* PR Campaigns Section - Аналитика */}
      {campaigns.length > 0 && (
        <div id="pr-campaigns" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Newspaper className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-tiktok-gray-900">Активные PR-кампании</h2>
              <p className="text-sm text-tiktok-gray-600">Мониторинг медийного охвата и репутации бренда</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {campaigns.map((campaign) => (
              <PRCampaignCard 
                key={campaign.id} 
                campaign={campaign}
                onClick={(c) => console.log('PR campaign clicked:', c)}
              />
            ))}
          </div>
        </div>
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


