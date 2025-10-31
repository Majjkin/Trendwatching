import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Tag, Filter, Search, Edit } from 'lucide-react';
import { useBookmarks, type Bookmark as BookmarkType } from './BookmarkButton';
import { TagsInput } from '@/components/tags/TagsInput';
import { Card } from '@/components/cards/Card';
import { NewsCard } from '@/components/news/NewsCard';
import { HashtagTrendCard } from '@/components/hashtags/HashtagTrendCard';
import { ProductCard } from '@/components/products/ProductCard';
import { dataClient } from '@/lib/dataClient';
import type { Item, Hashtag, NewsItem, Product } from '@/types';

export function BookmarksPage() {
  const { bookmarks, updateBookmark, removeBookmark } = useBookmarks();
  const [items, setItems] = useState<Item[]>([]);
  const [hashtags, setHashtags] = useState<Hashtag[]>([]);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedType, setSelectedType] = useState<'all' | 'post' | 'news' | 'trend' | 'product'>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingBookmarkId, setEditingBookmarkId] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [itemsData, hashtagsData, newsData, productsData] = await Promise.all([
          dataClient.getItems(),
          dataClient.getHashtags(),
          dataClient.getNewsItems(),
          dataClient.getProducts(),
        ]);
        setItems(itemsData);
        setHashtags(hashtagsData);
        setNewsItems(newsData);
        setProducts(productsData);
      } catch (error) {
        console.error('Failed to load data:', error);
      }
    }
    loadData();
  }, []);

  // Получаем все теги из избранного
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    bookmarks.forEach(b => {
      if (b.tags) {
        b.tags.forEach(tag => tagsSet.add(tag));
      }
    });
    return Array.from(tagsSet).sort();
  }, [bookmarks]);

  // Фильтруем избранное
  const filteredBookmarks = useMemo(() => {
    let filtered = [...bookmarks];

    // Фильтр по типу
    if (selectedType !== 'all') {
      filtered = filtered.filter(b => b.type === selectedType);
    }

    // Фильтр по тегам
    if (selectedTags.length > 0) {
      filtered = filtered.filter(b => 
        b.tags && selectedTags.some(tag => b.tags!.includes(tag))
      );
    }

    // Поиск
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(b =>
        b.title.toLowerCase().includes(query) ||
        b.category?.toLowerCase().includes(query) ||
        b.notes?.toLowerCase().includes(query)
      );
    }

    return filtered.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [bookmarks, selectedType, selectedTags, searchQuery]);

  // Получаем данные для отображения
  const getBookmarkData = (bookmark: BookmarkType) => {
    switch (bookmark.type) {
      case 'post':
        return items.find(i => i.id === bookmark.itemId);
      case 'news':
        return newsItems.find(n => n.id === bookmark.itemId);
      case 'trend':
        return hashtags.find(h => h.id === bookmark.itemId);
      case 'product':
        return products.find(p => p.id === bookmark.itemId);
      default:
        return null;
    }
  };

  const stats = useMemo(() => {
    return {
      total: bookmarks.length,
      posts: bookmarks.filter(b => b.type === 'post').length,
      news: bookmarks.filter(b => b.type === 'news').length,
      trends: bookmarks.filter(b => b.type === 'trend').length,
      products: bookmarks.filter(b => b.type === 'product').length,
    };
  }, [bookmarks]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-3xl font-bold text-tiktok-gray-900">🔖 Избранное</h1>
          <p className="text-sm text-tiktok-gray-500 mt-2">
            Сохраненный контент, тренды и товары
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="card p-4">
          <div className="text-2xl font-bold text-tiktok-gray-900">{stats.total}</div>
          <div className="text-sm text-tiktok-gray-600">Всего</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-blue-600">{stats.posts}</div>
          <div className="text-sm text-tiktok-gray-600">Постов</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-green-600">{stats.news}</div>
          <div className="text-sm text-tiktok-gray-600">Новостей</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-purple-600">{stats.trends}</div>
          <div className="text-sm text-tiktok-gray-600">Трендов</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-orange-600">{stats.products}</div>
          <div className="text-sm text-tiktok-gray-600">Товаров</div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-6 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-tiktok-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск в избранном..."
            className="input pl-11 w-full"
          />
        </div>

        {/* Type Filter */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium text-tiktok-gray-600">Тип:</span>
          {(['all', 'post', 'news', 'trend', 'product'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                selectedType === type
                  ? 'bg-tiktok-red text-white'
                  : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
              }`}
            >
              {type === 'all' ? 'Все' : type === 'post' ? 'Посты' : type === 'news' ? 'Новости' : type === 'trend' ? 'Тренды' : 'Товары'}
            </button>
          ))}
        </div>

        {/* Tags Filter */}
        {allTags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="w-4 h-4 text-tiktok-gray-600" />
            <span className="text-sm font-medium text-tiktok-gray-600">Теги:</span>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSelectedTags(prev =>
                    prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
                  );
                }}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-tiktok-red text-white'
                    : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bookmarks List */}
      {filteredBookmarks.length > 0 ? (
        <div className="space-y-4">
          {filteredBookmarks.map((bookmark) => {
            const data = getBookmarkData(bookmark);
            if (!data) return null;

            return (
              <div key={bookmark.id} className="relative group">
                {/* Edit Tags Button */}
                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setEditingBookmarkId(bookmark.id)}
                    className="p-2 bg-white rounded-lg shadow-md hover:bg-tiktok-gray-50 text-tiktok-gray-600 hover:text-tiktok-red transition-colors"
                    title="Редактировать теги"
                  >
                    <Tag className="w-4 h-4" />
                  </button>
                </div>

                {/* Tags Display */}
                {bookmark.tags && bookmark.tags.length > 0 && (
                  <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-1">
                    {bookmark.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-tiktok-red/90 text-white text-xs rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {bookmark.type === 'post' && (
                  <Card item={data as Item} showActions={true} />
                )}
                {bookmark.type === 'news' && (
                  <NewsCard item={data as NewsItem} />
                )}
                {bookmark.type === 'trend' && (
                  <HashtagTrendCard hashtag={data as Hashtag} />
                )}
                {bookmark.type === 'product' && (
                  <ProductCard product={data as Product} />
                )}

                {/* Edit Tags Modal */}
                {editingBookmarkId === bookmark.id && (
                  <EditTagsModal
                    bookmark={bookmark}
                    allTags={allTags}
                    onSave={(tags) => {
                      updateBookmark(bookmark.itemId, { tags });
                      setEditingBookmarkId(null);
                    }}
                    onClose={() => setEditingBookmarkId(null)}
                  />
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <Bookmark className="w-16 h-16 text-tiktok-gray-300 mx-auto mb-4" />
          <p className="text-tiktok-gray-500 text-lg">
            {searchQuery || selectedType !== 'all' || selectedTags.length > 0
              ? 'Ничего не найдено. Попробуйте изменить фильтры.'
              : 'У вас пока нет избранного. Добавьте контент в избранное, нажав на иконку закладки.'}
          </p>
        </div>
      )}
    </motion.div>
  );
}

interface EditTagsModalProps {
  bookmark: BookmarkType;
  allTags: string[];
  onSave: (tags: string[]) => void;
  onClose: () => void;
}

function EditTagsModal({ bookmark, allTags, onSave, onClose }: EditTagsModalProps) {
  const [tags, setTags] = useState<string[]>(bookmark.tags || []);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card max-w-md w-full"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-tiktok-gray-900">Редактировать теги</h3>
          <button
            onClick={onClose}
            className="text-tiktok-gray-400 hover:text-tiktok-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-tiktok-gray-700 mb-2">
              Теги для "{bookmark.title}"
            </label>
            <TagsInput
              tags={tags}
              onChange={setTags}
              suggestions={allTags}
              placeholder="Добавить тег..."
            />
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-tiktok-gray-200">
            <button onClick={onClose} className="btn-secondary flex-1">
              Отмена
            </button>
            <button onClick={() => onSave(tags)} className="btn-primary flex-1">
              Сохранить
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

