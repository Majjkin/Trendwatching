# Архитектура проекта Trend watching

## 🏗️ Общая архитектура

Приложение построено на **модульной компонентной архитектуре** с разделением на слои:

```
┌─────────────────────────────────────────────────┐
│           UI Layer (Components)                 │
│  - Layout (Header, AppShell)                    │
│  - Cards (Card, CardList, Tile)                 │
│  - Filters (Search, Categories, Sorting)        │
│  - Widgets (Homepage widgets)                   │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│         Routing Layer (React Router)            │
│  - HomePage                                     │
│  - NewsPage, PerfPage, SmmPage                  │
│  - ProductsPage, CreatorsPage                   │
│  - GeneratorModal                               │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│        State Management (Zustand)               │
│  - Global filters store                         │
│  - Search, Categories, Platform, Region, Period │
│  - Tracked channels (with LocalStorage sync)   │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│          Business Logic Layer                   │
│  - useFilteredItems (filtering & sorting hook)  │
│  - csvExport (CSV generation)                   │
│  - utils (formatters, debounce)                 │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│           Data Layer (DataClient)               │
│  - JSON data fetching from /public/data/        │
│  - In-memory caching                            │
│  - Type-safe data access                        │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│              Data Sources                       │
│  - items.json (posts & news)                    │
│  - widgets.json (homepage config)               │
│  - tracked_channels.json (channel list)         │
└─────────────────────────────────────────────────┘
```

---

## 📦 Модульная структура

### 1. **Components** — UI компоненты

#### 1.1 Layout компоненты
```typescript
src/components/layout/
├── Header.tsx          // Главная шапка с навигацией и фильтрами
├── AppShell.tsx        // Обертка приложения
└── Toast.tsx           // Уведомления
```

**Ответственность:**
- Навигация между страницами
- Глобальные фильтры (Период, Площадка, Регион)
- Консистентный layout для всех страниц

#### 1.2 Cards — карточки контента
```typescript
src/components/cards/
├── Card.tsx            // Универсальная карточка (пост/новость)
├── CardList.tsx        // Список карточек + "Смотреть все"
└── Tile.tsx            // Компактная карточка (товар/автор дня)
```

**Ответственность:**
- Отображение контента
- Разворачивание полного текста
- Бейджи (Новость часа, Автор дня)
- Действия (Оригинал, Генератор, Сохранить)

#### 1.3 Filters — фильтры
```typescript
src/components/filters/
├── SearchBar.tsx       // Поиск с debounce
├── CategoryChips.tsx   // Категории (чипы)
├── PeriodFilter.tsx    // Период (День/Неделя/Месяц/3 месяца)
├── PlatformFilter.tsx  // Площадка (TG/TT/IG/NEWS)
├── RegionFilter.tsx    // Регион (RU/WORLD)
└── Sorter.tsx          // Сортировка
```

**Ответственность:**
- Изменение состояния фильтров в Zustand store
- UI для выбора опций
- Мгновенная реакция на изменения

#### 1.4 Widgets — виджеты главной
```typescript
src/components/widgets/
└── Widget.tsx          // Универсальный виджет с табами
```

**Ответственность:**
- Отображение топ-контента по разным метрикам
- Табы (Просмотры / Тренд-скор / Реакции)
- Кнопка "Смотреть всё"

#### 1.5 Tabs — переключатели вкладок
```typescript
src/components/tabs/
└── Tabs3.tsx           // Вкладки (3 опции)
```

#### 1.6 Tracked — отслеживаемые каналы
```typescript
src/components/tracked/
└── TrackedChannels.tsx // Список каналов с чекбоксами
```

**Ответственность:**
- Отображение списка каналов
- Синхронизация с LocalStorage
- Мгновенная фильтрация при изменении

---

### 2. **Routes** — страницы приложения

```typescript
src/routes/
├── HomePage.tsx        // Главная (5 виджетов)
├── NewsPage.tsx        // PR & Digital PR
├── PerfPage.tsx        // Performance
├── SmmPage.tsx         // SMM & Креатив
├── ProductsPage.tsx    // Закупки
├── CreatorsPage.tsx    // Блогеры
└── GeneratorModal.tsx  // Генератор (модалка)
```

**Паттерн страницы:**
```typescript
export function SomePage() {
  // 1. Локальное состояние (activeTab, loading)
  const [activeTab, setActiveTab] = useState<TabType>('trend');
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  
  // 2. Глобальные фильтры из Zustand
  const { searchQuery, selectedCategories, selectedPeriod, sortBy } = useFiltersStore();
  
  // 3. Загрузка данных
  useEffect(() => {
    async function loadData() {
      const data = await dataClient.getItems();
      setItems(data.filter(/* тип контента */));
      setLoading(false);
    }
    loadData();
  }, []);
  
  // 4. Применение фильтров
  const filteredItems = useFilteredItems({
    items,
    searchQuery,
    selectedCategories,
    selectedPeriod,
    sortBy,
  });
  
  // 5. Рендер
  return (
    <div>
      {/* Фильтры */}
      {/* Табы */}
      {/* Список карточек */}
    </div>
  );
}
```

---

### 3. **Store** — глобальное состояние (Zustand)

```typescript
src/store/useFiltersStore.ts
```

**Структура:**
```typescript
interface FiltersState {
  // Состояние
  searchQuery: string;
  selectedCategories: string[];
  selectedPlatform: Platform | 'ALL';
  selectedRegion: 'RU' | 'WORLD';
  selectedPeriod: PeriodType; // '1day' | '7days' | '30days' | '90days'
  sortBy: SortType; // 'new' | 'views' | 'reactions' | 'trend'
  trackedChannels: string[];
  
  // Действия
  setSearchQuery: (query: string) => void;
  toggleCategory: (category: string) => void;
  setPlatform: (platform: Platform | 'ALL') => void;
  setRegion: (region: 'RU' | 'WORLD') => void;
  setPeriod: (period: PeriodType) => void;
  setSortBy: (sort: SortType) => void;
  setTrackedChannels: (channels: string[]) => void;
  clearFilters: () => void;
}
```

**Особенности:**
- ✅ Единственный источник правды для фильтров
- ✅ Синхронизация `trackedChannels` с LocalStorage
- ✅ Доступ из любого компонента через `useFiltersStore()`

---

### 4. **Lib** — утилиты и бизнес-логика

#### 4.1 DataClient — работа с данными
```typescript
src/lib/dataClient.ts
```

**API:**
```typescript
class DataClient {
  async fetchJSON<T>(path: string): Promise<T>
  async getWidgets(): Promise<WidgetsConfig>
  async getItems(): Promise<Item[]>
  async getTrackedChannels(): Promise<TrackedChannelsConfig>
  async getItemById(id: string): Promise<Item | undefined>
  clearCache(): void
}

export const dataClient = new DataClient();
```

**Особенности:**
- In-memory кэширование (Map)
- Type-safe методы
- Централизованная загрузка данных

#### 4.2 useFilteredItems — хук фильтрации
```typescript
src/lib/useFilteredItems.ts
```

**Логика:**
1. **Фильтр по периоду** — сравнение `createdAt` с текущей датой
2. **Поиск** — полнотекстовый по title, text, author, category
3. **Категории** — фильтр по выбранным категориям
4. **Отслеживаемые каналы** — фильтр по author
5. **Сортировка** — по new/views/reactions/trend

**Возвращает:**
```typescript
Item[] // Отфильтрованный и отсортированный массив
```

#### 4.3 csvExport — экспорт в CSV
```typescript
src/lib/csvExport.ts
```

**API:**
```typescript
function downloadCSVRow(
  item: Item,
  promptText?: string,
  attachedProduct?: string
): void
```

**Генерирует CSV строку:**
```csv
ID;Type;Platform;Title;Text;Author;URL;Category;Views;Reactions;Trend;CreatedAt;Prompt;Product
```

#### 4.4 utils — общие утилиты
```typescript
src/lib/utils.ts
```

**Функции:**
- `cn(...inputs)` — объединение классов (clsx + tailwind-merge)
- `formatNumber(num)` — форматирование чисел (12.5K, 1.2M)
- `debounce(fn, delay)` — debounce для поиска
- `formatDate(date)` — форматирование даты (DD.MM.YYYY HH:MM)

---

### 5. **Types** — TypeScript типы

```typescript
src/types/index.ts
```

**Основные интерфейсы:**

```typescript
// Платформа
type Platform = 'TG' | 'TT' | 'IG' | 'NEWS';

// Тип контента
type ItemType = 'post' | 'news';

// Метрики
interface Metrics {
  views: number;
  reactions_total: number;
  trend_score: number;
  reposts?: number;
  comments?: number;
}

// Основной элемент (пост/новость)
interface Item {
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

// Виджет главной страницы
interface WidgetData {
  title?: string;
  visuals?: string[];
  topByViews: string[];
  topByTrend: string[];
  topByReactions: string[];
}

// Конфигурация всех виджетов
interface WidgetsConfig {
  news: WidgetData;
  ideaOfWeek: WidgetData;
  viralPosts: WidgetData;
  products: WidgetData;
  creators: WidgetData;
}

// Отслеживаемый канал
interface TrackedChannel {
  name: string;
  url: string;
}

// Конфигурация каналов (по типам контента)
interface TrackedChannelsConfig {
  news: TrackedChannel[];
  perf: TrackedChannel[];
  smm: TrackedChannel[];
  products: TrackedChannel[];
  creators: TrackedChannel[];
}
```

---

## 🔄 Поток данных

### 1. Загрузка данных
```
User открывает страницу
         ↓
useEffect вызывает dataClient.getItems()
         ↓
DataClient проверяет кэш
         ↓
Если нет в кэше → fetch('/public/data/items.json')
         ↓
DataClient кэширует данные
         ↓
Страница получает данные → setItems(data)
```

### 2. Применение фильтров
```
User изменяет фильтр (например, период)
         ↓
Zustand store обновляет selectedPeriod
         ↓
useFiltersStore() в компоненте получает новое значение
         ↓
useFilteredItems пересчитывает список (useMemo)
         ↓
CardList отображает отфильтрованные элементы
```

### 3. Взаимодействие с карточкой
```
User кликает "Сохранить"
         ↓
Card.tsx вызывает downloadCSVRow(item)
         ↓
csvExport генерирует CSV строку
         ↓
Создается Blob + скачивается файл
         ↓
Toast показывает успешное уведомление
```

---

## 🎯 Ключевые паттерны

### 1. **Composition over Inheritance**
Все компоненты — функциональные, композируются друг в друга:
```typescript
<AppShell>
  <HomePage>
    <Widget>
      <CardList>
        <Card />
      </CardList>
    </Widget>
  </HomePage>
</AppShell>
```

### 2. **Single Source of Truth**
Глобальное состояние фильтров — **только в Zustand**.  
Локальное состояние (loading, activeTab) — в компоненте страницы.

### 3. **Props Drilling Avoidance**
Фильтры не передаются через props, а читаются напрямую из store:
```typescript
const { searchQuery, selectedCategories } = useFiltersStore();
```

### 4. **Separation of Concerns**
- **UI компоненты** не знают о бизнес-логике
- **Хуки** не знают о UI
- **DataClient** не знает о состоянии приложения

### 5. **Type Safety**
Все данные типизированы:
```typescript
// ❌ Плохо
const items = data;

// ✅ Хорошо
const items: Item[] = data;
```

---

## 🧩 Взаимодействие модулей

```
┌──────────────┐
│   Header     │ ← читает useFiltersStore
└───────┬──────┘
        │ изменяет фильтры
        ↓
┌──────────────────┐
│ useFiltersStore  │
└───────┬──────────┘
        │ состояние
        ↓
┌──────────────────┐
│   NewsPage       │ ← читает useFiltersStore
└───────┬──────────┘
        │ вызывает
        ↓
┌──────────────────┐
│ useFilteredItems │ ← применяет фильтры
└───────┬──────────┘
        │ возвращает Item[]
        ↓
┌──────────────────┐
│   CardList       │
└───────┬──────────┘
        │ рендерит
        ↓
┌──────────────────┐
│     Card         │ ← отображает элемент
└──────────────────┘
```

---

## 🚀 Оптимизации

### 1. **Мемоизация фильтрации**
```typescript
const filteredItems = useMemo(() => {
  // фильтрация и сортировка
}, [items, searchQuery, selectedCategories, selectedPeriod, sortBy]);
```

### 2. **Debounce для поиска**
```typescript
const debouncedSearch = useMemo(
  () => debounce((value: string) => setSearchQuery(value), 300),
  []
);
```

### 3. **In-memory кэширование данных**
```typescript
private cache: Map<string, any> = new Map();
```

### 4. **Lazy loading ("Смотреть все")**
Показываем 10 постов → при клике показываем все:
```typescript
const [showAll, setShowAll] = useState(false);
const displayItems = showAll ? items : items.slice(0, 10);
```

---

## 🔐 Безопасность

### 1. **Type Safety**
TypeScript предотвращает ошибки типов на этапе компиляции.

### 2. **Sanitized Links**
Все внешние ссылки открываются с `rel="noopener noreferrer"`:
```typescript
<a href={url} target="_blank" rel="noopener noreferrer">
```

### 3. **No Inline Scripts**
Vite автоматически обрабатывает все скрипты и стили.

---

## 📈 Масштабируемость

### 1. **Добавление новых фильтров**
1. Добавить в `useFiltersStore.ts`
2. Создать компонент фильтра
3. Добавить логику в `useFilteredItems.ts`

### 2. **Добавление новых страниц**
1. Создать компонент в `/src/routes/`
2. Добавить роут в `App.tsx`
3. Переиспользовать существующие компоненты

### 3. **Подключение Backend API**
Заменить `dataClient.ts` на реальные API вызовы:
```typescript
async getItems(): Promise<Item[]> {
  const response = await fetch('/api/items');
  return response.json();
}
```

---

## 🎨 UI/UX принципы

### 1. **Consistency**
- Единая цветовая схема (TikTok-inspired)
- Стандартные отступы (4, 6, 8 Tailwind units)
- Консистентные кнопки и карточки

### 2. **Responsiveness**
- Все действия мгновенные (локальные)
- Loading states для асинхронных операций
- Debounce для поиска (300ms)

### 3. **Accessibility**
- Semantic HTML (`<header>`, `<nav>`, `<main>`)
- ARIA labels для кнопок
- Keyboard navigation (focus states)

### 4. **Animations**
- Framer Motion для всех переходов
- `layout` animations для списков
- `whileHover`, `whileTap` для кнопок

---

## 📊 Диаграмма компонентов

```
App
└── BrowserRouter
    └── Routes
        └── Route (AppShell)
            ├── Header
            │   ├── Logo
            │   ├── Navigation
            │   └── Global Filters
            │       ├── PeriodFilter
            │       ├── PlatformFilter
            │       └── RegionFilter
            │
            └── Outlet
                ├── HomePage
                │   ├── SearchBar
                │   ├── CategoryChips
                │   └── Widget (x5)
                │       ├── Tabs3
                │       └── CardList
                │           └── Card (x3)
                │
                ├── NewsPage
                │   ├── Filters
                │   │   ├── SearchBar
                │   │   ├── CategoryChips
                │   │   └── Sorter
                │   ├── Tabs3
                │   ├── CardList
                │   │   └── Card (x10+)
                │   └── TrackedChannels
                │
                ├── [Other Pages...]
                │
                └── GeneratorModal
                    ├── Item Details
                    ├── Form (Idea, Product, Prompt)
                    └── Image Placeholder
```

---

## 🛠️ Dev Tools

### Vite Dev Server
- Hot Module Replacement (HMR)
- Fast refresh для React
- Source maps для debugging

### TypeScript
- Strict mode включен
- Path aliases (`@/*` → `src/*`)

### Tailwind CSS
- JIT mode (Just-In-Time)
- Автоматическое удаление неиспользуемых классов
- CSS минификация в production

---

## 📝 Соглашения о коде

### 1. **Naming Conventions**
- Компоненты: `PascalCase` (e.g., `CardList.tsx`)
- Функции: `camelCase` (e.g., `formatNumber()`)
- Константы: `UPPER_SNAKE_CASE` (e.g., `CATEGORIES`)

### 2. **File Structure**
```typescript
// 1. Импорты (React, сторонние, внутренние)
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/cards/Card';

// 2. Типы и интерфейсы
interface Props {
  items: Item[];
}

// 3. Константы
const DEFAULT_LIMIT = 10;

// 4. Компонент
export function CardList({ items }: Props) {
  // ...
}
```

### 3. **Props Types**
Всегда явно типизировать:
```typescript
interface CardProps {
  item: Item;
  showActions?: boolean;
  onTitleClick?: () => void;
}

export function Card({ item, showActions = false, onTitleClick }: CardProps) {
  // ...
}
```

---

## 🔮 Будущие улучшения

### 1. **Backend Integration**
- REST API или GraphQL
- Аутентификация (JWT)
- Real-time обновления (WebSocket)

### 2. **Advanced Features**
- Персональные рекомендации
- Сохраненные фильтры
- История просмотров
- Уведомления о новых трендах

### 3. **Performance**
- Virtual scrolling (react-window)
- Code splitting по роутам
- Image lazy loading

### 4. **Testing**
- Unit tests (Vitest)
- Component tests (React Testing Library)
- E2E tests (Playwright)

---

**Версия документа:** 1.0.0  
**Дата:** 09.10.2025  
**Автор:** AI Assistant  
**Статус:** ✅ Актуальна

