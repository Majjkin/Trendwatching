import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

export type PeriodType = '1day' | '7days' | '30days' | '90days';

interface PeriodFilterProps {
  selected: PeriodType;
  onChange: (period: PeriodType) => void;
}

const periods: { value: PeriodType; label: string }[] = [
  { value: '1day', label: 'День' },
  { value: '7days', label: 'Неделя' },
  { value: '30days', label: 'Месяц' },
  { value: '90days', label: '3 месяца' },
];

export function PeriodFilter({ selected, onChange }: PeriodFilterProps) {
  return (
    <div className="flex items-center gap-2">
      <Calendar className="w-4 h-4 text-tiktok-gray-500" />
      <span className="text-sm text-tiktok-gray-600 font-medium">Период:</span>
      <div className="flex gap-1">
        {periods.map((period) => {
          const isActive = selected === period.value;
          return (
            <motion.button
              key={period.value}
              onClick={() => onChange(period.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-tiktok-red text-white'
                  : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
              )}
            >
              {period.label}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

