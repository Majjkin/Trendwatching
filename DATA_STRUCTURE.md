# Структура данных Trend watching

## 📊 Обзор

Приложение использует **3 основных JSON файла** для хранения моковых данных:

1. **items.json** — все посты и новости
2. **widgets.json** — конфигурация виджетов главной страницы
3. **tracked_channels.json** — список отслеживаемых каналов

---

## 📄 items.json

### Описание
Содержит все элементы контента (посты и новости) для всех разделов приложения.

### Расположение
```
/public/data/items.json
```

### Структура элемента

```typescript
{
  "id": string,              // Уникальный идентификатор
  "type": "post" | "news",   // Тип контента
  "platform": "TG" | "TT" | "IG" | "NEWS",  // Площадка
  "title": string,           // Заголовок
  "text": string,            // Полный текст (150+ символов для "Читать полностью")
  "author": string,          // Автор/источник
  "authorUrl"?: string,      // Опционально: ссылка на профиль автора
  "url": string,             // Ссылка на оригинал
  "category": string,        // Категория контента
  "metrics": {               // Метрики
    "views": number,         // Просмотры
    "reactions_total": number, // Общее кол-во реакций
    "trend_score": number,   // Тренд-скор (0.0 - 2.0)
    "reposts"?: number,      // Опционально: репосты
    "comments"?: number      // Опционально: комментарии
  },
  "badges"?: string[],       // Опционально: бейджи ["Новость часа", "Автор дня"]
  "createdAt"?: string       // Опционально: дата создания (ISO 8601)
}
```

### Пример элемента

```json
{
  "id": "news_1",
  "type": "news",
  "platform": "NEWS",
  "title": "Ozon Банк запускает сеть банкоматов в Москве",
  "text": "Ozon Банк объявил о запуске сети собственных банкоматов в московском регионе. Первые 50 устройств появятся в торговых центрах и точках выдачи Ozon. Клиенты смогут снимать наличные без комиссии и пополнять счета.",
  "author": "Коммерсантъ",
  "url": "https://example.com/news1",
  "category": "Ecom",
  "metrics": {
    "views": 245000,
    "reactions_total": 1200,
    "trend_score": 1.8
  },
  "badges": ["Новость часа"],
  "createdAt": "2025-10-07T10:00:00Z"
}
```

### Категории (Categories)

Используемые категории в приложении:
- `Fashion` — мода и стиль
- `Beauty` — красота и косметика
- `Food` — еда и кулинария
- `Home` — дом и интерьер
- `Electronics` — электроника
- `Kids` — детские товары
- `Sports` — спорт и фитнес
- `Travel` — путешествия
- `Ecom` — e-commerce (ранее Tech)
- `Health` — здоровье
- `Business` — бизнес-новости

### Бейджи (Badges)

Специальные маркеры для выделения контента:
- `Новость часа` — топ новость текущего часа (иконка: ⭐ Star, цвет: желтый)
- `Идея недели` — лучшая идея недели (иконка: 🔥 Flame, цвет: оранжевый)
- `Пост дня` — самый вирусный пост дня (иконка: 📈 TrendingUp, цвет: синий)
- `Товар недели` — самый популярный товар недели (иконка: ⭐ Star, цвет: зеленый)
- `Автор дня` — автор дня (иконка: 🏆 Award, цвет: фиолетовый)

**Приоритет на главной странице:**
Если нет активных фильтров (поиск или категории), посты с соответствующими бейджами показываются на первом месте в своих виджетах.

### Платформы (Platforms)

- `TG` — Telegram (эмодзи: ✈️)
- `TT` — TikTok (эмодзи: 🎵)
- `IG` — Instagram (эмодзи: 📸)
- `NEWS` — СМИ (эмодзи: 📰)

### Метрики

#### views
Количество просмотров контента.
- **Диапазон:** 50,000 - 5,000,000
- **Формат отображения:** 
  - < 1000: 850
  - < 1,000,000: 125K
  - >= 1,000,000: 1.2M

#### reactions_total
Суммарное количество всех реакций (лайки, сердечки, и т.д.).
- **Диапазон:** 500 - 100,000
- **Формат:** аналогично views

#### trend_score
Показатель трендовости (0.0 - 2.0+).
- **0.0 - 0.5:** Низкий тренд
- **0.5 - 1.0:** Средний тренд
- **1.0 - 1.5:** Высокий тренд
- **1.5 - 2.0:** Вирусный контент
- **> 2.0:** Экстремально вирусный

#### reposts (опционально)
Количество репостов/шейров.
- Используется для постов в соцсетях (TG, TT, IG)

#### comments (опционально)
Количество комментариев.
- Используется для постов в соцсетях (TG, TT, IG)

### createdAt

Дата и время создания контента в формате **ISO 8601**.

```
YYYY-MM-DDTHH:MM:SSZ
```

Примеры:
```
"2025-10-07T10:00:00Z"  // 7 октября 2025, 10:00 UTC
"2025-10-06T15:30:00Z"  // 6 октября 2025, 15:30 UTC
```

**Использование:**
- Фильтр по периоду (День/Неделя/Месяц/3 месяца)
- Сортировка "Новые"
- Отображение в CSV экспорте

---

## 📄 widgets.json

### Описание
Конфигурация виджетов для главной страницы. Содержит ID элементов для каждого виджета, отсортированные по разным метрикам.

### Расположение
```
/public/data/widgets.json
```

### Структура

```typescript
{
  "news": WidgetData,       // Новости часа
  "ideaOfWeek": WidgetData, // Трендовые посты (ранее Идея недели)
  "viralPosts": WidgetData, // Вирусные посты
  "products": WidgetData,   // Вирусные товары
  "creators": WidgetData    // Топ авторы (ранее Горячие авторы)
}
```

### WidgetData

```typescript
{
  "title"?: string,          // Опционально: название
  "visuals"?: string[],      // Опционально: визуальные характеристики
  "topByViews": string[],    // ID элементов, топ по просмотрам
  "topByTrend": string[],    // ID элементов, топ по тренд-скору
  "topByReactions": string[] // ID элементов, топ по реакциям
}
```

### Пример

```json
{
  "news": {
    "topByViews": ["news_1", "news_2", "news_3", "news_4", "news_5"],
    "topByTrend": ["news_2", "news_1", "news_5", "news_3", "news_4"],
    "topByReactions": ["news_3", "news_2", "news_1", "news_5", "news_4"]
  },
  "ideaOfWeek": {
    "title": "Укороченные носки и кружева",
    "visuals": ["мягкий свет", "макро кружева", "лёгкая зернистость"],
    "topByViews": ["post_1", "post_2", "post_3", "post_4", "post_5"],
    "topByTrend": ["post_2", "post_1", "post_5", "post_3", "post_4"],
    "topByReactions": ["post_3", "post_2", "post_1", "post_5", "post_4"]
  },
  "products": {
    "topByViews": ["post_11", "post_12", "post_13", "post_14", "post_15", "post_1", "post_2", "post_3", "post_4", "post_5", "post_6"],
    "topByTrend": ["post_12", "post_11", "post_15", "post_13", "post_14", "post_2", "post_1", "post_5", "post_3", "post_4", "post_6"],
    "topByReactions": ["post_13", "post_12", "post_11", "post_15", "post_14", "post_3", "post_2", "post_1", "post_5", "post_4", "post_6"]
  }
}
```

### Назначение массивов

- **topByViews** — элементы с наибольшим количеством просмотров
- **topByTrend** — элементы с наивысшим тренд-скором
- **topByReactions** — элементы с максимальным количеством реакций

**Важно:**  
Порядок элементов в массивах определяет их позицию в виджете (первый элемент = топ-1).

### Количество элементов

- **На главной (виджет):** показывается **3 элемента** (в зависимости от активной вкладки)
- **На детальных страницах:**
  - Изначально: **10 элементов**
  - После "Смотреть все": **все элементы**

Рекомендуется указывать в массивах **не менее 11 ID** для корректной работы функции "Смотреть все".

---

## 📄 tracked_channels.json

### Описание
Список отслеживаемых каналов/источников для фильтрации контента.

### Расположение
```
/public/data/tracked_channels.json
```

### Структура

```typescript
{
  "news": TrackedChannel[],    // Каналы для новостей
  "perf": TrackedChannel[],    // Каналы для Performance
  "smm": TrackedChannel[],     // Каналы для SMM
  "products": TrackedChannel[], // Каналы для товаров
  "creators": TrackedChannel[]  // Каналы для блогеров
}
```

### TrackedChannel

```typescript
{
  "name": string,  // Название канала/источника
  "url": string    // Ссылка на канал/источник
}
```

### Пример

```json
{
  "news": [
    { "name": "vc.ru", "url": "https://vc.ru" },
    { "name": "РБК", "url": "https://rbc.ru" },
    { "name": "Коммерсантъ", "url": "https://kommersant.ru" },
    { "name": "ТАСС", "url": "https://tass.ru" },
    { "name": "Ведомости", "url": "https://vedomosti.ru" },
    { "name": "Интерфакс", "url": "https://interfax.ru" }
  ],
  "perf": [
    { "name": "@performance_ads", "url": "https://t.me/performance_ads" },
    { "name": "@digital_marketing", "url": "https://t.me/digital_marketing" },
    { "name": "@ad_creatives", "url": "https://t.me/ad_creatives" }
  ],
  "smm": [
    { "name": "@smm_trends", "url": "https://t.me/smm_trends" },
    { "name": "@content_ideas", "url": "https://t.me/content_ideas" },
    { "name": "@viral_posts", "url": "https://t.me/viral_posts" }
  ]
}
```

### Использование

1. **Отображение списка** — блок "Отслеживаемые каналы" на детальных страницах
2. **Фильтрация** — чекбоксы для включения/выключения каналов
3. **LocalStorage** — сохранение выбранных каналов пользователем

**Логика фильтрации:**
```typescript
// Если канал выбран → показываем посты только от этого автора
const filteredItems = items.filter(item => 
  trackedChannels.includes(item.author)
);
```

---

## 🔄 Связь между файлами

### Главная страница (HomePage)

```
widgets.json → topByViews/topByTrend/topByReactions (массивы ID)
                       ↓
items.json → поиск элементов по ID
                       ↓
           отображение в виджетах
```

### Детальные страницы (NewsPage, ProductsPage и т.д.)

**NewsPage:**
```
items.json → filter(item => item.type === 'news')
                       ↓
tracked_channels.json → news[] (список каналов)
                       ↓
          отображение списка с фильтрацией
```

**ProductsPage/CreatorsPage:**
```
widgets.json → products.topByViews + topByTrend + topByReactions
                       ↓
       собираем уникальные ID
                       ↓
items.json → filter(item => uniqueIds.includes(item.id))
                       ↓
          отображение списка
```

---

## 📝 Правила заполнения данных

### 1. Уникальность ID
```json
// ❌ Плохо (дубликат)
{ "id": "post_1", ... },
{ "id": "post_1", ... }

// ✅ Хорошо
{ "id": "post_1", ... },
{ "id": "post_2", ... }
```

### 2. Консистентность типов
```json
// ❌ Плохо (новость на платформе TT)
{ "type": "news", "platform": "TT", ... }

// ✅ Хорошо
{ "type": "news", "platform": "NEWS", ... }
{ "type": "post", "platform": "TT", ... }
```

### 3. Длина текста
```json
// ❌ Плохо (слишком короткий)
{ "text": "Текст поста" }

// ✅ Хорошо (150+ символов для "Читать полностью")
{ "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris." }
```

### 4. Реалистичные метрики
```json
// ❌ Плохо (нереалистичные пропорции)
{ 
  "metrics": {
    "views": 1000,
    "reactions_total": 10000,
    "trend_score": 0.1
  }
}

// ✅ Хорошо (логичные соотношения)
{ 
  "metrics": {
    "views": 100000,    // Просмотров много
    "reactions_total": 5000,  // ~5% реакций от просмотров
    "trend_score": 1.5  // Высокий тренд
  }
}
```

### 5. Формат дат
```json
// ❌ Плохо
{ "createdAt": "07.10.2025 10:00" }
{ "createdAt": "2025-10-07" }

// ✅ Хорошо (ISO 8601)
{ "createdAt": "2025-10-07T10:00:00Z" }
```

### 6. Ссылки
```json
// ❌ Плохо (неполные URL)
{ "url": "example.com/post" }

// ✅ Хорошо
{ "url": "https://example.com/post" }
```

---

## 🔢 Рекомендуемые значения

### Метрики по типам контента

#### Новости (NEWS)
```json
{
  "views": 100000 - 500000,
  "reactions_total": 500 - 2000,
  "trend_score": 1.0 - 2.0
}
```

#### Посты Telegram (TG)
```json
{
  "views": 50000 - 200000,
  "reactions_total": 1000 - 5000,
  "trend_score": 0.8 - 1.8,
  "reposts": 500 - 2000,
  "comments": 100 - 800
}
```

#### Посты TikTok (TT)
```json
{
  "views": 500000 - 5000000,
  "reactions_total": 20000 - 200000,
  "trend_score": 1.2 - 2.0,
  "comments": 1000 - 10000
}
```

#### Посты Instagram (IG)
```json
{
  "views": 200000 - 2000000,
  "reactions_total": 10000 - 100000,
  "trend_score": 1.0 - 1.9,
  "comments": 500 - 5000
}
```

---

## 🛠️ Утилиты для работы с данными

### Форматирование чисел
```typescript
formatNumber(245000)     // → "245K"
formatNumber(1200000)    // → "1.2M"
formatNumber(850)        // → "850"
```

### Форматирование дат
```typescript
formatDate("2025-10-07T10:00:00Z")  // → "07.10.2025, 10:00"
```

### Валидация элемента
```typescript
function isValidItem(item: any): item is Item {
  return (
    typeof item.id === 'string' &&
    ['post', 'news'].includes(item.type) &&
    ['TG', 'TT', 'IG', 'NEWS'].includes(item.platform) &&
    typeof item.title === 'string' &&
    typeof item.text === 'string' &&
    typeof item.author === 'string' &&
    typeof item.url === 'string' &&
    typeof item.category === 'string' &&
    typeof item.metrics === 'object' &&
    typeof item.metrics.views === 'number' &&
    typeof item.metrics.reactions_total === 'number' &&
    typeof item.metrics.trend_score === 'number'
  );
}
```

---

## 📋 Чеклист для добавления нового контента

- [ ] Уникальный `id`
- [ ] Корректный `type` (post/news)
- [ ] Подходящая `platform` для типа
- [ ] Заголовок `title` (не пустой)
- [ ] Текст `text` (150+ символов)
- [ ] Автор `author` (существующий в tracked_channels)
- [ ] URL `url` (полный, с протоколом)
- [ ] Категория `category` (из списка CATEGORIES)
- [ ] Метрики `metrics` (реалистичные значения)
- [ ] Дата `createdAt` (ISO 8601, в пределах последних 90 дней для фильтра)
- [ ] Бейджи `badges` (опционально, из разрешенного списка)

---

## 🔍 Примеры запросов к данным

### Получить все новости
```typescript
const news = items.filter(item => item.type === 'news');
```

### Получить посты с категорией Fashion
```typescript
const fashionPosts = items.filter(item => 
  item.type === 'post' && item.category === 'Fashion'
);
```

### Получить топ-5 по просмотрам
```typescript
const top5 = items
  .sort((a, b) => b.metrics.views - a.metrics.views)
  .slice(0, 5);
```

### Получить посты за последнюю неделю
```typescript
const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
const recentPosts = items.filter(item => {
  if (!item.createdAt) return false;
  return new Date(item.createdAt) >= weekAgo;
});
```

---

**Версия документа:** 1.0.0  
**Дата:** 09.10.2025  
**Автор:** AI Assistant  
**Статус:** ✅ Актуальна

