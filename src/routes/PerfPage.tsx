import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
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
import { Sparkles } from 'lucide-react';

export function PerfPage() {
  const [activeTab, setActiveTab] = useState<TabType>('trend');
  const [items, setItems] = useState<Item[]>([]);
  const [channels, setChannels] = useState<TrackedChannel[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const { searchQuery, selectedCategories, selectedPeriod, selectedSentiment, sortBy, setSearchQuery, toggleCategory, setSortBy } = useFiltersStore();

  useEffect(() => {
    async function loadData() {
      try {
        const [itemsData, channelsData, widgetsData] = await Promise.all([
          dataClient.getItems(),
          dataClient.getTrackedChannels(),
          dataClient.getWidgets(),
        ]);
        // Get idea of week items
        const ideaIds = [
          ...widgetsData.ideaOfWeek.topByViews,
          ...widgetsData.ideaOfWeek.topByTrend,
          ...widgetsData.ideaOfWeek.topByReactions,
        ];
        const uniqueIds = Array.from(new Set(ideaIds));
        setItems(itemsData.filter(item => uniqueIds.includes(item.id) || item.type === 'post'));
        setChannels(channelsData.perf);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Get items based on active tab
  const [widgetsData, setWidgetsData] = useState<any>(null);
  
  useEffect(() => {
    async function loadWidgets() {
      const data = await dataClient.getWidgets();
      setWidgetsData(data);
    }
    loadWidgets();
  }, []);

  const tabItems = useMemo(() => {
    if (!widgetsData) return items;
    
    let tabIds: string[] = [];
    switch (activeTab) {
      case 'views':
        tabIds = widgetsData.ideaOfWeek.topByViews;
        break;
      case 'trend':
        tabIds = widgetsData.ideaOfWeek.topByTrend;
        break;
      case 'reactions':
        tabIds = widgetsData.ideaOfWeek.topByReactions;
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

  const handleMakeSimilar = () => {
    navigate('/generator?idea=Укороченные носки и кружева');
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
      <h1 className="text-3xl font-bold text-tiktok-gray-900">Перф / Идея недели</h1>

      {/* Hero Block - Idea of Week */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-8 bg-gradient-to-br from-tiktok-red/10 to-tiktok-blue/10"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-tiktok-gray-900 mb-2">
              Идея недели
            </h2>
            <p className="text-xl text-tiktok-gray-700 font-semibold">
              Укороченные носки и кружева
            </p>
          </div>
          <button
            onClick={handleMakeSimilar}
            className="btn-primary flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Сделать похожий
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {['мягкий свет', 'макро кружева', 'лёгкая зернистость'].map((visual) => (
            <span
              key={visual}
              className="px-3 py-1.5 bg-white rounded-full text-sm font-medium text-tiktok-gray-700 border border-tiktok-gray-200"
            >
              ✨ {visual}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Filters */}
      <div className="card p-6 space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Поиск идей..."
        />
        <CategoryChips selected={selectedCategories} onToggle={toggleCategory} />
        <Sorter active={sortBy} onChange={setSortBy} />
      </div>

      {/* Tabs */}
      <Tabs3 active={activeTab} onChange={setActiveTab} />

      {/* Content */}
      <CardList items={filteredItems} showActions={true} limit={10} showLoadMore={true} />

      {/* Tracked Channels */}
      <TrackedChannels channels={channels} />
    </motion.div>
  );
}


