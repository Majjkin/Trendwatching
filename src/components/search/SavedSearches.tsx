import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, BookmarkCheck, X, Search, Bell, Trash2, Play } from 'lucide-react';
import { showToast } from '@/components/layout/Toast';

export interface SavedSearch {
  id: string;
  name: string;
  query: string;
  filters: {
    categories?: string[];
    platform?: string;
    period?: string;
    sentiment?: string;
  };
  createdAt: string;
  lastUsed?: string;
  alertsEnabled?: boolean;
}

const STORAGE_KEY = 'savedSearches';

export function useSavedSearches() {
  const [searches, setSearches] = useState<SavedSearch[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSearches(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load saved searches:', error);
    }
  }, []);

  const saveSearch = (search: Omit<SavedSearch, 'id' | 'createdAt'>) => {
    const newSearch: SavedSearch = {
      ...search,
      id: `search_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [newSearch, ...searches];
    setSearches(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    showToast('Поиск сохранен!', 'success');
    return newSearch;
  };

  const deleteSearch = (id: string) => {
    const updated = searches.filter(s => s.id !== id);
    setSearches(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    showToast('Поиск удален', 'success');
  };

  const updateSearch = (id: string, updates: Partial<SavedSearch>) => {
    const updated = searches.map(s => 
      s.id === id ? { ...s, ...updates, lastUsed: new Date().toISOString() } : s
    );
    setSearches(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return {
    searches,
    saveSearch,
    deleteSearch,
    updateSearch,
  };
}

interface SaveSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, alertsEnabled: boolean) => void;
  currentQuery: string;
  currentFilters: SavedSearch['filters'];
}

export function SaveSearchModal({ isOpen, onClose, onSave, currentQuery, currentFilters }: SaveSearchModalProps) {
  const [name, setName] = useState('');
  const [alertsEnabled, setAlertsEnabled] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName('');
      setAlertsEnabled(false);
    }
  }, [isOpen]);

  const handleSave = () => {
    if (!name.trim()) {
      showToast('Введите название поиска', 'error');
      return;
    }
    onSave(name.trim(), alertsEnabled);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card max-w-md w-full"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-tiktok-gray-900">Сохранить поиск</h3>
          <button
            onClick={onClose}
            className="text-tiktok-gray-400 hover:text-tiktok-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-tiktok-gray-700 mb-2">
              Название поиска
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например: Вирусные посты за неделю"
              className="input w-full"
              autoFocus
            />
          </div>

          <div className="p-3 bg-tiktok-gray-50 rounded-lg">
            <div className="text-xs text-tiktok-gray-600 mb-1">Поисковый запрос:</div>
            <div className="text-sm text-tiktok-gray-900 font-medium">
              {currentQuery || '(пусто)'}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="alerts"
              checked={alertsEnabled}
              onChange={(e) => setAlertsEnabled(e.target.checked)}
              className="w-4 h-4 text-tiktok-red rounded focus:ring-tiktok-red"
            />
            <label htmlFor="alerts" className="text-sm text-tiktok-gray-700 flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Уведомлять о новых результатах
            </label>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-tiktok-gray-200">
            <button onClick={onClose} className="btn-secondary flex-1">
              Отмена
            </button>
            <button onClick={handleSave} className="btn-primary flex-1">
              Сохранить
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface SavedSearchesListProps {
  onLoadSearch: (search: SavedSearch) => void;
}

export function SavedSearchesList({ onLoadSearch }: SavedSearchesListProps) {
  const { searches, deleteSearch, updateSearch } = useSavedSearches();
  const [isOpen, setIsOpen] = useState(false);

  const handleLoad = (search: SavedSearch) => {
    updateSearch(search.id, {});
    onLoadSearch(search);
    setIsOpen(false);
  };

  if (searches.length === 0) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-tiktok-gray-100 hover:bg-tiktok-gray-200 text-tiktok-gray-700 transition-colors"
      >
        <Bookmark className="w-4 h-4" />
        Сохраненные поиски ({searches.length})
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-tiktok-gray-200 z-50 max-h-96 overflow-y-auto"
          >
            <div className="p-4 space-y-2">
              {searches.map((search) => (
                <div
                  key={search.id}
                  className="flex items-center gap-2 p-2 hover:bg-tiktok-gray-50 rounded-lg group"
                >
                  <button
                    onClick={() => handleLoad(search)}
                    className="flex-1 text-left text-sm text-tiktok-gray-700 hover:text-tiktok-red transition-colors"
                  >
                    <div className="font-medium">{search.name}</div>
                    {search.query && (
                      <div className="text-xs text-tiktok-gray-500 truncate">{search.query}</div>
                    )}
                  </button>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {search.alertsEnabled && (
                      <span title="Уведомления включены">
                        <Bell className="w-4 h-4 text-yellow-600" />
                      </span>
                    )}
                    <button
                      onClick={() => deleteSearch(search.id)}
                      className="p-1 hover:bg-red-50 rounded text-red-600"
                      title="Удалить"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

