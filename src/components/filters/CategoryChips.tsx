import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export const CATEGORIES = [
  'Fashion',
  'Beauty',
  'Food',
  'Home',
  'Electronics',
  'Kids',
  'Sports',
  'Travel',
  'Ecom',
  'Health',
];

interface CategoryChipsProps {
  selected: string[];
  onToggle: (category: string) => void;
}

export function CategoryChips({ selected, onToggle }: CategoryChipsProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-tiktok-gray-600 font-medium whitespace-nowrap">Категория:</span>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
        const isActive = selected.includes(category);
        return (
          <motion.button
            key={category}
            onClick={() => onToggle(category)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(isActive ? 'chip-active' : 'chip')}
          >
            {category}
          </motion.button>
        );
      })}
      </div>
    </div>
  );
}


