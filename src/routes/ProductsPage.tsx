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

export function ProductsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('trend');
  const [items, setItems] = useState<Item[]>([]);
  const [productOfWeek, setProductOfWeek] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);

  const { searchQuery, selectedCategories, selectedPeriod, sortBy, setSearchQuery, toggleCategory, setSortBy } = useFiltersStore();

  useEffect(() => {
    async function loadData() {
      try {
        const [itemsData, widgetsData] = await Promise.all([
          dataClient.getItems(),
          dataClient.getWidgets(),
        ]);
        // Get product posts
        const productIds = [
          ...widgetsData.products.topByViews,
          ...widgetsData.products.topByTrend,
          ...widgetsData.products.topByReactions,
        ];
        const uniqueIds = Array.from(new Set(productIds));
        const productItems = itemsData.filter(item => uniqueIds.includes(item.id));
        setItems(productItems);
        // Set first item as product of week
        if (productItems.length > 0) {
          setProductOfWeek(productItems[0]);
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
    document.getElementById('products-list')?.scrollIntoView({ behavior: 'smooth' });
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
        <h1 className="text-3xl font-bold text-tiktok-gray-900">Закупки / Вирусные товары</h1>
      </div>

      {/* Product of Week Tile */}
      {productOfWeek && (
        <Tile
          item={productOfWeek}
          title="Товар недели"
          subtitle="Самый популярный товар по версии TrendWatch"
          onClick={scrollToList}
        />
      )}

      {/* Filters */}
      <div className="card p-6 space-y-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Поиск товаров..."
        />
        <CategoryChips selected={selectedCategories} onToggle={toggleCategory} />
        <Sorter active={sortBy} onChange={setSortBy} />
      </div>

      {/* Tabs */}
      <Tabs3 active={activeTab} onChange={setActiveTab} />

      {/* Content */}
      <div id="products-list">
        <CardList items={filteredItems} showActions={true} limit={10} showLoadMore={true} />
      </div>
    </motion.div>
  );
}


