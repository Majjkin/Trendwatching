import { motion } from 'framer-motion';
import { Eye, TrendingUp, Heart } from 'lucide-react';
import type { TabType } from '@/types';
import { cn } from '@/lib/utils';

interface Tabs3Props {
  active: TabType;
  onChange: (tab: TabType) => void;
}

const tabs: { value: TabType; label: string; icon: typeof Eye }[] = [
  { value: 'views', label: 'Просмотры', icon: Eye },
  { value: 'trend', label: 'Тренд-скор', icon: TrendingUp },
  { value: 'reactions', label: 'Реакции', icon: Heart },
];

export function Tabs3({ active, onChange }: Tabs3Props) {
  return (
    <div className="flex gap-1 bg-tiktok-gray-100 p-1 rounded-lg">
      {tabs.map((tab) => {
        const isActive = active === tab.value;
        const Icon = tab.icon;
        return (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className={cn(
              'relative flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
              isActive
                ? 'text-tiktok-gray-900'
                : 'text-tiktok-gray-600 hover:text-tiktok-gray-900'
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeTab3"
                className="absolute inset-0 bg-white rounded-lg shadow-sm"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <Icon className="w-4 h-4 relative z-10" />
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}


