import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, TrendingDown, Users, FileText, Target } from 'lucide-react';
import type { Creator, CreatorCategory } from '@/types';
import { formatNumber } from '@/lib/utils';

interface CreatorTableProps {
  creators: Creator[];
  sortBy?: 'rank' | 'subscribers' | 'growth' | 'vr' | 'er';
  onSort?: (sortBy: 'rank' | 'subscribers' | 'growth' | 'vr' | 'er') => void;
}

const categoryColors: Record<CreatorCategory, string> = {
  Fashion: 'bg-pink-100 text-pink-700 border-pink-300',
  Beauty: 'bg-purple-100 text-purple-700 border-purple-300',
  Lifestyle: 'bg-blue-100 text-blue-700 border-blue-300',
};

export function CreatorTable({ creators, sortBy = 'rank', onSort }: CreatorTableProps) {
  const sortedCreators = [...creators].sort((a, b) => {
    switch (sortBy) {
      case 'rank':
        return a.rank - b.rank;
      case 'subscribers':
        return b.metrics.subscribers - a.metrics.subscribers;
      case 'growth':
        return b.metrics.relativeGrowth - a.metrics.relativeGrowth;
      case 'vr':
        return b.metrics.medianVR - a.metrics.medianVR;
      case 'er':
        return b.metrics.medianER - a.metrics.medianER;
      default:
        return a.rank - b.rank;
    }
  });

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-tiktok-gray-600';
  };

  const formatAffinity = (value?: number) => {
    if (!value) return 'n/d';
    return `${value}%`;
  };

  return (
    <div className="card overflow-x-auto">
      <div className="min-w-[1400px]">
        {/* Header */}
        <div className="grid grid-cols-12 gap-2 p-4 bg-tiktok-gray-50 border-b border-tiktok-gray-200 text-xs font-semibold text-tiktok-gray-700">
          <div className="col-span-1 text-center">Рейтинг</div>
          <div className="col-span-2">Канал</div>
          <div className="col-span-1 text-center">Подписчики</div>
          <div className="col-span-1 text-center">Публикаций/нед</div>
          <div className="col-span-1 text-center">Прирост</div>
          <div className="col-span-1 text-center">Охват</div>
          <div className="col-span-1 text-center">VR %</div>
          <div className="col-span-1 text-center">ERV %</div>
          <div className="col-span-1 text-center">ER %</div>
          <div className="col-span-3">Аффинитивность</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-tiktok-gray-100">
          {sortedCreators.map((creator, index) => (
            <motion.div
              key={creator.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className="grid grid-cols-12 gap-2 p-4 hover:bg-tiktok-gray-50 transition-colors text-sm"
            >
              {/* Rank */}
              <div className="col-span-1 flex items-center justify-center">
                <span className={`font-bold ${creator.rank <= 10 ? 'text-tiktok-red' : 'text-tiktok-gray-600'}`}>
                  #{creator.rank}
                </span>
              </div>

              {/* Channel */}
              <div className="col-span-2">
                <div className="flex items-center gap-2">
                  <span className={`badge border text-xs ${categoryColors[creator.category]}`}>
                    {creator.category}
                  </span>
                  <div className="flex-1 min-w-0">
                    <a
                      href={creator.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-tiktok-gray-900 hover:text-tiktok-red transition-colors flex items-center gap-1"
                    >
                      {creator.channelName}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Subscribers */}
              <div className="col-span-1 flex items-center justify-center text-tiktok-gray-700">
                {formatNumber(creator.metrics.subscribers)}
              </div>

              {/* Posts per week */}
              <div className="col-span-1 flex items-center justify-center text-tiktok-gray-700">
                {creator.metrics.postsPerWeek}
              </div>

              {/* Growth */}
              <div className="col-span-1 flex flex-col items-center justify-center">
                <span className={`font-medium ${getGrowthColor(creator.metrics.relativeGrowth)}`}>
                  {creator.metrics.relativeGrowth > 0 ? '+' : ''}
                  {creator.metrics.relativeGrowth.toFixed(2)}%
                </span>
                <span className="text-xs text-tiktok-gray-500">
                  {creator.metrics.absoluteGrowth > 0 ? '+' : ''}
                  {formatNumber(creator.metrics.absoluteGrowth)}
                </span>
              </div>

              {/* Reach */}
              <div className="col-span-1 flex items-center justify-center text-tiktok-gray-700">
                {formatNumber(creator.metrics.avgReach)}
              </div>

              {/* VR */}
              <div className="col-span-1 flex items-center justify-center text-tiktok-gray-700">
                {creator.metrics.medianVR.toFixed(1)}%
              </div>

              {/* ERV */}
              <div className="col-span-1 flex items-center justify-center text-tiktok-gray-700">
                {creator.metrics.medianERV.toFixed(1)}%
              </div>

              {/* ER */}
              <div className="col-span-1 flex items-center justify-center text-tiktok-gray-700">
                {creator.metrics.medianER.toFixed(1)}%
              </div>

              {/* Affinity */}
              <div className="col-span-3">
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {creator.affinity.premiumBeauty && (
                    <span className="px-2 py-0.5 bg-purple-50 text-purple-700 rounded border border-purple-200">
                      Beauty премиум: {formatAffinity(creator.affinity.premiumBeauty)}
                    </span>
                  )}
                  {creator.affinity.premiumFashion && (
                    <span className="px-2 py-0.5 bg-pink-50 text-pink-700 rounded border border-pink-200">
                      Fashion премиум: {formatAffinity(creator.affinity.premiumFashion)}
                    </span>
                  )}
                  {creator.affinity.highIncome && creator.affinity.highIncome > 200 && (
                    <span className="px-2 py-0.5 bg-green-50 text-green-700 rounded border border-green-200">
                      Высокий доход: {formatAffinity(creator.affinity.highIncome)}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

