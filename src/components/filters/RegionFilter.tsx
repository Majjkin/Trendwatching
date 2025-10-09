import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface RegionFilterProps {
  selected: 'RU' | 'WORLD';
  onChange: (region: 'RU' | 'WORLD') => void;
}

const regions: { value: 'RU' | 'WORLD'; label: string; emoji: string }[] = [
  { value: 'RU', label: 'Россия', emoji: '🇷🇺' },
  { value: 'WORLD', label: 'Мир', emoji: '🌍' },
];

export function RegionFilter({ selected, onChange }: RegionFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-tiktok-gray-600 font-medium">Регион:</span>
      <div className="flex gap-1">
        {regions.map((region) => {
          const isActive = selected === region.value;
          return (
            <motion.button
              key={region.value}
              onClick={() => onChange(region.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5',
                isActive
                  ? 'bg-tiktok-red text-white'
                  : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
              )}
            >
              <span>{region.emoji}</span>
              <span>{region.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}


