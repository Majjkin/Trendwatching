import { motion } from 'framer-motion';
import type { Item } from '@/types';
import { TrendingUp, Eye, Heart } from 'lucide-react';
import { formatNumber } from '@/lib/utils';

interface TileProps {
  item: Item;
  title: string;
  subtitle?: string;
  onClick?: () => void;
}

export function Tile({ item, title, subtitle, onClick }: TileProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="card p-6 cursor-pointer bg-gradient-to-br from-tiktok-red/5 to-tiktok-blue/5"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-tiktok-gray-900 mb-1">{title}</h3>
          {subtitle && <p className="text-sm text-tiktok-gray-600">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-1 px-3 py-1 bg-tiktok-red rounded-full">
          <TrendingUp className="w-4 h-4 text-white" />
          <span className="text-sm font-bold text-white">{item.metrics.trend_score.toFixed(1)}</span>
        </div>
      </div>

      <h4 className="text-lg font-semibold text-tiktok-gray-900 mb-2 line-clamp-2">
        {item.title}
      </h4>

      <p className="text-sm text-tiktok-gray-600 mb-3 line-clamp-2">{item.text}</p>

      <div className="flex items-center gap-4 text-sm text-tiktok-gray-500">
        <div className="flex items-center gap-1.5">
          <Eye className="w-4 h-4" />
          <span>{formatNumber(item.metrics.views)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Heart className="w-4 h-4" />
          <span>{formatNumber(item.metrics.reactions_total)}</span>
        </div>
        <span>• {item.category}</span>
      </div>
    </motion.div>
  );
}


