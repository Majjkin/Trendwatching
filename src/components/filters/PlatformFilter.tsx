import { motion } from 'framer-motion';
import type { Platform } from '@/types';
import { cn } from '@/lib/utils';

interface PlatformFilterProps {
  selected: Platform | 'ALL';
  onChange: (platform: Platform | 'ALL') => void;
}

const platforms: { value: Platform | 'ALL'; label: string; emoji: string }[] = [
  { value: 'ALL', label: 'Все', emoji: '🌐' },
  { value: 'TG', label: 'Telegram', emoji: '✈️' },
  { value: 'TT', label: 'TikTok', emoji: '🎵' },
  { value: 'IG', label: 'Instagram', emoji: '📸' },
  { value: 'VK', label: 'VK', emoji: '🔵' },
  { value: 'YT', label: 'Youtube', emoji: '🎬' },
  { value: 'NEWS', label: 'СМИ', emoji: '📰' },
];

export function PlatformFilter({ selected, onChange }: PlatformFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-tiktok-gray-600 font-medium">Площадка:</span>
      <div className="flex gap-1">
        {platforms.map((platform) => {
          const isActive = selected === platform.value;
          return (
            <motion.button
              key={platform.value}
              onClick={() => onChange(platform.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5',
                isActive
                  ? 'bg-tiktok-red text-white'
                  : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
              )}
            >
              <span>{platform.emoji}</span>
              <span>{platform.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}


