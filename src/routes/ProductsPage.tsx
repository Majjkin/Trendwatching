import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Product, ProductCategory, Campaign } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { SearchBar } from '@/components/filters/SearchBar';
import { ProductCard } from '@/components/products/ProductCard';
import { CommerceCampaignCard } from '@/components/campaigns/CommerceCampaignCard';
import { ConversationalSearchModal } from '@/components/search/ConversationalSearchModal';
import { ShoppingBag, TrendingUp, Star, DollarSign, ChevronRight, Sparkles, FileText } from 'lucide-react';
import { ReportGeneratorModal } from '@/components/reports/ReportGeneratorModal';

export type ProductSortType = 'trend' | 'rating' | 'price' | 'margin' | 'reviews' | 'new';

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<ProductSortType>('trend');
  const [isAISearchOpen, setIsAISearchOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [productsData, campaignsData] = await Promise.all([
          dataClient.getProducts(),
          dataClient.getCampaigns(),
        ]);
        setProducts(productsData);
        // Фильтруем только commerce кампании
        setCampaigns(campaignsData.filter(c => c.type === 'commerce'));
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Вычисляем тренды по категориям товаров
  const productTrends = useMemo(() => {
    const categoryStats = new Map<string, { count: number; totalTrendScore: number; category: ProductCategory }>();
    
    products.forEach(product => {
      const stats = categoryStats.get(product.category) || { count: 0, totalTrendScore: 0, category: product.category };
      stats.count++;
      stats.totalTrendScore += product.metrics.trendScore;
      categoryStats.set(product.category, stats);
    });

    return Array.from(categoryStats.values())
      .map(stats => ({
        category: stats.category,
        avgTrendScore: Math.round(stats.totalTrendScore / stats.count),
        productsCount: stats.count,
        growthRate: Math.round(stats.totalTrendScore / stats.count * 1.5), // Примерный рост на основе trendScore
      }))
      .sort((a, b) => b.avgTrendScore - a.avgTrendScore)
      .slice(0, 5);
  }, [products]);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (selectedCategory !== 'ALL') {
      filtered = filtered.filter((product) => product.category === selectedCategory);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'trend':
          return b.metrics.trendScore - a.metrics.trendScore;
        case 'rating':
          return b.metrics.amazonRating - a.metrics.amazonRating;
        case 'price':
          return a.metrics.priceUSD - b.metrics.priceUSD;
        case 'margin':
          return b.metrics.profitMargin - a.metrics.profitMargin;
        case 'reviews':
          return b.metrics.amazonReviews - a.metrics.amazonReviews;
        case 'new':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return b.metrics.trendScore - a.metrics.trendScore;
      }
    });

    return filtered;
  }, [products, searchQuery, selectedCategory, sortBy]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-tiktok-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-tiktok-gray-600">Загрузка товаров...</p>
        </div>
      </div>
    );
  }

  const categories: { value: ProductCategory | 'ALL'; label: string }[] = [
    { value: 'ALL', label: 'Все' },
    { value: 'Electronics', label: 'Электроника' },
    { value: 'Fashion', label: 'Мода' },
    { value: 'Beauty', label: 'Красота' },
    { value: 'Home', label: 'Дом' },
    { value: 'Sports', label: 'Спорт' },
    { value: 'Automotive', label: 'Авто' },
    { value: 'Health', label: 'Здоровье' },
    { value: 'Toys', label: 'Игрушки' },
  ];

  const sortOptions: { value: ProductSortType; label: string; icon: typeof TrendingUp }[] = [
    { value: 'trend', label: 'По тренду', icon: TrendingUp },
    { value: 'rating', label: 'По рейтингу', icon: Star },
    { value: 'price', label: 'По цене', icon: DollarSign },
    { value: 'margin', label: 'По марже', icon: TrendingUp },
    { value: 'reviews', label: 'По отзывам', icon: Star },
    { value: 'new', label: 'Новинки', icon: ShoppingBag },
  ];

  const handleProductClick = (product: Product) => {
    window.open(product.sourceUrl, '_blank');
  };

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
          <h1 className="text-3xl font-bold text-tiktok-gray-900">Топовые товары</h1>
          <p className="text-sm text-tiktok-gray-600 mt-2">
            Актуальные товары из Китая для закупки с метриками Amazon и маржинальностью
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-sm text-tiktok-gray-600">
            <ShoppingBag className="w-5 h-5" />
            <span className="font-medium">{filteredAndSortedProducts.length} товаров</span>
          </div>
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            <FileText className="w-4 h-4" />
            Отчет
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-8 space-y-5">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 flex-1">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Поиск товаров..."
            />
            <button
              onClick={() => setIsAISearchOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gradient-to-r from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 text-green-700 border border-green-200 hover:border-green-300 transition-all whitespace-nowrap"
              title="AI Поиск"
            >
              <Sparkles className="w-4 h-4" />
              AI
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-tiktok-gray-600 font-medium">Категория:</span>
            <div className="flex gap-1 flex-wrap">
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
            <div className="flex gap-1 flex-wrap">
              {sortOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                      sortBy === option.value
                        ? 'bg-tiktok-red text-white'
                        : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {option.label}
                  </button>
                );
              })}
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
            onClick={() => scrollToSection('commerce-campaigns')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 text-tiktok-gray-900 rounded-lg transition-all duration-200 border border-green-200 hover:border-green-300 hover:shadow-md group"
          >
            <DollarSign className="w-4 h-4 text-green-600 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">Активные продажи</span>
            <span className="text-xs px-2 py-0.5 bg-green-600 text-white rounded-full">
              {campaigns.length}
            </span>
            <ChevronRight className="w-4 h-4 text-tiktok-gray-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

      {/* Product Trends Section */}
      {productTrends.length > 0 && (
        <motion.div
          id="product-trends"
          className="scroll-mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-tiktok-gray-900">Тренды товаров</h2>
                <p className="text-sm text-tiktok-gray-600">
                  Топ-5 категорий с самым высоким трендовым скором
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-green-600">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">Актуально сейчас</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {productTrends.map((trend, index) => (
              <motion.div
                key={trend.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card p-5 hover:shadow-md transition-all cursor-pointer group"
                onClick={() => setSelectedCategory(trend.category)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-2xl font-bold text-tiktok-gray-900">
                    #{index + 1}
                  </div>
                  {trend.avgTrendScore >= 90 && (
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full font-semibold border border-red-300">
                      🔥 Viral
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <ShoppingBag className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-bold text-tiktok-gray-900">
                    {categories.find(c => c.value === trend.category)?.label || trend.category}
                  </h3>
                </div>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-bold text-tiktok-gray-900">
                    {trend.avgTrendScore}
                  </span>
                  <span className="text-sm text-tiktok-gray-600">тренд-скор</span>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-tiktok-gray-600">Товаров:</span>
                    <span className="font-bold text-tiktok-gray-900">{trend.productsCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-tiktok-gray-600">Рост:</span>
                    <span className="font-bold text-green-600">+{trend.growthRate}%</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-tiktok-gray-100">
                  <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-colors text-sm font-medium group-hover:bg-green-600 group-hover:text-white">
                    <span>Показать товары</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Products Grid */}
      {filteredAndSortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onProductClick={handleProductClick}
            />
          ))}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <ShoppingBag className="w-16 h-16 text-tiktok-gray-300 mx-auto mb-4" />
          <p className="text-tiktok-gray-600">Товары не найдены</p>
          <p className="text-sm text-tiktok-gray-500 mt-2">
            Попробуйте изменить параметры поиска или фильтры
          </p>
        </div>
      )}

      {/* Commerce Campaigns Section - Аналитика */}
      {campaigns.length > 0 && (
        <div id="commerce-campaigns" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-tiktok-gray-900">Активные продажи</h2>
              <p className="text-sm text-tiktok-gray-600">Мониторинг коммерческих кампаний и метрик продаж</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {campaigns.map((campaign) => (
              <CommerceCampaignCard 
                key={campaign.id} 
                campaign={campaign}
                onClick={(c) => console.log('Commerce campaign clicked:', c)}
              />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
