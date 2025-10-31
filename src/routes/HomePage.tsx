import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Newspaper, Lightbulb, Sparkles, ShoppingBag, Users } from 'lucide-react';
import { dataClient } from '@/lib/dataClient';
import type { Item, WidgetsConfig } from '@/types';
import { Widget } from '@/components/widgets/Widget';
import { SearchBar } from '@/components/filters/SearchBar';
import { CategoryChips } from '@/components/filters/CategoryChips';
import { useFiltersStore } from '@/store/useFiltersStore';
import { ConversationalSearchModal } from '@/components/search/ConversationalSearchModal';

export function HomePage() {
  const [widgets, setWidgets] = useState<WidgetsConfig | null>(null);
  const [allItems, setAllItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAISearchOpen, setIsAISearchOpen] = useState(false);

  const { searchQuery, selectedCategories, setSearchQuery, toggleCategory } = useFiltersStore();

  useEffect(() => {
    async function loadData() {
      try {
        const [widgetsData, itemsData] = await Promise.all([
          dataClient.getWidgets(),
          dataClient.getItems(),
        ]);
        setWidgets(widgetsData);
        setAllItems(itemsData);
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const getItemsById = (ids: string[]): Item[] => {
    return ids.map(id => allItems.find(item => item.id === id)).filter(Boolean) as Item[];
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

  if (!widgets || allItems.length === 0) {
    return <div className="text-center py-12">Данные не загружены</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Search and Category Filters */}
      <div className="card p-6 space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Поиск по всему контенту..."
        />
        <CategoryChips 
          selected={selectedCategories} 
          onToggle={toggleCategory}
          onAIClick={() => setIsAISearchOpen(true)}
        />
      </div>

      {/* AI Search Modal */}
      <ConversationalSearchModal
        isOpen={isAISearchOpen}
        onClose={() => setIsAISearchOpen(false)}
      />

      {/* Widgets */}
      <div className="space-y-8">
        {/* Новости часа */}
        <Widget
          title="Новости часа"
          icon={<Newspaper className="w-6 h-6" />}
          items={{
            views: getItemsById(widgets.news.topByViews),
            trend: getItemsById(widgets.news.topByTrend),
            reactions: getItemsById(widgets.news.topByReactions),
          }}
          viewAllPath="/news"
          badgeToHighlight="Новость часа"
        />

        {/* Трендовые посты */}
        <Widget
          title="Трендовые посты"
          icon={<Lightbulb className="w-6 h-6" />}
          items={{
            views: getItemsById(widgets.ideaOfWeek.topByViews),
            trend: getItemsById(widgets.ideaOfWeek.topByTrend),
            reactions: getItemsById(widgets.ideaOfWeek.topByReactions),
          }}
          viewAllPath="/perf"
          badgeToHighlight="Идея недели"
        />

        {/* Вирусные посты */}
        <Widget
          title="Вирусные посты"
          icon={<Sparkles className="w-6 h-6" />}
          items={{
            views: getItemsById(widgets.viralPosts.topByViews),
            trend: getItemsById(widgets.viralPosts.topByTrend),
            reactions: getItemsById(widgets.viralPosts.topByReactions),
          }}
          viewAllPath="/smm"
          badgeToHighlight="Пост дня"
        />

        {/* Вирусные товары */}
        <Widget
          title="Вирусные товары"
          icon={<ShoppingBag className="w-6 h-6" />}
          items={{
            views: getItemsById(widgets.products.topByViews),
            trend: getItemsById(widgets.products.topByTrend),
            reactions: getItemsById(widgets.products.topByReactions),
          }}
          viewAllPath="/products"
          badgeToHighlight="Товар недели"
        />

        {/* Топ авторы */}
        <Widget
          title="Топ авторы"
          icon={<Users className="w-6 h-6" />}
          items={{
            views: getItemsById(widgets.creators.topByViews),
            trend: getItemsById(widgets.creators.topByTrend),
            reactions: getItemsById(widgets.creators.topByReactions),
          }}
          viewAllPath="/creators"
          badgeToHighlight="Автор дня"
        />
      </div>
    </motion.div>
  );
}


