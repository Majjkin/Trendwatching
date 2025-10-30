import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Creator, CreatorCategory } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { SearchBar } from '@/components/filters/SearchBar';
import { CreatorTable } from '@/components/creators/CreatorTable';
import { CreatorTile } from '@/components/creators/CreatorTile';
import { Users, TrendingUp } from 'lucide-react';

export type CreatorSortType = 'rank' | 'subscribers' | 'growth' | 'vr' | 'er';

export function CreatorsPage() {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [creatorOfDay, setCreatorOfDay] = useState<Creator | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CreatorCategory | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<CreatorSortType>('rank');

  useEffect(() => {
    async function loadData() {
      try {
        const creatorsData = await dataClient.getCreators();
        setCreators(creatorsData);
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
        <div className="flex items-center gap-2 text-sm text-tiktok-gray-600">
          <Users className="w-5 h-5" />
          <span className="font-medium">{filteredCreators.length} блогеров</span>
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
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Поиск по названию канала..."
          />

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

      {/* Table */}
      <div id="creators-table">
        <CreatorTable creators={filteredCreators} sortBy={sortBy} onSort={setSortBy} />
      </div>
    </motion.div>
  );
}
