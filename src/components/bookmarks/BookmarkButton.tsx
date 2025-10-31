import { useState, useEffect } from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { showToast } from '@/components/layout/Toast';
import type { Item, Hashtag, NewsItem, Product } from '@/types';

export type BookmarkItem = Item | Hashtag | NewsItem | Product;
export type BookmarkType = 'post' | 'news' | 'trend' | 'product';

const STORAGE_KEY = 'bookmarks';

export interface Bookmark {
  id: string;
  itemId: string;
  type: BookmarkType;
  title: string;
  url?: string;
  category?: string;
  createdAt: string;
  tags?: string[];
  notes?: string;
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setBookmarks(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load bookmarks:', error);
    }
  }, []);

  const isBookmarked = (itemId: string): boolean => {
    return bookmarks.some(b => b.itemId === itemId);
  };

  const addBookmark = (item: BookmarkItem, type: BookmarkType) => {
    if (isBookmarked(item.id)) {
      showToast('Уже в избранном', 'success');
      return;
    }

    const bookmark: Bookmark = {
      id: `bookmark_${Date.now()}`,
      itemId: item.id,
      type,
      title: 'title' in item ? item.title : 'hashtag' in item ? item.hashtag : 'name' in item ? item.name : item.id,
      url: 'url' in item ? item.url : undefined,
      category: 'category' in item ? item.category : undefined,
      createdAt: new Date().toISOString(),
    };

    const updated = [bookmark, ...bookmarks];
    setBookmarks(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    showToast('Добавлено в избранное', 'success');
  };

  const removeBookmark = (itemId: string) => {
    const updated = bookmarks.filter(b => b.itemId !== itemId);
    setBookmarks(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    showToast('Удалено из избранного', 'success');
  };

  const toggleBookmark = (item: BookmarkItem, type: BookmarkType) => {
    if (isBookmarked(item.id)) {
      removeBookmark(item.id);
    } else {
      addBookmark(item, type);
    }
  };

  const updateBookmark = (itemId: string, updates: Partial<Bookmark>) => {
    const updated = bookmarks.map(b => 
      b.itemId === itemId ? { ...b, ...updates } : b
    );
    setBookmarks(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return {
    bookmarks,
    isBookmarked,
    addBookmark,
    removeBookmark,
    toggleBookmark,
    updateBookmark,
  };
}

interface BookmarkButtonProps {
  item: BookmarkItem;
  type: BookmarkType;
  size?: 'sm' | 'md';
}

export function BookmarkButton({ item, type, size = 'md' }: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const isActive = isBookmarked(item.id);

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
  };

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleBookmark(item, type);
      }}
      className={`p-1.5 rounded-lg transition-colors ${
        isActive
          ? 'bg-tiktok-red/10 text-tiktok-red hover:bg-tiktok-red/20'
          : 'bg-tiktok-gray-100 text-tiktok-gray-600 hover:bg-tiktok-gray-200'
      }`}
      title={isActive ? 'Удалить из избранного' : 'Добавить в избранное'}
    >
      {isActive ? (
        <BookmarkCheck className={sizeClasses[size]} />
      ) : (
        <Bookmark className={sizeClasses[size]} />
      )}
    </button>
  );
}

