import { ArrowUpDown } from 'lucide-react';
import { motion } from 'framer-motion';
import type { SortType } from '@/types';
import { cn } from '@/lib/utils';

interface SorterProps {
  active: SortType;
  onChange: (sort: SortType) => void;
}

const sortOptions: { value: SortType; label: string }[] = [
  { value: 'new', label: 'Новые' },
  { value: 'views', label: 'Просмотры' },
  { value: 'reactions', label: 'Реакции' },
  { value: 'trend', label: 'Тренд-скор' },
];

export function Sorter({ active, onChange }: SorterProps) {
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="w-4 h-4 text-tiktok-gray-500" />
      <span className="text-sm text-tiktok-gray-600 font-medium">Сортировка:</span>
      <div className="flex gap-1">
        {sortOptions.map((option) => {
          const isActive = active === option.value;
          return (
            <motion.button
              key={option.value}
              onClick={() => onChange(option.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-tiktok-red text-white'
                  : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
              )}
            >
              {option.label}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}


