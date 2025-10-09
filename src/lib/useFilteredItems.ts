import { useMemo } from 'react';
import type { Item, SortType } from '@/types';
import type { PeriodType } from '@/store/useFiltersStore';

interface UseFilteredItemsOptions {
  items: Item[];
  searchQuery: string;
  selectedCategories: string[];
  selectedPeriod: PeriodType;
  sortBy: SortType;
  trackedChannels?: string[];
}

export function useFilteredItems({
  items,
  searchQuery,
  selectedCategories,
  selectedPeriod,
  sortBy,
  trackedChannels,
}: UseFilteredItemsOptions): Item[] {
  return useMemo(() => {
    let filtered = [...items];

    // Period filter
    const now = new Date();
    const periodDays: Record<PeriodType, number> = {
      '1day': 1,
      '7days': 7,
      '30days': 30,
      '90days': 90,
    };
    const daysAgo = periodDays[selectedPeriod];
    const periodStart = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
    
    filtered = filtered.filter((item) => {
      if (!item.createdAt) return true;
      const itemDate = new Date(item.createdAt);
      return itemDate >= periodStart;
    });

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.text.toLowerCase().includes(query) ||
          item.author.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((item) =>
        selectedCategories.includes(item.category)
      );
    }

    // Tracked channels filter (optional)
    if (trackedChannels && trackedChannels.length > 0) {
      // For simplicity, we'll skip this filter if not needed
      // In real app, you'd match item.author or item.id with tracked channels
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'new':
          return (
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
          );
        case 'views':
          return b.metrics.views - a.metrics.views;
        case 'reactions':
          return b.metrics.reactions_total - a.metrics.reactions_total;
        case 'trend':
          return b.metrics.trend_score - a.metrics.trend_score;
        default:
          return 0;
      }
    });

    return filtered;
  }, [items, searchQuery, selectedCategories, selectedPeriod, sortBy, trackedChannels]);
}


