import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SearchBar } from '@/components/filters/SearchBar';
import { 
  Sparkles, 
  Search, 
  TrendingUp, 
  Calendar, 
  Copy, 
  Edit, 
  Trash2, 
  Eye,
  Filter,
  Download,
  FileText,
  Image as ImageIcon,
  Video,
  Star,
  BookOpen
} from 'lucide-react';
import { showToast } from '@/components/layout/Toast';

// Типы для промптов (временно здесь, потом можно вынести в types/index.ts)
export interface Prompt {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  format: 'image' | 'video' | 'text';
  usageCount: number;
  performance?: {
    ctr: number;
    improvement: number; // процент улучшения
  };
  createdAt: string;
  previewImage?: string;
}

// Моковые данные для демонстрации
const mockPrompts: Prompt[] = [
  {
    id: '1',
    title: 'Динамичный контент для TikTok',
    content: 'Создай похожий контент на тему "Укороченные носки и кружева". Основные элементы:\n- Категория: Fashion\n- Стиль: динамичный TikTok\n- Tone of voice: дружелюбный, вовлекающий',
    category: 'Fashion',
    tags: ['fashion', 'tiktok', 'тренды'],
    format: 'video',
    usageCount: 5,
    performance: { ctr: 8.5, improvement: 230 },
    createdAt: '2025-10-25',
  },
  {
    id: '2',
    title: 'Визуальный пост для Instagram',
    content: 'Создай контент на основе идеи "Мягкий свет, макро кружева". Визуальные приемы:\n- Мягкий свет\n- Макро кружева\n- Лёгкая зернистость',
    category: 'Beauty',
    tags: ['beauty', 'instagram', 'визуал'],
    format: 'image',
    usageCount: 12,
    performance: { ctr: 12.3, improvement: 180 },
    createdAt: '2025-10-20',
  },
  {
    id: '3',
    title: 'Информативный пост для Telegram',
    content: 'Создай информативный контент о трендах в fashion индустрии. Стиль: деловой, информативный.',
    category: 'Fashion',
    tags: ['fashion', 'telegram', 'новости'],
    format: 'text',
    usageCount: 3,
    createdAt: '2025-10-28',
  },
];

const categories = ['Все', 'Fashion', 'Beauty', 'Lifestyle', 'Tech'];
const formats = [
  { value: 'all', label: 'Все', icon: FileText },
  { value: 'image', label: 'Изображения', icon: ImageIcon },
  { value: 'video', label: 'Видео', icon: Video },
  { value: 'text', label: 'Текст', icon: FileText },
];
const sortOptions = [
  { value: 'date', label: 'По дате', icon: Calendar },
  { value: 'usage', label: 'По использованию', icon: TrendingUp },
  { value: 'performance', label: 'По эффективности', icon: Star },
];

export function PromptsBankPage() {
  const [prompts] = useState<Prompt[]>(mockPrompts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('date');

  const filteredAndSortedPrompts = useMemo(() => {
    let filtered = [...prompts];

    // Поиск
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.content.toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Фильтр по категории
    if (selectedCategory !== 'Все') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Фильтр по формату
    if (selectedFormat !== 'all') {
      filtered = filtered.filter((p) => p.format === selectedFormat);
    }

    // Сортировка
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'usage':
          return b.usageCount - a.usageCount;
        case 'performance':
          return (b.performance?.ctr || 0) - (a.performance?.ctr || 0);
        case 'date':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    return filtered;
  }, [prompts, searchQuery, selectedCategory, selectedFormat, sortBy]);

  const handleCopy = (prompt: Prompt) => {
    navigator.clipboard.writeText(prompt.content);
    showToast('Промпт скопирован в буфер обмена!', 'success');
  };

  const handleUse = (prompt: Prompt) => {
    // Переход в генератор с предзаполненным промптом
    showToast(`Промпт "${prompt.title}" загружен в генератор`, 'success');
    // В реальном приложении здесь будет навигация: navigate(`/generator?prompt=${prompt.id}`)
  };

  const handleEdit = (prompt: Prompt) => {
    showToast(`Редактирование промпта "${prompt.title}"`, 'success');
  };

  const handleDelete = (prompt: Prompt) => {
    showToast(`Промпт "${prompt.title}" удалён`, 'success');
  };

  const handleExport = () => {
    showToast('Экспорт промптов...', 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1600px] mx-auto px-8 py-6 space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-md">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-tiktok-gray-900">Банк промптов</h1>
            <p className="text-sm text-tiktok-gray-600 mt-1">
              Сохранённые промпты для генерации контента • {prompts.length} промптов
            </p>
          </div>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-tiktok-gray-100 hover:bg-tiktok-gray-200 text-tiktok-gray-700 rounded-lg transition-colors"
        >
          <Download className="w-4 h-4" />
          Экспорт
        </button>
      </div>

      {/* Filters */}
      <div className="card p-8 space-y-5">
        {/* Search */}
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Поиск по названию, содержанию, тегам..."
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-sm text-tiktok-gray-600 font-medium">Категория:</span>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-tiktok-red text-white'
                    : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Format Filter */}
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-sm text-tiktok-gray-600 font-medium">Формат:</span>
          <div className="flex gap-2 flex-wrap">
            {formats.map((format) => {
              const Icon = format.icon;
              return (
                <button
                  key={format.value}
                  onClick={() => setSelectedFormat(format.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    selectedFormat === format.value
                      ? 'bg-tiktok-red text-white'
                      : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {format.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-sm text-tiktok-gray-600 font-medium">Сортировка:</span>
          <div className="flex gap-2 flex-wrap">
            {sortOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  onClick={() => setSortBy(option.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    sortBy === option.value
                      ? 'bg-tiktok-red text-white'
                      : 'bg-tiktok-gray-100 text-tiktok-gray-700 hover:bg-tiktok-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="text-2xl font-bold text-tiktok-gray-900">{prompts.length}</div>
          <div className="text-sm text-tiktok-gray-600">Всего промптов</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-green-600">
            {prompts.reduce((sum, p) => sum + p.usageCount, 0)}
          </div>
          <div className="text-sm text-tiktok-gray-600">Использований</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-purple-600">
            {prompts.filter((p) => p.performance).length}
          </div>
          <div className="text-sm text-tiktok-gray-600">С метриками</div>
        </div>
        <div className="card p-4">
          <div className="text-2xl font-bold text-orange-600">
            {Math.round(
              prompts
                .filter((p) => p.performance)
                .reduce((sum, p) => sum + (p.performance?.improvement || 0), 0) /
                prompts.filter((p) => p.performance).length || 0
            )}%
          </div>
          <div className="text-sm text-tiktok-gray-600">Средний рост CTR</div>
        </div>
      </div>

      {/* Prompts Grid */}
      {filteredAndSortedPrompts.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredAndSortedPrompts.map((prompt) => (
            <motion.div
              key={prompt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6 hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-tiktok-gray-900">{prompt.title}</h3>
                    {prompt.format === 'image' && (
                      <ImageIcon className="w-4 h-4 text-blue-500" />
                    )}
                    {prompt.format === 'video' && (
                      <Video className="w-4 h-4 text-red-500" />
                    )}
                    {prompt.format === 'text' && (
                      <FileText className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-tiktok-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(prompt.createdAt).toLocaleDateString('ru-RU')}
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      Использовано {prompt.usageCount} раз
                    </span>
                  </div>
                </div>
              </div>

              {/* Content Preview */}
              <div className="mb-4">
                <p className="text-sm text-tiktok-gray-700 line-clamp-3">{prompt.content}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {prompt.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-tiktok-gray-100 text-tiktok-gray-700 text-xs rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Performance */}
              {prompt.performance && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-green-700">CTR: {prompt.performance.ctr}%</span>
                    <span className="text-sm font-bold text-green-600">
                      +{prompt.performance.improvement}% улучшение
                    </span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center gap-2 pt-4 border-t border-tiktok-gray-200">
                <button
                  onClick={() => handleUse(prompt)}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Использовать
                </button>
                <button
                  onClick={() => handleCopy(prompt)}
                  className="px-3 py-2 bg-tiktok-gray-100 hover:bg-tiktok-gray-200 text-tiktok-gray-700 rounded-lg transition-colors"
                  title="Копировать"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleEdit(prompt)}
                  className="px-3 py-2 bg-tiktok-gray-100 hover:bg-tiktok-gray-200 text-tiktok-gray-700 rounded-lg transition-colors"
                  title="Редактировать"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(prompt)}
                  className="px-3 py-2 bg-tiktok-gray-100 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                  title="Удалить"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <BookOpen className="w-16 h-16 text-tiktok-gray-300 mx-auto mb-4" />
          <p className="text-tiktok-gray-500 text-lg">
            {searchQuery || selectedCategory !== 'Все' || selectedFormat !== 'all'
              ? 'Ничего не найдено. Попробуйте изменить фильтры.'
              : 'Промпты отсутствуют. Сохраните первый промпт из генератора!'}
          </p>
        </div>
      )}
    </motion.div>
  );
}

