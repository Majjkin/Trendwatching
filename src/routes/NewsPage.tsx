import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Item, TabType, TrackedChannel } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { useFiltersStore } from '@/store/useFiltersStore';
import { useFilteredItems } from '@/lib/useFilteredItems';
import { SearchBar } from '@/components/filters/SearchBar';
import { CategoryChips } from '@/components/filters/CategoryChips';
import { Sorter } from '@/components/filters/Sorter';
import { Tabs3 } from '@/components/tabs/Tabs3';
import { CardList } from '@/components/cards/CardList';
import { TrackedChannels } from '@/components/tracked/TrackedChannels';
import { Tile } from '@/components/cards/Tile';

export function NewsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('trend');
  const [items, setItems] = useState<Item[]>([]);
  const [channels, setChannels] = useState<TrackedChannel[]>([]);
  const [newsOfHour, setNewsOfHour] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);

  const { searchQuery, selectedCategories, selectedPeriod, selectedSentiment, sortBy, setSearchQuery, toggleCategory, setSortBy } = useFiltersStore();

  const [widgetsData, setWidgetsData] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [itemsData, channelsData, widgets] = await Promise.all([
          dataClient.getItems(),
          dataClient.getTrackedChannels(),
          dataClient.getWidgets(),
        ]);
        // Filter only news items
        const newsItems = itemsData.filter(item => item.type === 'news');
        setItems(newsItems);
        setChannels(channelsData.news);
        setWidgetsData(widgets);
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

  const tabItems = useMemo(() => {
    if (!widgetsData) return items;
    
    let tabIds: string[] = [];
    switch (activeTab) {
      case 'views':
        tabIds = widgetsData.news.topByViews;
        break;
      case 'trend':
        tabIds = widgetsData.news.topByTrend;
        break;
      case 'reactions':
        tabIds = widgetsData.news.topByReactions;
        break;
    }
    
    return items.filter(item => tabIds.includes(item.id));
  }, [items, activeTab, widgetsData]);

  const filteredItems = useFilteredItems({
    items: tabItems,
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-bold text-tiktok-gray-900">PR / Новости</h1>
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
        />
        <CategoryChips selected={selectedCategories} onToggle={toggleCategory} />
        <Sorter active={sortBy} onChange={setSortBy} />
      </div>

      {/* Tabs */}
      <Tabs3 active={activeTab} onChange={setActiveTab} />

      {/* Content */}
      <div id="news-list">
        <CardList items={filteredItems} showActions={true} limit={10} showLoadMore={true} />
      </div>

      {/* Tracked Channels */}
      <TrackedChannels channels={channels} />
    </motion.div>
  );
}


