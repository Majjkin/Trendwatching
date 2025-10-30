# 🚀 Руководство по деплою Trend Watching

## 📋 Содержание
1. [Подготовка к деплою](#подготовка-к-деплою)
2. [Локальный запуск](#локальный-запуск)
3. [Варианты деплоя](#варианты-деплоя)
4. [Проверка после деплоя](#проверка-после-деплоя)
5. [Troubleshooting](#troubleshooting)

---

## 🔧 Подготовка к деплою

### Системные требования
- Node.js >= 18.0.0
- npm >= 9.0.0
- Git

### Проверка версий
```bash
node --version
npm --version
git --version
```

### 1. Установка зависимостей
```bash
cd /Users/mayalikhareva/UA
npm install
```

### 2. Проверка кода
```bash
# Запуск линтера
npm run lint

# Исправление автоматических ошибок
npm run lint -- --fix
```

### 3. Тестовый билд
```bash
# Создание production билда
npm run build

# Проверка размера бандла
du -sh dist

# Локальный превью билда
npm run preview
# Откройте http://localhost:4173
```

---

## 💻 Локальный запуск

### Development режим
```bash
npm run dev
```
Приложение будет доступно по адресу: `http://localhost:5173`

### Development с сетевым доступом
```bash
npm run dev -- --host
```
Доступ с других устройств в локальной сети.

---

## 🌐 Варианты деплоя

### Вариант 1: Vercel (Рекомендуется)

#### Через Vercel CLI
```bash
# Установка Vercel CLI
npm install -g vercel

# Первый деплой
vercel

# Production деплой
vercel --prod
```

#### Через Git Integration
1. Зайдите на [vercel.com](https://vercel.com)
2. Импортируйте Git репозиторий
3. Настройки будут определены автоматически из `vite.config.ts`
4. Нажмите "Deploy"

**Environment Variables (если нужны):**
```
VITE_API_URL=https://your-api.com
```

---

### Вариант 2: Netlify

#### Через Netlify CLI
```bash
# Установка Netlify CLI
npm install -g netlify-cli

# Инициализация
netlify init

# Деплой
netlify deploy --prod
```

#### Через Git Integration
1. Зайдите на [netlify.com](https://netlify.com)
2. "New site from Git"
3. Выберите репозиторий
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

---

### Вариант 3: Custom Server (VPS/Dedicated)

#### Подготовка сервера
```bash
# На сервере: установка Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Установка nginx
sudo apt-get install nginx
```

#### Деплой через SSH
```bash
# 1. Билд локально
npm run build

# 2. Копирование на сервер
scp -r dist/* user@your-server:/var/www/trend-watching/

# 3. Настройка nginx
sudo nano /etc/nginx/sites-available/trend-watching
```

**Nginx конфигурация:**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/trend-watching;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Кэширование статики
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip сжатие
    gzip on;
    gzip_vary on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
}
```

```bash
# Активация конфига
sudo ln -s /etc/nginx/sites-available/trend-watching /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

### Вариант 4: Docker

**Dockerfile:**
```dockerfile
FROM node:18-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Команды:**
```bash
# Билд образа
docker build -t trend-watching .

# Запуск контейнера
docker run -p 80:80 trend-watching
```

---

## ✅ Проверка после деплоя

### Чек-лист функциональности

#### 1. Навигация
- [ ] Главная страница загружается
- [ ] Все вкладки в Header кликабельны
- [ ] Переходы между страницами работают
- [ ] Личный кабинет (👤) открывается

#### 2. Фильтры
- [ ] Период (День, Неделя, Месяц, 3 месяца)
- [ ] Площадка (Все, Telegram, TikTok, Instagram, VK, Youtube)
- [ ] Регион (Россия, Мир)
- [ ] Тональность (Все, Положительный, Нейтральный, Отрицательный)

#### 3. Страницы
- [ ] **Главная** - виджеты отображаются
- [ ] **PR** - новости загружаются
- [ ] **Performance** - идеи + Campaign Analytics
- [ ] **SMM** - вирусные посты + Emerging Trends
- [ ] **Коммерция** - товары с метриками
- [ ] **Блогеры** - таблица + Блогер дня
- [ ] **Конкуренты** - новости конкурентов
- [ ] **Исследования** - презентации
- [ ] **Личный кабинет** - избранное + рекомендации

#### 4. Campaign Analytics (Performance)
- [ ] Блок "Активные кампании" отображается
- [ ] Карточки кампаний показывают метрики
- [ ] Прогресс-бары работают корректно
- [ ] Быстрая навигация работает
- [ ] Кнопки "Активные кампании" и "Отслеживаемые каналы" кликабельны
- [ ] Smooth scroll к секциям работает

#### 5. Мобильная версия
- [ ] Header адаптивный
- [ ] Фильтры в 2 строки
- [ ] Карточки адаптируются к ширине
- [ ] Сетки переходят в 1 колонку

---

## 🐛 Troubleshooting

### Проблема: Пустые ленты контента

**Причина:** Устаревшие даты в mock данных или кэширование

**Решение:**
```bash
# Очистка кэша браузера: Cmd+Shift+R (Mac) или Ctrl+Shift+R (Windows)

# Или проверьте даты в данных
# Все createdAt должны быть актуальными (последние 7 дней)
```

### Проблема: 404 при обновлении страницы

**Причина:** SPA роутинг не настроен на сервере

**Решение для Nginx:**
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

**Решение для Vercel/Netlify:**
Создайте `vercel.json` или `_redirects` (делается автоматически)

### Проблема: Медленная загрузка

**Решение:**
1. Проверьте размер бандла: `npm run build`
2. Включите gzip сжатие на сервере
3. Настройте кэширование статики
4. Используйте CDN для статических ресурсов

### Проблема: TypeScript ошибки при билде

**Решение:**
```bash
# Проверка типов
npm run type-check

# Если нужно - игнорировать для билда
# В vite.config.ts добавьте:
# build: { rollupOptions: { onwarn: () => {} } }
```

---

## 📊 Мониторинг после деплоя

### Метрики для отслеживания
1. **Performance:**
   - Время загрузки (Lighthouse)
   - First Contentful Paint (FCP)
   - Time to Interactive (TTI)

2. **Errors:**
   - Console errors (Browser DevTools)
   - Network errors (Failed requests)

3. **Usage:**
   - Google Analytics (если подключен)
   - Количество посещений по страницам

### Инструменты
```bash
# Lighthouse audit
npm install -g lighthouse
lighthouse https://your-domain.com --view

# Bundle analyzer
npm run build -- --analyze
```

---

## 🔐 Security Checklist

- [ ] HTTPS включен
- [ ] Environment variables защищены
- [ ] API ключи не в коде (только в env)
- [ ] CORS настроен корректно (если есть API)
- [ ] Headers безопасности настроены (CSP, X-Frame-Options)

---

## 📞 Поддержка

### Полезные ссылки
- [Vite Documentation](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

### Контакты
- Email: support@trend-watching.com
- Slack: #trend-watching-dev

---

## 🎉 Готово!

После успешного деплоя:
1. Сообщите команде
2. Обновите документацию
3. Создайте tag в Git: `git tag v1.0.0 && git push --tags`
4. Отпразднуйте запуск! 🥳

---

**Последнее обновление:** 30 октября 2025
**Версия:** 1.0.0
**Статус:** ✅ Ready for Production

