import { create } from 'zustand';
import type { Platform, SortType, NewsSentiment } from '@/types';

export type PeriodType = '1day' | '7days' | '30days' | '90days';

interface FiltersState {
  searchQuery: string;
  selectedCategories: string[];
  selectedPlatform: Platform | 'ALL';
  selectedRegion: 'RU' | 'WORLD';
  selectedPeriod: PeriodType;
  selectedSentiment: NewsSentiment | 'ALL';
  sortBy: SortType;
  trackedChannels: string[];
  
  setSearchQuery: (query: string) => void;
  toggleCategory: (category: string) => void;
  setPlatform: (platform: Platform | 'ALL') => void;
  setRegion: (region: 'RU' | 'WORLD') => void;
  setPeriod: (period: PeriodType) => void;
  setSentiment: (sentiment: NewsSentiment | 'ALL') => void;
  setSortBy: (sort: SortType) => void;
  setTrackedChannels: (channels: string[]) => void;
  toggleTrackedChannel: (channelId: string) => void;
  resetFilters: () => void;
}

// Load tracked channels from localStorage on init
const loadTrackedChannels = (): string[] => {
  try {
    const stored = localStorage.getItem('trackedChannels');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const useFiltersStore = create<FiltersState>((set) => ({
  searchQuery: '',
  selectedCategories: [],
  selectedPlatform: 'ALL',
  selectedRegion: 'RU',
  selectedPeriod: '7days',
  selectedSentiment: 'ALL',
  sortBy: 'trend',
  trackedChannels: loadTrackedChannels(),

  setSearchQuery: (query) => set({ searchQuery: query }),
  
  toggleCategory: (category) =>
    set((state) => ({
      selectedCategories: state.selectedCategories.includes(category)
        ? state.selectedCategories.filter((c) => c !== category)
        : [...state.selectedCategories, category],
    })),
    
  setPlatform: (platform) => set({ selectedPlatform: platform }),
  
  setRegion: (region) => set({ selectedRegion: region }),
  
  setPeriod: (period) => set({ selectedPeriod: period }),
  
  setSentiment: (sentiment) => set({ selectedSentiment: sentiment }),
  
  setSortBy: (sortBy) => set({ sortBy }),
  
  setTrackedChannels: (channels) => {
    localStorage.setItem('trackedChannels', JSON.stringify(channels));
    set({ trackedChannels: channels });
  },
  
  toggleTrackedChannel: (channelId) =>
    set((state) => {
      const newChannels = state.trackedChannels.includes(channelId)
        ? state.trackedChannels.filter((c) => c !== channelId)
        : [...state.trackedChannels, channelId];
      localStorage.setItem('trackedChannels', JSON.stringify(newChannels));
      return { trackedChannels: newChannels };
    }),
    
  resetFilters: () =>
    set({
      searchQuery: '',
      selectedCategories: [],
      selectedPlatform: 'ALL',
      selectedRegion: 'RU',
      selectedSentiment: 'ALL',
      sortBy: 'trend',
    }),
}));


