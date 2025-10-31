import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Creator, CreatorCategory, Campaign } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { SearchBar } from '@/components/filters/SearchBar';
import { CreatorTable } from '@/components/creators/CreatorTable';
import { CreatorTile } from '@/components/creators/CreatorTile';
import { InfluencerCampaignCard } from '@/components/campaigns/InfluencerCampaignCard';
import { ConversationalSearchModal } from '@/components/search/ConversationalSearchModal';
import { Users, TrendingUp, ChevronRight, Handshake, Sparkles, FileText } from 'lucide-react';
import { ReportGeneratorModal } from '@/components/reports/ReportGeneratorModal';

export type CreatorSortType = 'rank' | 'subscribers' | 'growth' | 'vr' | 'er';

export function CreatorsPage() {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [creatorOfDay, setCreatorOfDay] = useState<Creator | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CreatorCategory | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<CreatorSortType>('rank');
  const [isAISearchOpen, setIsAISearchOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [creatorsData, campaignsData] = await Promise.all([
          dataClient.getCreators(),
          dataClient.getCampaigns(),
        ]);
        setCreators(creatorsData);
        // Фильтруем только influencer кампании
        setCampaigns(campaignsData.filter(c => c.type === 'influencer'));
        // Set creator of day - top rated creator (rank 1)
        const topCreator = creatorsData.find(c => c.rank === 1) || creatorsData[0];
        if (topCreator) {
          setCreatorOfDay(topCreator);
        }
      } catch (error) {
        console.error('Failed to load creators:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredCreators = useMemo(() => {
    let filtered = [...creators];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (creator) =>
          creator.channelName.toLowerCase().includes(query) ||
          creator.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'ALL') {
      filtered = filtered.filter((creator) => creator.category === selectedCategory);
    }

    return filtered;
  }, [creators, searchQuery, selectedCategory]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-tiktok-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-tiktok-gray-600">Загрузка рейтинга блогеров...</p>
        </div>
      </div>
    );
  }

  const categories: { value: CreatorCategory | 'ALL'; label: string }[] = [
    { value: 'ALL', label: 'Все' },
    { value: 'Fashion', label: 'Fashion' },
    { value: 'Beauty', label: 'Beauty' },
    { value: 'Lifestyle', label: 'Lifestyle' },
  ];

  const sortOptions: { value: CreatorSortType; label: string }[] = [
    { value: 'rank', label: 'По рейтингу' },
    { value: 'subscribers', label: 'По подписчикам' },
    { value: 'growth', label: 'По приросту' },
    { value: 'vr', label: 'По VR' },
    { value: 'er', label: 'По ER' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-3xl font-bold text-tiktok-gray-900">Рейтинг блогеров</h1>
          <p className="text-sm text-tiktok-gray-600 mt-2">
            Актуальный рейтинг микро-блогеров в Telegram для сотрудничества
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-sm text-tiktok-gray-600">
            <Users className="w-5 h-5" />
            <span className="font-medium">{filteredCreators.length} блогеров</span>
          </div>
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            <FileText className="w-4 h-4" />
            Отчет
          </button>
        </div>
      </div>

      {/* Creator of Day Tile */}
      {creatorOfDay && (
        <CreatorTile
          creator={creatorOfDay}
          title="Блогер дня"
          subtitle={`Топовый блогер для сотрудничества: ${creatorOfDay.channelName}`}
          onClick={() => {
            document.getElementById('creators-table')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      )}

      {/* Filters */}
      <div className="card p-8 space-y-5">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 flex-1">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Поиск по названию канала..."
            />
            <button
              onClick={() => setIsAISearchOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-purple-700 border border-purple-200 hover:border-purple-300 transition-all whitespace-nowrap"
              title="AI Поиск"
            >
              <Sparkles className="w-4 h-4" />
              AI
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Категория:</span>
            <div className="flex gap-1">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.value
                      ? 'bg-tiktok-red text-white'
                      : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Сортировка:</span>
            <div className="flex gap-1">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setSortBy(option.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    sortBy === option.value
                      ? 'bg-tiktok-red text-white'
                      : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                  }`}
                >
                  {sortBy === option.value && <TrendingUp className="w-4 h-4" />}
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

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
          categories: selectedCategory !== 'ALL' ? [selectedCategory] : undefined,
        }}
      />

      {/* Quick Navigation */}
      {campaigns.length > 0 && (
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-tiktok-gray-600">Быстрый переход к аналитике:</span>
          <button
            onClick={() => scrollToSection('influencer-campaigns')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-tiktok-gray-900 rounded-lg transition-all duration-200 border border-purple-200 hover:border-purple-300 hover:shadow-md group"
          >
            <Handshake className="w-4 h-4 text-purple-600 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Активные коллаборации</span>
            <span className="text-xs px-2 py-0.5 bg-purple-600 text-white rounded-full">
              {campaigns.length}
            </span>
            <ChevronRight className="w-4 h-4 text-tiktok-gray-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

      {/* Table */}
      <div id="creators-table">
        <CreatorTable creators={filteredCreators} sortBy={sortBy} onSort={setSortBy} />
      </div>

      {/* Influencer Campaigns Section - Аналитика */}
      {campaigns.length > 0 && (
        <div id="influencer-campaigns" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Handshake className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-tiktok-gray-900">Активные коллаборации</h2>
              <p className="text-sm text-tiktok-gray-600">Мониторинг сотрудничества с инфлюенсерами и метрик эффективности</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {campaigns.map((campaign) => (
              <InfluencerCampaignCard 
                key={campaign.id} 
                campaign={campaign}
                onClick={(c) => console.log('Influencer campaign clicked:', c)}
              />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
