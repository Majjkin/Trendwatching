import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { Item, TabType, TrackedChannel, Campaign } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { useFiltersStore } from '@/store/useFiltersStore';
import { useFilteredItems } from '@/lib/useFilteredItems';
import { SearchBar } from '@/components/filters/SearchBar';
import { CategoryChips } from '@/components/filters/CategoryChips';
import { Sorter } from '@/components/filters/Sorter';
import { Tabs3 } from '@/components/tabs/Tabs3';
import { CardList } from '@/components/cards/CardList';
import { TrackedChannels } from '@/components/tracked/TrackedChannels';
import { CampaignCard } from '@/components/campaigns/CampaignCard';
import { Sparkles, Zap, Radio, ChevronRight } from 'lucide-react';

export function PerfPage() {
  const [activeTab, setActiveTab] = useState<TabType>('trend');
  const [items, setItems] = useState<Item[]>([]);
  const [channels, setChannels] = useState<TrackedChannel[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const { searchQuery, selectedCategories, selectedPeriod, selectedSentiment, sortBy, setSearchQuery, toggleCategory, setSortBy } = useFiltersStore();

  // Скролл к секциям
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    async function loadData() {
      try {
        const [itemsData, channelsData, widgetsData, campaignsData] = await Promise.all([
          dataClient.getItems(),
          dataClient.getTrackedChannels(),
          dataClient.getWidgets(),
          dataClient.getCampaigns(),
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
        // Фильтруем только performance кампании
        setCampaigns(campaignsData.filter(c => c.type === 'performance'));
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
      className="space-y-8"
    >
      <div className="mb-2">
        <h1 className="text-3xl font-bold text-tiktok-gray-900">Performance</h1>
        <p className="text-sm text-tiktok-gray-600 mt-2">Трендовые идеи для performance-кампаний</p>
      </div>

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

      {/* Quick Navigation */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-tiktok-gray-600">Быстрый переход:</span>
        
        {campaigns.length > 0 && (
          <button
            onClick={() => scrollToSection('campaigns')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-tiktok-red/10 to-tiktok-blue/10 hover:from-tiktok-red/20 hover:to-tiktok-blue/20 text-tiktok-gray-900 rounded-lg transition-all duration-200 border border-tiktok-red/20 hover:border-tiktok-red/30 hover:shadow-md group"
          >
            <Zap className="w-4 h-4 text-tiktok-red group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Активные кампании</span>
            <span className="text-xs px-2 py-0.5 bg-tiktok-red text-white rounded-full">
              {campaigns.length}
            </span>
            <ChevronRight className="w-4 h-4 text-tiktok-gray-400 group-hover:translate-x-1 transition-transform" />
          </button>
        )}
        
        {channels.length > 0 && (
          <button
            onClick={() => scrollToSection('tracked-channels')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 text-tiktok-gray-900 rounded-lg transition-all duration-200 border border-blue-200 hover:border-blue-300 hover:shadow-md group"
          >
            <Radio className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Отслеживаемые каналы</span>
            <span className="text-xs px-2 py-0.5 bg-blue-600 text-white rounded-full">
              {channels.length}
            </span>
            <ChevronRight className="w-4 h-4 text-tiktok-gray-400 group-hover:translate-x-1 transition-transform" />
          </button>
        )}
      </div>

      {/* Tabs */}
      <Tabs3 active={activeTab} onChange={setActiveTab} />

      {/* Content */}
      <CardList items={filteredItems} showActions={true} limit={10} showLoadMore={true} />

      {/* Campaigns Section */}
      {campaigns.length > 0 && (
        <div id="campaigns" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-tiktok-red to-tiktok-blue rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-tiktok-gray-900">Активные кампании</h2>
              <p className="text-sm text-tiktok-gray-600">Отслеживайте результаты запущенных кампаний</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {campaigns.map((campaign) => (
              <CampaignCard 
                key={campaign.id} 
                campaign={campaign}
                onClick={(c) => console.log('Campaign clicked:', c)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tracked Channels */}
      <div id="tracked-channels" className="scroll-mt-20">
        <TrackedChannels channels={channels} />
      </div>
    </motion.div>
  );
}


