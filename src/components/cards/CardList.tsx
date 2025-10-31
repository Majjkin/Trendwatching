import { useState } from 'react';
import type { Item, Hashtag } from '@/types';
import { Card } from './Card';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

interface CardListProps {
  items: Item[];
  showActions?: boolean;
  onItemClick?: (item: Item) => void;
  limit?: number;
  showLoadMore?: boolean;
  allHashtags?: Hashtag[];
  onTrendClick?: (hashtag: Hashtag) => void;
}

export function CardList({ items, showActions = false, onItemClick, limit, showLoadMore = false, allHashtags = [], onTrendClick }: CardListProps) {
  const [showAll, setShowAll] = useState(false);
  
  const shouldLimit = limit && !showAll;
  const displayItems = shouldLimit ? items.slice(0, limit) : items;
  const hasMore = items.length > (limit || 0);

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-tiktok-gray-500 text-lg">Ничего не найдено</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {displayItems.map((item) => (
          <Card
            key={item.id}
            item={item}
            showActions={showActions}
            onTitleClick={onItemClick ? () => onItemClick(item) : undefined}
            allHashtags={allHashtags}
            onTrendClick={onTrendClick}
          />
        ))}
      </div>
      
      {showLoadMore && hasMore && !showAll && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center pt-4"
        >
          <button
            onClick={() => setShowAll(true)}
            className="btn-secondary flex items-center gap-2"
          >
            <Eye className="w-5 h-5" />
            Смотреть все ({items.length - (limit || 0)} еще)
          </button>
        </motion.div>
      )}
    </div>
  );
}


