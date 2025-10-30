import type { Item, WidgetsConfig, TrackedChannelsConfig, NewsItem } from '@/types';

class DataClient {
  private cache: Map<string, any> = new Map();

  async fetchJSON<T>(path: string): Promise<T> {
    // В dev режиме добавляем timestamp для обхода кэша
    const isDev = import.meta.env.DEV;
    const cacheKey = isDev ? `${path}?t=${Date.now()}` : path;
    
    if (!isDev && this.cache.has(path)) {
      return this.cache.get(path);
    }

    const response = await fetch(cacheKey);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${path}`);
    }

    const data = await response.json();
    if (!isDev) {
      this.cache.set(path, data);
    }
    return data;
  }

  async getWidgets(): Promise<WidgetsConfig> {
    return this.fetchJSON<WidgetsConfig>('/data/widgets.json');
  }

  async getItems(): Promise<Item[]> {
    return this.fetchJSON<Item[]>('/data/items.json');
  }

  async getTrackedChannels(): Promise<TrackedChannelsConfig> {
    return this.fetchJSON<TrackedChannelsConfig>('/data/tracked_channels.json');
  }

  async getItemById(id: string): Promise<Item | undefined> {
    const items = await this.getItems();
    return items.find(item => item.id === id);
  }

  async getNewsItems(): Promise<NewsItem[]> {
    const data = await this.fetchJSON<{ items: NewsItem[] }>('/data/news_items.json');
    return data.items;
  }

  clearCache() {
    this.cache.clear();
  }
}

export const dataClient = new DataClient();


