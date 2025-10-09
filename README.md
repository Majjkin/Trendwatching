# Trend watching — Аналитика трендов

Frontend-приложение для отслеживания и анализа популярного контента в социальных сетях (Telegram, TikTok, Instagram) и СМИ.

## 🚀 Быстрый старт

### Установка зависимостей
```bash
npm install
```

### Запуск dev-сервера
```bash
npm run dev
```

Приложение будет доступно по адресу: `http://localhost:5174`

### Сборка для production
```bash
npm run build
```

### Предпросмотр production-сборки
```bash
npm run preview
```

## 🎯 Основной функционал

### Главная страница
- **5 виджетов контента:**
  - 📰 Новости часа
  - 💡 Трендовые посты
  - ⚡ Вирусные посты
  - 🛍️ Вирусные товары
  - 👥 Топ авторы

- **Переключение вкладок:** Просмотры / Тренд-скор / Реакции
- **Глобальные фильтры:** Период, Площадка, Регион
- **Поиск и категории:** Полнотекстовый поиск по всем полям

### Детальные страницы

1. **PR & Digital PR** (`/news`)
   - Все новости из СМИ
   - Компактная карточка "Новость часа" вверху страницы
   - Отслеживаемые каналы с фильтрацией

2. **Performance** (`/perf`)
   - Трендовые рекламные креативы
   - Компактная карточка "Идея недели" вверху страницы
   - Сортировка по метрикам

3. **SMM & Креатив** (`/smm`)
   - Вирусные посты
   - Компактная карточка "Пост дня" вверху страницы
   - Генератор похожего контента

4. **Закупки** (`/products`)
   - Вирусные товары
   - Компактная карточка "Товар недели" вверху страницы

5. **Блогеры** (`/creators`)
   - Горячие авторы
   - Компактная карточка "Автор дня" вверху страницы

### Функции карточек контента

- ✅ Разворачивание полного текста
- ✅ Переход к оригиналу
- ✅ Генерация похожего контента
- ✅ Сохранение в CSV (экспорт в Google Sheets)
- ✅ Бейджи (Новость часа, Идея недели, Пост дня, Товар недели, Автор дня)
- ✅ Приоритет бейджей на главной (если нет фильтрации)

### Генератор контента (`/generator/:id`)

- Модальное окно с деталями поста
- Форма для генерации похожего контента:
  - Описание идеи
  - Прикрепление товара
  - Промпт для генерации
- Placeholder изображения
- Сохранение в CSV

## 🛠 Технологический стек

### Core
- **React 18** — UI-библиотека
- **TypeScript** — типизация
- **Vite** — сборщик и dev-сервер

### Стилизация
- **Tailwind CSS** — utility-first CSS
- **Lucide Icons** — набор иконок
- **Inter Font** — типографика

### Роутинг и состояние
- **React Router 7** — клиентская маршрутизация
- **Zustand** — глобальное состояние (фильтры)

### Анимации
- **Framer Motion** — плавные анимации и переходы

### Утилиты
- **clsx + tailwind-merge** — управление классами
- **LocalStorage** — сохранение настроек отслеживаемых каналов

## 📁 Структура проекта

```
UA/
├── public/
│   └── data/                      # Mock данные (JSON)
│       ├── items.json             # Все посты и новости
│       ├── widgets.json           # Конфигурация виджетов
│       └── tracked_channels.json  # Отслеживаемые каналы
│
├── src/
│   ├── components/               # React компоненты
│   │   ├── cards/               # Карточки контента
│   │   │   ├── Card.tsx         # Универсальная карточка
│   │   │   ├── CardList.tsx     # Список карточек
│   │   │   └── Tile.tsx         # Компактная карточка
│   │   ├── filters/             # Фильтры
│   │   │   ├── SearchBar.tsx    # Поиск
│   │   │   ├── CategoryChips.tsx # Категории
│   │   │   ├── PeriodFilter.tsx  # Период
│   │   │   ├── PlatformFilter.tsx # Площадка
│   │   │   ├── RegionFilter.tsx  # Регион
│   │   │   └── Sorter.tsx       # Сортировка
│   │   ├── layout/              # Layout компоненты
│   │   │   ├── Header.tsx       # Шапка с навигацией
│   │   │   ├── AppShell.tsx     # Обертка приложения
│   │   │   └── Toast.tsx        # Уведомления
│   │   ├── tabs/                # Вкладки
│   │   │   └── Tabs3.tsx        # Просмотры/Тренд/Реакции
│   │   ├── tracked/             # Отслеживаемые каналы
│   │   │   └── TrackedChannels.tsx
│   │   └── widgets/             # Виджеты главной
│   │       └── Widget.tsx       # Универсальный виджет
│   │
│   ├── routes/                  # Страницы (роуты)
│   │   ├── HomePage.tsx         # Главная
│   │   ├── NewsPage.tsx         # PR & Digital PR
│   │   ├── PerfPage.tsx         # Performance
│   │   ├── SmmPage.tsx          # SMM & Креатив
│   │   ├── ProductsPage.tsx     # Закупки
│   │   ├── CreatorsPage.tsx     # Блогеры
│   │   └── GeneratorModal.tsx   # Генератор (модалка)
│   │
│   ├── lib/                     # Утилиты и хелперы
│   │   ├── dataClient.ts        # Загрузка JSON данных
│   │   ├── csvExport.ts         # Экспорт в CSV
│   │   ├── useFilteredItems.ts  # Хук фильтрации
│   │   └── utils.ts             # Общие утилиты
│   │
│   ├── store/                   # Глобальное состояние
│   │   └── useFiltersStore.ts   # Zustand store для фильтров
│   │
│   ├── types/                   # TypeScript типы
│   │   └── index.ts             # Все интерфейсы
│   │
│   ├── App.tsx                  # Главный компонент
│   ├── main.tsx                 # Точка входа
│   └── index.css                # Глобальные стили
│
├── index.html                   # HTML-шаблон
├── vite.config.ts              # Конфигурация Vite
├── tailwind.config.js          # Конфигурация Tailwind
├── tsconfig.json               # Конфигурация TypeScript
└── package.json                # Зависимости и скрипты
```

## 🎨 Дизайн-система

### Цветовая палитра (TikTok-inspired)

```css
tiktok-black: #000000
tiktok-red: #FE2C55
tiktok-blue: #25F4EE
tiktok-gray-50: #FAFAFA   (фон)
tiktok-gray-100: #F1F1F2
tiktok-gray-200: #E5E5E7  (границы)
tiktok-gray-900: #18181B  (текст)
```

### Компоненты

- **`.card`** — карточка контента с тенью и скруглением
- **`.btn-primary`** — основная кнопка (красная)
- **`.btn-secondary`** — вторичная кнопка (серая)
- **`.chip`** — чип/тег (категории, фильтры)
- **`.badge`** — бейдж с иконкой

### Анимации

- **fade-in** — плавное появление (0.3s)
- **slide-up** — всплытие снизу (0.4s)
- **scale-in** — увеличение (0.2s)

## 🔍 Основные фичи

### Глобальные фильтры (Header)

1. **Период** — День / Неделя / Месяц / 3 месяца
2. **Площадка** — Все / Telegram / TikTok / Instagram / СМИ
3. **Регион** — Россия / Мир

### Локальные фильтры (на страницах)

- **Поиск** — по названию, тексту, автору, категории
- **Категории** — Fashion, Beauty, Food, Home, Electronics, Kids, Sports, Travel, Ecom, Health
- **Сортировка** — Новые / Просмотры / Реакции / Тренд

### Отслеживаемые каналы

- Чекбоксы для включения/выключения каналов
- Сохранение выбора в LocalStorage
- Мгновенная фильтрация контента

### CSV Export

Формат экспорта включает:
- ID, Тип, Площадка
- Заголовок, Текст, Автор
- URL, Категория
- Метрики (просмотры, реакции, тренд-скор)
- Дата создания (человекочитаемая)
- Промпт и товар (для генератора)

## 📊 Структура данных

### Item (пост/новость)
```typescript
{
  id: string;              // Уникальный ID
  type: 'post' | 'news';   // Тип контента
  platform: 'TG' | 'TT' | 'IG' | 'NEWS';
  title: string;           // Заголовок
  text: string;            // Полный текст
  author: string;          // Автор/источник
  url: string;             // Ссылка на оригинал
  category: string;        // Категория
  metrics: {               // Метрики
    views: number;
    reactions_total: number;
    trend_score: number;
    reposts?: number;
    comments?: number;
  };
  badges?: string[];       // Бейджи
  createdAt?: string;      // Дата создания (ISO)
}
```

### Widget (виджет главной)
```typescript
{
  title?: string;          // Название (опционально)
  visuals?: string[];      // Визуальные характеристики
  topByViews: string[];    // ID топ по просмотрам
  topByTrend: string[];    // ID топ по тренду
  topByReactions: string[]; // ID топ по реакциям
}
```

### TrackedChannel (канал)
```typescript
{
  name: string;            // Название канала
  url: string;             // Ссылка
}
```

## 🎭 Особенности реализации

### 1. Роутинг

```typescript
<Routes>
  <Route path="/" element={<AppShell />}>
    <Route index element={<HomePage />} />
    <Route path="news" element={<NewsPage />} />
    <Route path="perf" element={<PerfPage />} />
    <Route path="smm" element={<SmmPage />} />
    <Route path="products" element={<ProductsPage />} />
    <Route path="creators" element={<CreatorsPage />} />
    <Route path="generator/:id" element={<GeneratorModal />} />
  </Route>
</Routes>
```

### 2. Глобальное состояние (Zustand)

```typescript
const useFiltersStore = create((set) => ({
  searchQuery: '',
  selectedCategories: [],
  selectedPlatform: 'ALL',
  selectedRegion: 'RU',
  selectedPeriod: '7days',
  sortBy: 'trend',
  trackedChannels: loadFromLocalStorage(),
  // ...actions
}))
```

### 3. Фильтрация данных

```typescript
useFilteredItems({
  items,           // Все элементы
  searchQuery,     // Поисковый запрос
  selectedCategories, // Выбранные категории
  selectedPeriod,  // Период (дни)
  sortBy,          // Сортировка
  trackedChannels, // Отслеживаемые каналы
})
```

### 4. Ленивая загрузка ("Смотреть все")

На детальных страницах (PR, Закупки, Блогеры):
- Изначально показывается **10 постов**
- Кнопка **"Смотреть все"** загружает остальные
- Реализовано через `useState` в `CardList`

## 🔄 Workflow разработки

### 1. Добавление нового типа контента

1. Добавить данные в `/public/data/items.json`
2. Обновить `/public/data/widgets.json` (если для главной)
3. Убедиться, что `type`, `platform`, `category` корректны

### 2. Добавление новой страницы

1. Создать компонент в `/src/routes/`
2. Добавить роут в `App.tsx`
3. Добавить пункт в навигацию в `Header.tsx`

### 3. Добавление нового фильтра

1. Создать компонент в `/src/components/filters/`
2. Добавить состояние в `useFiltersStore.ts`
3. Добавить логику фильтрации в `useFilteredItems.ts`
4. Интегрировать в `Header.tsx` или на страницу

## 🌟 Best Practices

### Компоненты
- ✅ Функциональные компоненты + hooks
- ✅ TypeScript для типизации пропсов
- ✅ Выделение переиспользуемых частей

### Стилизация
- ✅ Tailwind utility classes
- ✅ Responsive design (desktop-only для MVP)
- ✅ Консистентная цветовая схема

### Производительность
- ✅ useMemo для фильтрации данных
- ✅ Debounce для поиска
- ✅ Оптимизация ре-рендеров

### Анимации
- ✅ Framer Motion для всех переходов
- ✅ layout animations для списков
- ✅ whileHover, whileTap для интерактивности

## 📝 Changelog

### v1.0.0 (09.10.2025)
- ✅ Начальная версия проекта
- ✅ 5 виджетов на главной
- ✅ 5 детальных страниц + генератор
- ✅ Глобальные и локальные фильтры
- ✅ Период фильтр (День/Неделя/Месяц/3 месяца)
- ✅ CSV экспорт
- ✅ "Смотреть все" на детальных страницах
- ✅ Отслеживаемые каналы с LocalStorage
- ✅ Переименования (Новости часа, Трендовые посты, Топ авторы)
- ✅ Категория "Ecom" вместо "Tech"
- ✅ Кликабельные источники новостей

## 🚀 Roadmap

### Планы на будущее
- [ ] Backend интеграция (API)
- [ ] Реальная генерация изображений (AI)
- [ ] Авторизация и персонализация
- [ ] Сохранение в Google Sheets (реальное)
- [ ] Уведомления о новых трендах
- [ ] Экспорт в PDF/PPTX
- [ ] Mobile версия

## 👥 Команда

Проект разработан для сервиса трендвотчинга контента в социальных сетях и СМИ.

## 📄 Лицензия

Проект создан для внутреннего использования.

---

**Версия:** 1.0.0  
**Дата:** 09.10.2025  
**Статус:** ✅ Готов к использованию
