import { motion } from 'framer-motion';
import { ExternalLink, Star, TrendingUp, DollarSign, Clock, Package, Target } from 'lucide-react';
import type { Product } from '@/types';
import { formatNumber } from '@/lib/utils';
import { BookmarkButton } from '@/components/bookmarks/BookmarkButton';

interface ProductCardProps {
  product: Product;
  onProductClick?: (product: Product) => void;
}

const categoryColors: Record<string, string> = {
  Electronics: 'bg-blue-100 text-blue-700 border-blue-300',
  Fashion: 'bg-pink-100 text-pink-700 border-pink-300',
  Beauty: 'bg-purple-100 text-purple-700 border-purple-300',
  Home: 'bg-green-100 text-green-700 border-green-300',
  Sports: 'bg-orange-100 text-orange-700 border-orange-300',
  Automotive: 'bg-gray-100 text-gray-700 border-gray-300',
  Health: 'bg-red-100 text-red-700 border-red-300',
  Toys: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  'Готовая еда': 'bg-orange-100 text-orange-700 border-orange-300',
  'Продукты': 'bg-lime-100 text-lime-700 border-lime-300',
};

const competitionColors = {
  Low: 'bg-green-100 text-green-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  High: 'bg-red-100 text-red-700',
};

export function ProductCard({ product, onProductClick }: ProductCardProps) {
  const { metrics } = product;

  const getTrendColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getMarginColor = (margin: number) => {
    if (margin >= 200) return 'text-green-600';
    if (margin >= 150) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="card p-6 hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col h-full"
      onClick={() => onProductClick?.(product)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4 flex-shrink-0">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap min-h-[28px]">
            <span className={`badge border text-xs ${categoryColors[product.category]}`}>
              {product.category}
            </span>
            <span className={`badge border text-xs ${competitionColors[metrics.competitionLevel]}`}>
              {metrics.competitionLevel === 'Low' ? 'Низкая конкуренция' : 
               metrics.competitionLevel === 'Medium' ? 'Средняя конкуренция' : 'Высокая конкуренция'}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-tiktok-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
            {product.name}
          </h3>
          <p className="text-sm text-tiktok-gray-600 line-clamp-2 min-h-[2.5rem]">
            {product.description}
          </p>
        </div>
        <div className="flex items-center gap-2 ml-2 flex-shrink-0">
          <BookmarkButton item={product} type="product" />
          <a
            href={product.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-tiktok-gray-400 hover:text-tiktok-red transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4 flex-shrink-0">
        {/* Amazon Rating */}
        <div className="flex items-center gap-2">
          <Star className="w-4 h-4 text-yellow-500" />
          <div>
            <div className="text-sm font-medium text-tiktok-gray-900">
              {metrics.amazonRating}/5
            </div>
            <div className="text-xs text-tiktok-gray-600">
              {formatNumber(metrics.amazonReviews)} отзывов
            </div>
          </div>
        </div>

        {/* Trend Score */}
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-tiktok-red" />
          <div>
            <div className={`text-sm font-medium ${getTrendColor(metrics.trendScore)}`}>
              {metrics.trendScore}%
            </div>
            <div className="text-xs text-tiktok-gray-600">Трендовость</div>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-green-500" />
          <div>
            <div className="text-sm font-medium text-tiktok-gray-900">
              ${metrics.priceUSD}
            </div>
            <div className="text-xs text-tiktok-gray-600">
              ¥{metrics.priceCNY}
            </div>
          </div>
        </div>

        {/* Profit Margin */}
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-blue-500" />
          <div>
            <div className={`text-sm font-medium ${getMarginColor(metrics.profitMargin)}`}>
              {metrics.profitMargin}%
            </div>
            <div className="text-xs text-tiktok-gray-600">Маржа</div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="flex items-center justify-between text-xs text-tiktok-gray-600 mb-4 flex-shrink-0">
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>{metrics.shippingTime} дней</span>
        </div>
        <div className="flex items-center gap-1">
          <Package className="w-3 h-3" />
          <span>МОQ: {metrics.moq}</span>
        </div>
        <div>
          <span>{formatNumber(metrics.searchVolume)} поисков</span>
        </div>
      </div>

      {/* Tags */}
      {product.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-auto flex-shrink-0">
          {product.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-tiktok-red/10 text-tiktok-red text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
