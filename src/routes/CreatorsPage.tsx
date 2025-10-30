import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Item, TabType } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { useFiltersStore } from '@/store/useFiltersStore';
import { useFilteredItems } from '@/lib/useFilteredItems';
import { SearchBar } from '@/components/filters/SearchBar';
import { CategoryChips } from '@/components/filters/CategoryChips';
import { Sorter } from '@/components/filters/Sorter';
import { Tabs3 } from '@/components/tabs/Tabs3';
import { CardList } from '@/components/cards/CardList';
import { Tile } from '@/components/cards/Tile';

export function CreatorsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('trend');
  const [items, setItems] = useState<Item[]>([]);
  const [authorOfDay, setAuthorOfDay] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);

  const { searchQuery, selectedCategories, selectedPeriod, sortBy, setSearchQuery, toggleCategory, setSortBy } = useFiltersStore();

  useEffect(() => {
    async function loadData() {
      try {
        const [itemsData, widgetsData] = await Promise.all([
          dataClient.getItems(),
          dataClient.getWidgets(),
        ]);
        // Get creator posts
        const creatorIds = [
          ...widgetsData.creators.topByViews,
          ...widgetsData.creators.topByTrend,
          ...widgetsData.creators.topByReactions,
        ];
        const uniqueIds = Array.from(new Set(creatorIds));
        const creatorItems = itemsData.filter(item => uniqueIds.includes(item.id));
        setItems(creatorItems);
        // Set item with "Автор дня" badge as author of day
        const authorDayItem = creatorItems.find(item => item.badges?.includes('Автор дня'));
        if (authorDayItem) {
          setAuthorOfDay(authorDayItem);
        } else if (creatorItems.length > 0) {
          setAuthorOfDay(creatorItems[0]);
        }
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
    sortBy,
  });

  const scrollToList = () => {
    document.getElementById('creators-list')?.scrollIntoView({ behavior: 'smooth' });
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
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-tiktok-gray-900">Блогеры / Горячие авторы</h1>
      </div>

      {/* Author of Day Tile */}
      {authorOfDay && (
        <Tile
          item={authorOfDay}
          title="Автор дня"
          subtitle={`Горячий автор: ${authorOfDay.author}`}
          onClick={scrollToList}
        />
      )}

      {/* Filters */}
      <div className="card p-6 space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Поиск авторов..."
        />
        <CategoryChips selected={selectedCategories} onToggle={toggleCategory} />
        <Sorter active={sortBy} onChange={setSortBy} />
      </div>

      {/* Tabs */}
      <Tabs3 active={activeTab} onChange={setActiveTab} />

      {/* Content */}
      <div id="creators-list">
        <CardList items={filteredItems} showActions={true} limit={10} showLoadMore={true} />
      </div>
    </motion.div>
  );
}


