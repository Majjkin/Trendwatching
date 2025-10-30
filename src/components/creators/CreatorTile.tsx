import { motion } from 'framer-motion';
import type { Creator } from '@/types';
import { ExternalLink, Users, TrendingUp, Target, Star } from 'lucide-react';
import { formatNumber } from '@/lib/utils';

interface CreatorTileProps {
  creator: Creator;
  title: string;
  subtitle?: string;
  onClick?: () => void;
}

const categoryColors: Record<string, string> = {
  Fashion: 'bg-pink-100 text-pink-700 border-pink-300',
  Beauty: 'bg-purple-100 text-purple-700 border-purple-300',
  Lifestyle: 'bg-blue-100 text-blue-700 border-blue-300',
};

export function CreatorTile({ creator, title, subtitle, onClick }: CreatorTileProps) {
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
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-3 py-1 bg-tiktok-red rounded-full">
            <TrendingUp className="w-4 h-4 text-white" />
            <span className="text-sm font-bold text-white">#{creator.rank}</span>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`badge border text-xs ${categoryColors[creator.category]}`}>
              {creator.category}
            </span>
            <a
              href={creator.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-semibold text-tiktok-gray-900 hover:text-tiktok-red transition-colors flex items-center gap-1"
              onClick={(e) => e.stopPropagation()}
            >
              {creator.channelName}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-tiktok-gray-500" />
              <span className="text-tiktok-gray-700">
                <span className="font-medium">{formatNumber(creator.metrics.subscribers)}</span> подписчиков
              </span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-tiktok-gray-700">
                Прирост: <span className="font-medium text-green-600">+{creator.metrics.relativeGrowth.toFixed(1)}%</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-500" />
              <span className="text-tiktok-gray-700">
                VR: <span className="font-medium">{creator.metrics.medianVR.toFixed(1)}%</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500" />
              <span className="text-tiktok-gray-700">
                ER: <span className="font-medium">{creator.metrics.medianER.toFixed(1)}%</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Affinity Metrics */}
      {Object.keys(creator.affinity).length > 0 && (
        <div className="pt-4 border-t border-tiktok-gray-200">
          <p className="text-xs text-tiktok-gray-500 mb-2">Аффинитивность:</p>
          <div className="flex flex-wrap gap-1.5">
            {creator.affinity.premiumBeauty && creator.affinity.premiumBeauty > 500 && (
              <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs border border-purple-200">
                Beauty премиум: {creator.affinity.premiumBeauty}%
              </span>
            )}
            {creator.affinity.premiumFashion && creator.affinity.premiumFashion > 500 && (
              <span className="px-2 py-1 bg-pink-50 text-pink-700 rounded text-xs border border-pink-200">
                Fashion премиум: {creator.affinity.premiumFashion}%
              </span>
            )}
            {creator.affinity.highIncome && creator.affinity.highIncome > 300 && (
              <span className="px-2 py-1 bg-green-50 text-green-700 rounded text-xs border border-green-200">
                Высокий доход: {creator.affinity.highIncome}%
              </span>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}

