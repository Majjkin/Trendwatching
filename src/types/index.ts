export type Platform = 'TG' | 'TT' | 'IG' | 'VK' | 'YT' | 'NEWS';
export type ItemType = 'post' | 'news';
export type TabType = 'views' | 'trend' | 'reactions';
export type SortType = 'new' | 'views' | 'reactions' | 'trend';

export interface Metrics {
  views: number;
  reactions_total: number;
  trend_score: number;
  reposts?: number;
  comments?: number;
}

export interface Item {
  id: string;
  type: ItemType;
  platform: Platform;
  title: string;
  text: string;
  author: string;
  authorUrl?: string;
  url: string;
  category: string;
  metrics: Metrics;
  badges?: string[];
  createdAt?: string;
}

export interface WidgetData {
  topByViews: string[];
  topByTrend: string[];
  topByReactions: string[];
}

export interface IdeaOfWeek extends WidgetData {
  title: string;
  visuals: string[];
}

export interface WidgetsConfig {
  news: WidgetData;
  ideaOfWeek: IdeaOfWeek;
  viralPosts: WidgetData;
  products: WidgetData;
  creators: WidgetData;
}

export interface TrackedChannel {
  id: string;
  name: string;
}

export interface TrackedChannelsConfig {
  news: TrackedChannel[];
  perf: TrackedChannel[];
}

// News Automation Types
export type NewsCategory = 'product_announce' | 'promotion' | 'feature' | 'partnership' | 'other';
export type NewsStatus = 'pending' | 'approved' | 'rejected' | 'published';
export type SourceType = 'telegram' | 'website' | 'app';
export type NewsSentiment = 'positive' | 'negative' | 'neutral';

export interface NewsItem {
  id: string;
  source: string; // "wildberries", "ozon", etc.
  sourceType: SourceType;
  sourceUrl: string; // Telegram channel, website URL
  originalText: string;
  originalLink: string;
  detectedAt: string; // ISO date
  autoSummary: string; // Auto-summary (2-3 sentences)
  editedSummary?: string; // Edited summary
  category: NewsCategory;
  autoCategory: string; // Auto-detected category
  keywords: string[]; // Found keywords
  relevanceScore: number; // 0-100
  status: NewsStatus;
  sentiment: NewsSentiment; // Тональность новости (положительная/отрицательная/нейтральная)
  reviewedBy?: string;
  reviewedAt?: string;
  publishedAt?: string;
}


