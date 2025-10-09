import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { Item, TabType } from '@/types';
import { Tabs3 } from '@/components/tabs/Tabs3';
import { CardList } from '@/components/cards/CardList';
import { useFiltersStore } from '@/store/useFiltersStore';

interface WidgetProps {
  title: string;
  icon?: React.ReactNode;
  items: {
    views: Item[];
    trend: Item[];
    reactions: Item[];
  };
  viewAllPath: string;
  badgeToHighlight?: string; // Badge name to show first if no filters active
}

export function Widget({ title, icon, items, viewAllPath, badgeToHighlight }: WidgetProps) {
  const [activeTab, setActiveTab] = useState<TabType>('trend');
  const navigate = useNavigate();
  const { searchQuery, selectedCategories } = useFiltersStore();

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategories.length > 0;

  const currentItems = useMemo(() => {
    const rawItems = items[activeTab] || [];
    
    // If no filters and badge is specified, prioritize item with that badge
    if (!hasActiveFilters && badgeToHighlight) {
      const badgedItem = rawItems.find(item => item.badges?.includes(badgeToHighlight));
      if (badgedItem) {
        const otherItems = rawItems.filter(item => !item.badges?.includes(badgeToHighlight));
        return [badgedItem, ...otherItems];
      }
    }
    
    return rawItems;
  }, [items, activeTab, hasActiveFilters, badgeToHighlight]);

  const handleItemClick = (item: Item) => {
    navigate(viewAllPath, { state: { scrollToId: item.id } });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {icon && <div className="text-tiktok-red">{icon}</div>}
          <h2 className="text-2xl font-bold text-tiktok-gray-900">{title}</h2>
        </div>
        <button
          onClick={() => navigate(viewAllPath)}
          className="btn-ghost flex items-center gap-2 text-tiktok-red hover:bg-tiktok-red/10"
        >
          <span>Смотреть всё</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <Tabs3 active={activeTab} onChange={setActiveTab} />
      </div>

      {/* Content */}
      <CardList items={currentItems} showActions={false} onItemClick={handleItemClick} limit={5} />
    </motion.div>
  );
}


