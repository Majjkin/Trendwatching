import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, CheckCircle, AlertCircle, FileText } from 'lucide-react';
import type { NewsItem, NewsStatus, NewsCategory, NewsSentiment } from '@/types';
import { dataClient } from '@/lib/dataClient';
import { NewsCard } from '@/components/news/NewsCard';
import { formatDate } from '@/lib/utils';
import { useFiltersStore } from '@/store/useFiltersStore';
import { CompetitorAnalyticsSummary } from '@/components/analytics/CompetitorAnalyticsSummary';

type FilterStatus = 'all' | NewsStatus;
type FilterCategory = 'all' | NewsCategory;

export function CompetitorsPage() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterCategory, setFilterCategory] = useState<FilterCategory>('all');
  const { selectedSentiment } = useFiltersStore(); // Используем глобальный фильтр тональности из Header
  const [editingItem, setEditingItem] = useState<NewsItem | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const items = await dataClient.getNewsItems();
        setNewsItems(items);
      } catch (error) {
        console.error('Failed to load news:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayItems = newsItems.filter(item => item.detectedAt.startsWith(today));

  const stats = useMemo(() => {
    return {
      total: newsItems.length,
      today: todayItems.length,
      relevant: newsItems.filter(item => item.relevanceScore >= 70).length,
      pending: newsItems.filter(item => item.status === 'pending').length,
      approved: newsItems.filter(item => item.status === 'approved').length,
      published: newsItems.filter(item => item.status === 'published').length,
    };
  }, [newsItems, todayItems]);

  const filteredItems = useMemo(() => {
    let filtered = newsItems;

    if (filterStatus !== 'all') {
      filtered = filtered.filter(item => item.status === filterStatus);
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(item => item.category === filterCategory);
    }

    if (selectedSentiment !== 'ALL') {
      filtered = filtered.filter(item => item.sentiment === selectedSentiment);
    }

    // Sort by relevance score and date
    return filtered.sort((a, b) => {
      if (a.status === 'pending' && b.status !== 'pending') return -1;
      if (a.status !== 'pending' && b.status === 'pending') return 1;
      return b.relevanceScore - a.relevanceScore;
    });
  }, [newsItems, filterStatus, filterCategory, selectedSentiment]);

  const handleApprove = (id: string) => {
    setNewsItems(items =>
      items.map(item =>
        item.id === id
          ? {
              ...item,
              status: 'approved' as NewsStatus,
              reviewedBy: 'Мария',
              reviewedAt: new Date().toISOString(),
            }
          : item
      )
    );
  };

  const handleReject = (id: string) => {
    setNewsItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, status: 'rejected' as NewsStatus }
          : item
      )
    );
  };

  const handleEdit = (item: NewsItem) => {
    setEditingItem(item);
  };

  const handleSaveEdit = (editedSummary: string) => {
    if (!editingItem) return;
    setNewsItems(items =>
      items.map(item =>
        item.id === editingItem.id
          ? { ...item, editedSummary, status: 'approved' as NewsStatus }
          : item
      )
    );
    setEditingItem(null);
  };

  const pendingItems = filteredItems.filter(item => item.status === 'pending');
  const relevantItems = filteredItems.filter(
    item => item.status === 'approved' || item.status === 'published'
  );
  const otherItems = filteredItems.filter(
    item => item.status !== 'pending' && item.status !== 'approved' && item.status !== 'published'
  );

  // Mock data for competitor analytics
  const competitorAnalytics = {
    shareOfVoice: 34,
    shareOfVoiceChange: 5.2,
    totalMentions: 2847,
    mentionsChange: 12.4,
    sentimentPositive: 62,
    sentimentNeutral: 28,
    sentimentNegative: 10,
    sentimentDelta: 8,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-tiktok-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-tiktok-gray-600">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-3xl font-bold text-tiktok-gray-900">📰 Конкуренты</h1>
          <p className="text-sm text-tiktok-gray-500 mt-2">Автоматический сбор и обработка новостей конкурентов</p>
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <RefreshCw className="w-5 h-5" />
          Обновить
        </button>
      </div>

      {/* Competitor Analytics */}
      <CompetitorAnalyticsSummary data={competitorAnalytics} />

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        <div className="card p-6">
          <div className="text-2xl font-bold text-tiktok-gray-900">{stats.total}</div>
          <div className="text-sm text-tiktok-gray-600">Всего новостей</div>
        </div>
        <div className="card p-6">
          <div className="text-2xl font-bold text-yellow-600">{stats.today}</div>
          <div className="text-sm text-tiktok-gray-600">Сегодня</div>
        </div>
        <div className="card p-6">
          <div className="text-2xl font-bold text-green-600">{stats.relevant}</div>
          <div className="text-sm text-tiktok-gray-600">Релевантных</div>
        </div>
        <div className="card p-6 border-l-4 border-l-yellow-500">
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          <div className="text-sm text-tiktok-gray-600">Требуют проверки</div>
        </div>
        <div className="card p-6 border-l-4 border-l-green-500">
          <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
          <div className="text-sm text-tiktok-gray-600">Одобрено</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-8 space-y-5">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-tiktok-gray-600">Статус:</span>
            <div className="flex gap-2">
              {(['all', 'pending', 'approved', 'rejected', 'published'] as FilterStatus[]).map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === status
                      ? 'bg-tiktok-red text-white'
                      : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                  }`}
                >
                  {status === 'all' ? 'Все' : status === 'pending' ? 'Требуют проверки' : status === 'approved' ? 'Одобрено' : status === 'rejected' ? 'Пропущено' : 'Опубликовано'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-tiktok-gray-600">Категория:</span>
            <div className="flex gap-2">
              {(['all', 'product_announce', 'promotion', 'feature', 'partnership', 'other'] as FilterCategory[]).map((category) => (
                <button
                  key={category}
                  onClick={() => setFilterCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    filterCategory === category
                      ? 'bg-tiktok-red text-white'
                      : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                  }`}
                >
                  {category === 'all' ? 'Все' : category === 'product_announce' ? 'Анонсы' : category === 'promotion' ? 'Акции' : category === 'feature' ? 'Фичи' : category === 'partnership' ? 'Партнерства' : 'Другое'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pending Items */}
      {pendingItems.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-yellow-600" />
            <h2 className="text-xl font-bold text-tiktok-gray-900">
              ⚠️ Требуют проверки ({pendingItems.length})
            </h2>
          </div>
          <div className="space-y-4">
            {pendingItems.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                onApprove={() => handleApprove(item.id)}
                onReject={() => handleReject(item.id)}
                onEdit={() => handleEdit(item)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Relevant Items */}
      {relevantItems.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h2 className="text-xl font-bold text-tiktok-gray-900">
              ⭐ Релевантные ({relevantItems.length})
            </h2>
          </div>
          <div className="space-y-4">
            {relevantItems.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                onEdit={() => handleEdit(item)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Other Items */}
      {otherItems.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-tiktok-gray-900 mb-4">
            📋 Все новости ({otherItems.length})
          </h2>
          <div className="space-y-4">
            {otherItems.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                onEdit={() => handleEdit(item)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingItem && (
        <EditNewsModal
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onSave={handleSaveEdit}
        />
      )}
    </motion.div>
  );
}

// Edit Modal Component
function EditNewsModal({
  item,
  onClose,
  onSave,
}: {
  item: NewsItem;
  onClose: () => void;
  onSave: (summary: string) => void;
}) {
  const [editedSummary, setEditedSummary] = useState(item.editedSummary || item.autoSummary);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-tiktok-gray-900">Редактирование новости</h3>
          <button
            onClick={onClose}
            className="text-tiktok-gray-400 hover:text-tiktok-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <div className="text-sm text-tiktok-gray-600 mb-2">
              <strong>Источник:</strong> {item.source} • {item.sourceUrl}
            </div>
            <a
              href={item.originalLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-tiktok-red hover:underline"
            >
              🔗 Оригинал
            </a>
          </div>

          <div>
            <label className="block text-sm font-medium text-tiktok-gray-700 mb-2">
              Саммари (2-3 предложения на русском):
            </label>
            <textarea
              value={editedSummary}
              onChange={(e) => setEditedSummary(e.target.value)}
              className="w-full h-32 p-3 border border-tiktok-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-tiktok-red focus:border-transparent"
              placeholder="Введите краткое описание новости..."
            />
          </div>

          <div className="p-3 bg-tiktok-gray-50 rounded-lg">
            <div className="text-xs text-tiktok-gray-600 mb-1">Оригинальный текст (для справки):</div>
            <div className="text-sm text-tiktok-gray-700 whitespace-pre-wrap">{item.originalText}</div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-tiktok-gray-200">
            <button onClick={onClose} className="btn-secondary">
              Отмена
            </button>
            <button
              onClick={() => onSave(editedSummary)}
              className="btn-primary"
            >
              Сохранить
            </button>
            <button
              onClick={() => onSave(editedSummary)}
              className="btn-primary flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Одобрить и опубликовать
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

