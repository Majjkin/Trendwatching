# 🚀 Быстрый старт — Trend watching

## ⚡ За 30 секунд

```bash
# 1. Установка зависимостей
npm install

# 2. Запуск приложения
npm run dev

# 3. Открыть в браузере
# → http://localhost:5174
```

Готово! 🎉

---

## 📋 Что уже работает

### ✅ Главная страница (`/`)
- 5 виджетов контента
- Переключение вкладок (Просмотры / Тренд-скор / Реакции)
- Поиск по всему контенту
- Фильтр по категориям

### ✅ Детальные страницы
- `/news` — PR & Digital PR (13 новостей)
- `/perf` — Performance (11 постов)
- `/smm` — SMM & Креатив (5 постов)
- `/products` — Закупки (11 товаров)
- `/creators` — Блогеры (11 авторов)

### ✅ Глобальные фильтры (в шапке)
- **Период:** День / Неделя / Месяц / 3 месяца
- **Площадка:** Все / Telegram / TikTok / Instagram / СМИ
- **Регион:** Россия / Мир

### ✅ Функции карточек
- Разворачивание полного текста ("Читать полностью")
- Переход к оригиналу
- Генерация похожего контента
- Сохранение в CSV

### ✅ Специальные фичи
- "Смотреть все" на детальных страницах (10 → все)
- Отслеживаемые каналы с чекбоксами
- Бейджи (Новость часа, Автор дня)
- Плавные анимации (Framer Motion)

---

## 🎯 Основные команды

```bash
# Разработка
npm run dev          # Запуск dev-сервера (localhost:5174)

# Production
npm run build        # Сборка для production
npm run preview      # Предпросмотр production-сборки

# Очистка
rm -rf node_modules  # Удалить зависимости
npm install          # Переустановить зависимости
```

---

## 📁 Структура проекта (коротко)

```
UA/
├── public/data/              # Моковые данные (JSON)
│   ├── items.json            # 33 элемента (13 новостей + 20 постов)
│   ├── widgets.json          # Конфигурация виджетов
│   └── tracked_channels.json # Отслеживаемые каналы
│
├── src/
│   ├── components/           # React компоненты (20+)
│   ├── routes/               # Страницы (6)
│   ├── lib/                  # Утилиты
│   ├── store/                # Zustand store
│   └── types/                # TypeScript типы
│
└── [Документация - 6 MD файлов]
```

---

## 📚 Документация

### Основные файлы:

1. **README.md** (15 KB) — главная документация
2. **ARCHITECTURE.md** (23 KB) — архитектура проекта
3. **DATA_STRUCTURE.md** (17 KB) — структура данных
4. **DEPLOYMENT.md** (11 KB) — развертывание
5. **PROJECT_INFO.md** (15 KB) — информация о проекте
6. **DOCS_INDEX.md** (12 KB) — индекс документации

### С чего начать?
→ Читайте **DOCS_INDEX.md** для навигации по всей документации

---

## 🛠 Частые задачи

### Добавить новый пост/новость

1. Откройте `public/data/items.json`
2. Добавьте новый объект:
   ```json
   {
     "id": "post_new",
     "type": "post",
     "platform": "TT",
     "title": "Заголовок",
     "text": "Текст поста (150+ символов для 'Читать полностью')",
     "author": "@username",
     "url": "https://example.com",
     "category": "Fashion",
     "metrics": {
       "views": 100000,
       "reactions_total": 5000,
       "trend_score": 1.5
     },
     "createdAt": "2025-10-09T10:00:00Z"
   }
   ```
3. Сохраните файл
4. Перезагрузите страницу в браузере

### Изменить порт

Откройте `vite.config.ts`:
```typescript
export default defineConfig({
  server: {
    port: 5175, // Ваш порт
    host: true
  }
})
```

### Добавить новую категорию

1. Откройте `src/components/filters/CategoryChips.tsx`
2. Добавьте в массив `CATEGORIES`:
   ```typescript
   export const CATEGORIES = [
     'Fashion', 'Beauty', 'Food', 'Home', 'Electronics', 
     'Kids', 'Sports', 'Travel', 'Ecom', 'Health',
     'YourCategory' // <- новая категория
   ];
   ```

---

## 🐛 Решение проблем

### Проблема: "npm install" не работает
```bash
# Удалите старые файлы
rm -rf node_modules package-lock.json

# Переустановите
npm install
```

### Проблема: Порт 5174 занят
```bash
# Найдите процесс
lsof -ti:5174

# Убейте процесс
kill -9 $(lsof -ti:5174)

# Или измените порт в vite.config.ts
```

### Проблема: Изменения не применяются
```bash
# Остановите сервер (Ctrl+C)
# Очистите кэш
rm -rf node_modules/.vite

# Перезапустите
npm run dev
```

### Проблема: TypeScript ошибки
```bash
# Проверьте типы
npx tsc --noEmit

# Переустановите зависимости
npm ci
```

---

## 🎨 Кастомизация

### Изменить цвета

Откройте `tailwind.config.js`:
```javascript
colors: {
  tiktok: {
    red: '#FE2C55',    // Основной акцент
    blue: '#25F4EE',   // Дополнительный
    gray: {
      50: '#FAFAFA',   // Фон
      // ...
    }
  }
}
```

### Изменить шрифт

Откройте `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['Your Font', 'system-ui', 'sans-serif'],
},
```

И `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font:wght@300;400;500;600;700&display=swap');
```

---

## 📦 Архив проекта

Создан архив:
```
/Users/mayalikhareva/UA-trend-watching-20251009-131830.tar.gz (91 KB)
```

### Распаковка:
```bash
tar -xzf UA-trend-watching-20251009-131830.tar.gz
cd UA
npm install
npm run dev
```

---

## ✅ Чек-лист перед работой

- [ ] Node.js >= 18.0.0 установлен
- [ ] npm >= 9.0.0 установлен
- [ ] Порт 5174 свободен (или изменен в конфиге)
- [ ] Зависимости установлены (`npm install`)
- [ ] Dev-сервер запущен (`npm run dev`)
- [ ] Браузер открыт на `http://localhost:5174`

---

## 🎯 Следующие шаги

1. ✅ **Запустите проект** — `npm run dev`
2. ✅ **Откройте в браузере** — `http://localhost:5174`
3. ✅ **Изучите интерфейс** — пощелкайте по всем страницам
4. ✅ **Протестируйте фильтры** — попробуйте разные комбинации
5. ✅ **Прочитайте документацию** — начните с `DOCS_INDEX.md`
6. ✅ **Начните разработку** — добавьте свои фичи

---

## 📞 Справка

### Горячие клавиши (в браузере)
- `Cmd/Ctrl + R` — перезагрузить страницу
- `F12` — открыть консоль разработчика
- `Cmd/Ctrl + Shift + R` — жесткая перезагрузка (без кэша)

### Полезные ссылки
- **React:** https://react.dev
- **TypeScript:** https://www.typescriptlang.org
- **Vite:** https://vitejs.dev
- **Tailwind CSS:** https://tailwindcss.com
- **React Router:** https://reactrouter.com
- **Zustand:** https://github.com/pmndrs/zustand
- **Framer Motion:** https://www.framer.com/motion

---

## 🚀 Статус проекта

**✅ Полностью готов к использованию!**

- ✅ Все страницы работают
- ✅ Все фильтры работают
- ✅ Все компоненты работают
- ✅ Данные загружаются
- ✅ Анимации плавные
- ✅ Нет ошибок в консоли
- ✅ Production ready

---

**Проект:** Trend watching  
**Версия:** 1.0.0  
**Дата:** 09.10.2025  
**Порт:** 5174  
**Статус:** 🟢 Online

---

💡 **Совет:** Держите этот файл под рукой для быстрого доступа к основным командам!

🎉 **Удачной разработки!**

