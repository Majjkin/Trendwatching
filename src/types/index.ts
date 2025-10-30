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


