# Руководство по развертыванию Trend watching

## 🚀 Локальное развертывание

### Предварительные требования

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

### Шаг 1: Клонирование проекта

```bash
# Если проект в Git
git clone <repository-url>
cd UA

# Или просто перейдите в директорию проекта
cd /path/to/UA
```

### Шаг 2: Установка зависимостей

```bash
npm install
```

Это установит все необходимые пакеты:
- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router 7
- Zustand
- Framer Motion
- Lucide Icons
- и другие

### Шаг 3: Запуск dev-сервера

```bash
npm run dev
```

Приложение запустится на порту **5174**:
```
➜  Local:   http://localhost:5174/
➜  Network: http://192.168.x.x:5174/
```

Откройте браузер и перейдите по адресу `http://localhost:5174`

### Изменение порта (опционально)

Если порт 5174 занят, измените в `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    port: 5175, // Ваш порт
    host: true
  }
})
```

---

## 📦 Production сборка

### Шаг 1: Сборка проекта

```bash
npm run build
```

Это создаст оптимизированную production-сборку в папке `/dist`:
- Минификация CSS и JS
- Tree-shaking неиспользуемого кода
- Оптимизация изображений
- Source maps (опционально)

### Шаг 2: Предпросмотр production-сборки

```bash
npm run preview
```

Локальный сервер запустится для тестирования production-версии.

### Шаг 3: Развертывание

Содержимое папки `/dist` готово к размещению на любом статическом хостинге:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Nginx/Apache

---

## 🌐 Развертывание на Vercel

### Вариант 1: Через CLI

```bash
# Установка Vercel CLI
npm i -g vercel

# Логин
vercel login

# Деплой
vercel

# Production деплой
vercel --prod
```

### Вариант 2: Через Git

1. Создайте репозиторий на GitHub
2. Залейте код:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
3. Подключите репозиторий к Vercel через UI
4. Настройки деплоя:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

---

## 🌐 Развертывание на Netlify

### Вариант 1: Drag & Drop

1. Соберите проект: `npm run build`
2. Перейдите на [Netlify](https://app.netlify.com)
3. Перетащите папку `/dist` в окно деплоя

### Вариант 2: Через CLI

```bash
# Установка Netlify CLI
npm i -g netlify-cli

# Логин
netlify login

# Деплой
netlify deploy

# Production деплой
netlify deploy --prod
```

### Конфигурация (netlify.toml)

Создайте файл `netlify.toml` в корне проекта:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 🐳 Развертывание с Docker

### Создание Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Конфигурация Nginx (nginx.conf)

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Кэширование статики
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Сборка и запуск

```bash
# Сборка образа
docker build -t trend-watching .

# Запуск контейнера
docker run -d -p 80:80 trend-watching
```

---

## 📊 Переменные окружения

Проект использует **только frontend**, поэтому переменные окружения не требуются для MVP.

Если в будущем потребуется API:

Создайте `.env`:
```bash
VITE_API_URL=https://api.example.com
VITE_API_KEY=your_api_key
```

Доступ в коде:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 🔧 Настройка CI/CD

### GitHub Actions

Создайте `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 🛠 Оптимизация Production

### 1. Включение gzip/brotli

Для Nginx:
```nginx
gzip on;
gzip_vary on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
```

### 2. Предзагрузка критичных ресурсов

В `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preload" href="/src/main.tsx" as="script">
```

### 3. Анализ bundle size

```bash
npm run build -- --mode analyze
```

Откроет визуализацию размера бандла.

---

## 📈 Мониторинг и аналитика

### Google Analytics (опционально)

Добавьте в `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Sentry для отслеживания ошибок

```bash
npm install @sentry/react @sentry/tracing
```

В `main.tsx`:
```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

---

## 🔒 Безопасность

### Content Security Policy

Добавьте в `index.html`:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
               font-src 'self' https://fonts.gstatic.com;">
```

### HTTPS

Всегда используйте HTTPS в production. Большинство хостингов (Vercel, Netlify) предоставляют SSL бесплатно.

---

## 🧪 Тестирование перед деплоем

### Чеклист

- [ ] `npm run build` проходит без ошибок
- [ ] `npm run preview` показывает корректную версию
- [ ] Все страницы доступны (/, /news, /perf, /smm, /products, /creators)
- [ ] Фильтры работают (поиск, категории, период, площадка, регион)
- [ ] Навигация работает (клики по меню)
- [ ] "Смотреть все" работает на детальных страницах
- [ ] CSV экспорт работает
- [ ] Модальное окно генератора открывается
- [ ] Нет ошибок в консоли браузера
- [ ] Responsive (если применимо)

### Проверка размера бандла

```bash
npm run build
ls -lh dist/assets/
```

Ожидаемые размеры:
- **JS:** ~200-400 KB (gzipped)
- **CSS:** ~10-20 KB (gzipped)

---

## 📝 Обновление проекта

### Обновление зависимостей

```bash
# Проверка устаревших пакетов
npm outdated

# Обновление всех зависимостей
npm update

# Обновление конкретного пакета
npm install react@latest react-dom@latest
```

### Миграция между версиями

1. Создайте резервную копию
2. Обновите зависимости
3. Запустите `npm run build`
4. Проверьте в dev режиме
5. Протестируйте все функции
6. Задеплойте

---

## 🐛 Troubleshooting

### Проблема: "Cannot find module '@/...'"

**Решение:**
Проверьте `tsconfig.app.json`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

И `vite.config.ts`:
```typescript
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})
```

### Проблема: Tailwind классы не работают

**Решение:**
1. Проверьте `tailwind.config.js`:
   ```javascript
   content: [
     "./index.html",
     "./src/**/*.{js,ts,jsx,tsx}",
   ]
   ```
2. Перезапустите dev-сервер

### Проблема: Routing не работает в production

**Решение:**
Настройте fallback на `index.html` в конфигурации сервера (см. примеры Nginx/Netlify выше).

---

## 📞 Поддержка

При возникновении проблем:
1. Проверьте консоль браузера (F12)
2. Проверьте логи сборки (`npm run build`)
3. Убедитесь, что используется Node.js >= 18
4. Очистите кэш: `rm -rf node_modules package-lock.json && npm install`

---

**Версия документа:** 1.0.0  
**Дата:** 09.10.2025  
**Статус:** ✅ Готов к использованию

