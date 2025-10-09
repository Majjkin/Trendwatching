#!/bin/bash

# ============================================================================
# TREND WATCHING — Скрипт автоматического деплоя на сервер
# Версия: 1.1.0
# ============================================================================

set -e  # Остановка при ошибке

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Конфигурация сервера
SERVER_IP="94.183.184.171"
SERVER_USER="root"  # Замените на вашего пользователя
REMOTE_PATH="/var/www/trend-watching"  # Путь на сервере
PROJECT_PATH="/Users/mayalikhareva/UA"

echo -e "${GREEN}╔═══════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║       TREND WATCHING — Деплой на production сервер                ║${NC}"
echo -e "${GREEN}║                     v1.1.0 (Final)                                ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Проверка SSH ключа
echo -e "${YELLOW}→ Проверка доступа к серверу...${NC}"
if ! ssh -o ConnectTimeout=5 -o StrictHostKeyChecking=no "$SERVER_USER@$SERVER_IP" "echo 'SSH OK'" 2>/dev/null; then
    echo -e "${RED}✗ Ошибка: Не могу подключиться к серверу${NC}"
    echo -e "${YELLOW}  Убедитесь, что SSH ключ добавлен на сервер${NC}"
    echo -e "${YELLOW}  Команда: ssh-copy-id $SERVER_USER@$SERVER_IP${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Подключение к серверу успешно${NC}"
echo ""

# Шаг 1: Production сборка
echo -e "${YELLOW}→ Шаг 1/5: Создание production сборки...${NC}"
cd "$PROJECT_PATH"
npm run build
echo -e "${GREEN}✓ Сборка завершена${NC}"
echo ""

# Шаг 2: Создание архива
echo -e "${YELLOW}→ Шаг 2/5: Создание архива для загрузки...${NC}"
cd dist
tar -czf ../trend-watching-build.tar.gz .
cd ..
echo -e "${GREEN}✓ Архив создан: trend-watching-build.tar.gz${NC}"
echo ""

# Шаг 3: Загрузка на сервер
echo -e "${YELLOW}→ Шаг 3/5: Загрузка файлов на сервер...${NC}"
scp -o StrictHostKeyChecking=no trend-watching-build.tar.gz "$SERVER_USER@$SERVER_IP:/tmp/"
echo -e "${GREEN}✓ Файлы загружены${NC}"
echo ""

# Шаг 4: Распаковка на сервере
echo -e "${YELLOW}→ Шаг 4/5: Распаковка и установка на сервере...${NC}"
ssh -o StrictHostKeyChecking=no "$SERVER_USER@$SERVER_IP" << 'ENDSSH'
set -e

# Создание директории если не существует
mkdir -p /var/www/trend-watching

# Резервная копия (если есть старая версия)
if [ -d "/var/www/trend-watching/index.html" ]; then
    echo "   → Создание резервной копии..."
    mv /var/www/trend-watching /var/www/trend-watching.backup.$(date +%Y%m%d-%H%M%S)
    mkdir -p /var/www/trend-watching
fi

# Распаковка
echo "   → Распаковка файлов..."
tar -xzf /tmp/trend-watching-build.tar.gz -C /var/www/trend-watching

# Установка прав
echo "   → Установка прав доступа..."
chown -R www-data:www-data /var/www/trend-watching
chmod -R 755 /var/www/trend-watching

# Удаление временного архива
rm /tmp/trend-watching-build.tar.gz

echo "   ✓ Файлы установлены в /var/www/trend-watching"
ENDSSH
echo -e "${GREEN}✓ Установка завершена${NC}"
echo ""

# Шаг 5: Настройка Nginx
echo -e "${YELLOW}→ Шаг 5/5: Настройка Nginx...${NC}"
ssh -o StrictHostKeyChecking=no "$SERVER_USER@$SERVER_IP" << 'ENDSSH'
set -e

# Создание конфигурации Nginx
cat > /etc/nginx/sites-available/trend-watching << 'EOF'
server {
    listen 80;
    server_name 94.183.184.171;
    
    root /var/www/trend-watching;
    index index.html;
    
    # Gzip сжатие
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript;
    
    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Кэширование статики
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# Активация конфигурации
if [ ! -f /etc/nginx/sites-enabled/trend-watching ]; then
    ln -s /etc/nginx/sites-available/trend-watching /etc/nginx/sites-enabled/
fi

# Проверка конфигурации
nginx -t

# Перезагрузка Nginx
systemctl reload nginx

echo "   ✓ Nginx настроен и перезапущен"
ENDSSH
echo -e "${GREEN}✓ Nginx настроен${NC}"
echo ""

# Очистка локальных временных файлов
rm -f trend-watching-build.tar.gz

echo -e "${GREEN}╔═══════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║                   🎉 ДЕПЛОЙ ЗАВЕРШЕН!                             ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${GREEN}✓ Проект успешно развернут на сервере${NC}"
echo -e "${GREEN}✓ URL: http://94.183.184.171${NC}"
echo ""
echo -e "${YELLOW}Следующие шаги:${NC}"
echo -e "  1. Откройте http://94.183.184.171 в браузере"
echo -e "  2. Проверьте работу всех страниц"
echo -e "  3. Настройте SSL сертификат (опционально)"
echo ""

