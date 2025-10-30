import { motion } from 'framer-motion';
import { Smile, Frown, Meh } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { NewsSentiment } from '@/types';

interface SentimentFilterProps {
  selected: NewsSentiment | 'ALL';
  onChange: (sentiment: NewsSentiment | 'ALL') => void;
}

const sentiments: { value: NewsSentiment | 'ALL'; label: string; icon: typeof Smile; emoji: string }[] = [
  { value: 'ALL', label: 'Все', icon: Smile, emoji: '😊' },
  { value: 'positive', label: 'Положительный', icon: Smile, emoji: '😊' },
  { value: 'neutral', label: 'Нейтральный', icon: Meh, emoji: '😐' },
  { value: 'negative', label: 'Отрицательный', icon: Frown, emoji: '😞' },
];

export function SentimentFilter({ selected, onChange }: SentimentFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-tiktok-gray-600 font-medium">Тональность:</span>
      <div className="flex gap-1">
        {sentiments.map((sentiment) => {
          const isActive = selected === sentiment.value;
          const Icon = sentiment.icon;
          return (
            <motion.button
              key={sentiment.value}
              onClick={() => onChange(sentiment.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5',
                isActive
                  ? sentiment.value === 'positive' 
                    ? 'bg-green-500 text-white'
                    : sentiment.value === 'negative'
                    ? 'bg-red-500 text-white'
                    : sentiment.value === 'neutral'
                    ? 'bg-gray-500 text-white'
                    : 'bg-tiktok-red text-white'
                  : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{sentiment.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

