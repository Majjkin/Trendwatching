import type { Item, WidgetsConfig, TrackedChannelsConfig, NewsItem, Creator, Product, Hashtag, Presentation, UserProfile, Recommendation, Campaign } from '@/types';

class DataClient {
  private cache: Map<string, any> = new Map();

  clearCache() {
    this.cache.clear();
  }

  async fetchJSON<T>(path: string): Promise<T> {
    // В dev режиме добавляем timestamp для обхода кэша
    const isDev = import.meta.env.DEV;
    const cacheBuster = isDev ? `${Date.now()}_${Math.random()}` : '';
    const cacheKey = isDev ? `${path}?t=${cacheBuster}` : path;
    
    if (!isDev && this.cache.has(path)) {
      return this.cache.get(path);
    }

    const response = await fetch(cacheKey, {
      cache: isDev ? 'no-store' : 'default',
      headers: isDev ? {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      } : {}
    });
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

  async getCreators(): Promise<Creator[]> {
    const data = await this.fetchJSON<{ creators: Creator[] }>('/data/creators.json');
    return data.creators;
  }

  async getProducts(): Promise<Product[]> {
    const data = await this.fetchJSON<{ products: Product[] }>('/data/products.json');
    return data.products;
  }

  async getHashtags(): Promise<Hashtag[]> {
    const data = await this.fetchJSON<{ hashtags: Hashtag[] }>('/data/hashtags.json');
    return data.hashtags;
  }

  async getPresentations(): Promise<Presentation[]> {
    const data = await this.fetchJSON<{ presentations: Presentation[] }>('/data/presentations.json');
    return data.presentations;
  }

  async getUserProfile(): Promise<UserProfile> {
    const data = await this.fetchJSON<{ profile: UserProfile }>('/data/user_profile.json');
    return data.profile;
  }

  async getRecommendations(): Promise<Recommendation[]> {
    const data = await this.fetchJSON<{ recommendations: Recommendation[] }>('/data/user_profile.json');
    return data.recommendations;
  }

  async getCampaigns(): Promise<Campaign[]> {
    const data = await this.fetchJSON<{ campaigns: Campaign[] }>('/data/campaigns.json');
    return data.campaigns;
  }
}

export const dataClient = new DataClient();


