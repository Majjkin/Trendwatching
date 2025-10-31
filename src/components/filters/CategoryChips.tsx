import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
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
];

interface CategoryChipsProps {
  selected: string[];
  onToggle: (category: string) => void;
  onAIClick?: () => void;
}

export function CategoryChips({ selected, onToggle, onAIClick }: CategoryChipsProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-tiktok-gray-600 font-medium whitespace-nowrap">Категория:</span>
      <div className="flex flex-wrap gap-2">
        {/* AI Search Button */}
        {onAIClick && (
          <motion.button
            onClick={onAIClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-purple-700 border border-purple-200 hover:border-purple-300 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            AI
          </motion.button>
        )}
        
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



