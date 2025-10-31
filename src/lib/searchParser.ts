// Парсинг естественного языка запросов
export interface ParsedQuery {
  query: string;
  category?: string;
  platform?: string[];
  period?: string;
  metric?: 'engagement' | 'views' | 'shares' | 'trend';
  filters?: {
    trendScore?: { min?: number; max?: number };
    viral?: boolean;
    emerging?: boolean;
  };
}

export interface ClarificationNeeded {
  needsPlatform: boolean;
  needsPeriod: boolean;
  needsMetric: boolean;
}

const CATEGORY_KEYWORDS: Record<string, string> = {
  fashion: 'Fashion',
  electronics: 'Electronics',
  beauty: 'Beauty',
  home: 'Home',
  food: 'Food',
  kids: 'Kids',
  sports: 'Sports',
  travel: 'Travel',
  health: 'Health',
  ecom: 'Ecom',
};

const PLATFORM_KEYWORDS: Record<string, string[]> = {
  tiktok: ['TT'],
  vk: ['VK'],
  instagram: ['IG'],
  telegram: ['TG'],
  youtube: ['YT'],
  news: ['NEWS'],
};

const PERIOD_KEYWORDS: Record<string, string> = {
  '24 часа': '1day',
  '1 день': '1day',
  'сутки': '1day',
  'неделю': '7days',
  '7 дней': '7days',
  'месяц': '30days',
  '30 дней': '30days',
  '3 месяца': '90days',
  '90 дней': '90days',
};

export function parseNaturalLanguage(query: string): ParsedQuery {
  const parsed: ParsedQuery = { query: query.trim() };
  const lowerQuery = query.toLowerCase();

  // Определяем категорию
  for (const [keyword, category] of Object.entries(CATEGORY_KEYWORDS)) {
    if (lowerQuery.includes(keyword)) {
      parsed.category = category;
      break;
    }
  }

  // Определяем платформы
  const platforms: string[] = [];
  for (const [keyword, platformCodes] of Object.entries(PLATFORM_KEYWORDS)) {
    if (lowerQuery.includes(keyword)) {
      platforms.push(...platformCodes);
    }
  }
  if (platforms.length > 0) {
    parsed.platform = platforms;
  }

  // Определяем период
  for (const [keyword, period] of Object.entries(PERIOD_KEYWORDS)) {
    if (lowerQuery.includes(keyword)) {
      parsed.period = period;
      break;
    }
  }

  // Определяем метрику
  if (lowerQuery.includes('engagement') || lowerQuery.includes('вовлеченность') || lowerQuery.includes('ctr')) {
    parsed.metric = 'engagement';
  } else if (lowerQuery.includes('просмотры') || lowerQuery.includes('views') || lowerQuery.includes('views')) {
    parsed.metric = 'views';
  } else if (lowerQuery.includes('shares') || lowerQuery.includes('shares') || lowerQuery.includes('репосты')) {
    parsed.metric = 'shares';
  } else if (lowerQuery.includes('тренд') || lowerQuery.includes('trend') || lowerQuery.includes('score')) {
    parsed.metric = 'trend';
  }

  // Определяем специальные термины
  if (lowerQuery.includes('viral') || lowerQuery.includes('вирусный')) {
    parsed.filters = {
      ...parsed.filters,
      viral: true,
      trendScore: { min: 80 },
    };
  }
  if (lowerQuery.includes('emerging') || lowerQuery.includes('зарождающийся')) {
    parsed.filters = {
      ...parsed.filters,
      emerging: true,
      trendScore: { min: 50, max: 70 },
    };
  }

  // Если в запросе есть слова "работают", "лучший", "топ" - скорее всего нужна метрика
  if ((lowerQuery.includes('работают') || lowerQuery.includes('лучший') || lowerQuery.includes('топ')) && !parsed.metric) {
    parsed.metric = 'engagement'; // По умолчанию engagement
  }

  return parsed;
}

export function needsClarification(parsed: ParsedQuery): ClarificationNeeded {
  return {
    needsPlatform: !parsed.platform || parsed.platform.length === 0,
    needsPeriod: !parsed.period,
    needsMetric: !parsed.metric && (
      parsed.query.toLowerCase().includes('работают') ||
      parsed.query.toLowerCase().includes('лучший') ||
      parsed.query.toLowerCase().includes('какие')
    ),
  };
}

export function getTopRecommendationExplanation(item: any, metric: string): string {
  if (metric === 'engagement') {
    const engagementRate = item.metrics.views > 0 
      ? ((item.metrics.reactions_total / item.metrics.views) * 100).toFixed(1)
      : '0';
    return `Engagement rate ${engagementRate}% - показывает высокую вовлеченность аудитории`;
  }
  if (metric === 'views') {
    return `${item.metrics.views.toLocaleString()} просмотров - один из самых популярных постов`;
  }
  if (metric === 'trend') {
    return `Trend Score ${item.metrics.trend_score.toFixed(1)} - находится в стадии активного роста`;
  }
  return `Этот пост показывает отличные результаты по выбранным критериям`;
}

