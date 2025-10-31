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
  sentiment?: NewsSentiment; // Опциональное поле тональности для обычных постов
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

// Creator Types для рейтинга блогеров
export type CreatorCategory = 'Fashion' | 'Beauty' | 'Lifestyle';

export interface CreatorMetrics {
  subscribers: number; // Количество подписчиков
  postsPerWeek: number; // Среднее кол-во публикаций в неделю
  absoluteGrowth: number; // Абсолютный прирост подписчиков за период
  relativeGrowth: number; // Относительный прирост подписчиков (%)
  avgReach: number; // Средний охват публикации за месяц
  medianVR: number; // Медиана VR постов (View Rate %)
  medianERV: number; // Медиана ERV постов (Engagement Rate by Views %)
  medianER: number; // Медиана ER постов (Engagement Rate %)
}

export interface CreatorAffinity {
  highIncome?: number; // Аудитория с высоким уровнем дохода (%)
  massMarketBeauty?: number; // Покупатели косметики масс-маркет (%)
  premiumBeauty?: number; // Покупатели косметики премиум (%)
  massMarketFashion?: number; // Покупатели одежды масс-маркет (%)
  premiumFashion?: number; // Покупатели одежды премиум (%)
  digitalSubscriptions?: number; // Покупают подписки на цифровые сервисы (%)
  taxiSpending?: number; // Тратят на такси/каршеринг от 5000 руб./мес. (%)
  budgetTravel?: number; // Путешественники по бюджетным направлениям (%)
  premiumTravel?: number; // Путешественники по дорогим направлениям (%)
  healthyLifestyle?: number; // Ведут ЗОЖ (%)
}

export interface Creator {
  id: string;
  rank: number; // Позиция в рейтинге
  category: CreatorCategory;
  channelName: string; // Название канала в TG
  channelUrl: string; // Ссылка на канал
  metrics: CreatorMetrics;
  affinity: CreatorAffinity;
  updatedAt: string; // Дата обновления данных
}

// Product Types для закупок
export type ProductCategory = 'Electronics' | 'Fashion' | 'Beauty' | 'Home' | 'Sports' | 'Automotive' | 'Health' | 'Toys' | 'Готовая еда' | 'Продукты';
export type ProductSource = 'Amazon' | 'AliExpress' | '1688' | 'Taobao';

export interface ProductMetrics {
  amazonRating: number; // Рейтинг на Amazon (1-5)
  amazonReviews: number; // Количество отзывов на Amazon
  priceUSD: number; // Цена в долларах
  priceCNY: number; // Цена в юанях
  profitMargin: number; // Маржинальность (%)
  trendScore: number; // Трендовость (0-100)
  searchVolume: number; // Объем поиска
  competitionLevel: 'Low' | 'Medium' | 'High'; // Уровень конкуренции
  shippingTime: number; // Время доставки (дни)
  moq: number; // Минимальный объем заказа
}

export interface Product {
  id: string;
  name: string; // Название товара
  description: string; // Описание
  category: ProductCategory;
  source: ProductSource;
  sourceUrl: string; // Ссылка на товар
  imageUrl: string; // URL изображения
  metrics: ProductMetrics;
  tags: string[]; // Теги (тренд, вирусный, новинка и т.д.)
  createdAt: string; // Дата добавления
  updatedAt: string; // Дата обновления
}

// Hashtag Types для трендов
export type HashtagCategory = 'Развлечения' | 'Лайфстайл' | 'Спорт' | 'Новости' | 'Мода' | 'Технологии';
export type TrendDirection = 'up' | 'down' | 'stable';

export interface HashtagMetrics {
  postsCount: number; // Количество постов с хештегом
  rankChange: number; // Изменение позиции в рейтинге
  trendDirection: TrendDirection; // Направление тренда
  growthRate: number; // Темп роста (%)
  engagement: number; // Вовлеченность
  reach: number; // Охват
}

export interface Hashtag {
  id: string;
  rank: number; // Позиция в рейтинге
  hashtag: string; // Хештег (с #)
  category?: HashtagCategory; // Категория (опционально)
  metrics: HashtagMetrics;
  relatedCreators: string[]; // ID связанных креаторов
  trendData: number[]; // Данные для графика тренда (последние 7 дней)
  createdAt: string; // Когда хештег начал трендить
  updatedAt: string; // Последнее обновление
}

// === Presentation Types ===
export type PresentationCategory = 'Тренды' | 'Аналитика' | 'Рынок' | 'Конкуренты' | 'Стратегия';

export interface PresentationMetrics {
  downloads: number; // Количество скачиваний
  views: number; // Количество просмотров
  slides: number; // Количество слайдов
}

export interface Presentation {
  id: string;
  title: string; // Название презентации
  description: string; // Описание
  category: PresentationCategory;
  author: string; // Автор презентации
  metrics: PresentationMetrics;
  fileUrl: string; // Ссылка на файл для скачивания
  tags: string[]; // Теги
  createdAt: string; // Дата создания
  updatedAt: string; // Дата обновления
}

// === User Profile Types ===
export interface UserProfile {
  id: string;
  name: string;
  role: string; // Роль пользователя (инфлюенс маркетолог, SMM и т.д.)
  avatar?: string;
  favoriteCreators: string[]; // ID избранных блогеров
}

export interface Recommendation {
  id: string;
  type: 'creator' | 'trend' | 'content';
  title: string;
  description: string;
  creatorId?: string; // Для рекомендации блогера
  reason: string; // Причина рекомендации
  priority: 'high' | 'medium' | 'low';
  metrics?: {
    growthRate?: number; // Темп роста (%)
    engagement?: number; // Вовлечённость (%)
    potential?: number; // Потенциал (0-100)
  };
}

// === Campaign Types ===
export type CampaignStatus = 'active' | 'paused' | 'completed' | 'draft';
export type CampaignType = 'performance' | 'smm' | 'pr' | 'influencer' | 'commerce';

export interface CampaignMetrics {
  budget?: number; // Общий бюджет
  spent?: number; // Потрачено
  impressions?: number; // Показы
  clicks?: number; // Клики
  ctr?: number; // CTR (%)
  conversions?: number; // Конверсии
  cr?: number; // CR (%)
  cpa?: number; // CPA (cost per acquisition)
  kpiTarget: number; // Целевой KPI (%)
  kpiCurrent: number; // Текущий KPI (%)
  
  // SMM-specific metrics
  contentPlanCompleted?: number; // Выполнено постов по контент-плану
  contentPlanTotal?: number; // Всего постов в контент-плане
  avgEngagementRate?: number; // Средний ER (%)
  viralCoefficient?: number; // Коэффициент виральности
  costPerEngagement?: number; // Стоимость вовлечения
  reachTarget?: number; // Целевой охват
  reachCurrent?: number; // Текущий охват
  bestPostingTime?: string; // Лучшее время публикации
  postsPublished?: number; // Опубликовано постов
  totalReach?: number; // Общий охват
  totalEngagements?: number; // Общее вовлечение
  
  // Commerce-specific metrics
  revenue?: number; // Выручка
  orders?: number; // Количество заказов
  averageCheck?: number; // Средний чек
  conversion?: number; // Конверсия (%)
  margin?: number; // Маржа (%)
  roas?: number; // ROAS (return on ad spend)
  rating?: number; // Рейтинг товара
  reviewsCount?: number; // Количество отзывов
  returnRate?: number; // Процент возвратов
  adSpend?: number; // Расход на рекламу
  
  // Influencer-specific metrics
  cpm?: number; // Cost per mille (стоимость за 1000 показов)
  totalSpent?: number; // Общий расход
  roi?: number; // Return on investment
  affinityScore?: number; // Индекс соответствия аудитории (0-100)
  contentPublished?: number; // Опубликовано контента
  contentPlanned?: number; // Запланировано контента
  
  // PR-specific metrics
  mediaReach?: number; // Охват в СМИ
  miv?: number; // Media Impact Value (медийная ценность)
  publications?: number; // Количество публикаций
  backlinks?: number; // Обратные ссылки
  sentimentPositive?: number; // Позитивные упоминания (%)
  sentimentNeutral?: number; // Нейтральные упоминания (%)
  sentimentNegative?: number; // Негативные упоминания (%)
  growthRate?: number; // Темп роста упоминаемости (%)
  topMediaOutlets?: number; // Количество топовых СМИ
}

export interface Campaign {
  id: string;
  name: string; // Название кампании
  type: CampaignType;
  status: CampaignStatus;
  startDate: string; // Дата старта
  endDate: string; // Дата окончания
  metrics: CampaignMetrics;
  linkedItemId?: string; // ID связанной идеи/поста (опционально)
  description?: string; // Описание кампании
}


