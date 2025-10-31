# 🚀 Пошаговая инструкция по деплою на сервер 94.183.184.171

## ✅ Шаг 1: Проверка SSH доступа

```bash
ssh root@94.183.184.171
```

Если подключение работает без пароля - всё готово! Выйдите из SSH (`exit`).

---

## ✅ Шаг 2: Сборка проекта (если еще не собрано)

```bash
cd /Users/mayalikhareva/UA
npm run build
```

Дождитесь завершения. Должно появиться сообщение: `✓ built in X.XXs`

---

## ✅ Шаг 3: Создание архива для загрузки

```bash
cd /Users/mayalikhareva/UA/dist
tar -czf ../trend-watching-build.tar.gz .
cd ..
```

Проверьте, что архив создан:
```bash
ls -lh trend-watching-build.tar.gz
```

---

## ✅ Шаг 4: Загрузка архива на сервер

```bash
scp /Users/mayalikhareva/UA/trend-watching-build.tar.gz root@94.183.184.171:/tmp/
```

Дождитесь завершения загрузки.

---

## ✅ Шаг 5: Подключение к серверу и установка

```bash
ssh root@94.183.184.171
```

После подключения выполните следующие команды **на сервере**:

### 5.1. Создание директории для проекта

```bash
mkdir -p /var/www/trend-watching
```

### 5.2. Резервная копия (если есть старая версия)

```bash
if [ -f "/var/www/trend-watching/index.html" ]; then
    echo "Создаю резервную копию..."
    mv /var/www/trend-watching /var/www/trend-watching.backup.$(date +%Y%m%d-%H%M%S)
    mkdir -p /var/www/trend-watching
fi
```

### 5.3. Распаковка архива

```bash
echo "Распаковываю файлы..."
tar -xzf /tmp/trend-watching-build.tar.gz -C /var/www/trend-watching
```

### 5.4. Установка прав доступа

```bash
chown -R www-data:www-data /var/www/trend-watching
chmod -R 755 /var/www/trend-watching
```

### 5.5. Проверка установки

```bash
ls -la /var/www/trend-watching/
```

Должны увидеть файлы: `index.html`, `assets/`, `data/` и т.д.

### 5.6. Удаление временного архива

```bash
rm /tmp/trend-watching-build.tar.gz
```

---

## ✅ Шаг 6: Настройка Nginx

**Всё ещё на сервере**, выполните:

### 6.1. Создание конфигурации Nginx

```bash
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
```

### 6.2. Активация конфигурации

```bash
# Удаляем старую ссылку если есть
rm -f /etc/nginx/sites-enabled/trend-watching

# Создаем новую ссылку
ln -s /etc/nginx/sites-available/trend-watching /etc/nginx/sites-enabled/
```

### 6.3. Проверка конфигурации Nginx

```bash
nginx -t
```

Должно быть: `nginx: configuration file /etc/nginx/nginx.conf test is successful`

### 6.4. Перезагрузка Nginx

```bash
systemctl reload nginx
```

Или если reload не работает:
```bash
systemctl restart nginx
```

### 6.5. Проверка статуса Nginx

```bash
systemctl status nginx
```

Должен быть статус: `active (running)`

### 6.6. Выход с сервера

```bash
exit
```

---

## ✅ Шаг 7: Проверка работы сайта

Откройте в браузере:
```
http://94.183.184.171
```

Должна загрузиться главная страница Trend Watching.

---

## ⚠️ Если что-то не работает

### Проблема: Страница не загружается

**Проверьте:**

1. Nginx запущен:
   ```bash
   ssh root@94.183.184.171 "systemctl status nginx"
   ```

2. Файлы на месте:
   ```bash
   ssh root@94.183.184.171 "ls -la /var/www/trend-watching/"
   ```

3. Конфигурация Nginx активна:
   ```bash
   ssh root@94.183.184.171 "ls -la /etc/nginx/sites-enabled/ | grep trend-watching"
   ```

4. Логи Nginx:
   ```bash
   ssh root@94.183.184.171 "tail -n 50 /var/log/nginx/error.log"
   ```

### Проблема: 404 ошибка при переходе по страницам

**Решение:** Убедитесь, что в конфигурации Nginx есть:
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### Проблема: Файлы не найдены

**Решение:** Проверьте права доступа:
```bash
ssh root@94.183.184.171 "chown -R www-data:www-data /var/www/trend-watching && chmod -R 755 /var/www/trend-watching"
```

---

## 📦 Загрузка документации на сервер (опционально)

```bash
# Создание директории для документации
ssh root@94.183.184.171 "mkdir -p /var/www/trend-watching/docs"

# Загрузка архива документации
scp /Users/mayalikhareva/Desktop/trend-watching-architecture.zip root@94.183.184.171:/var/www/trend-watching/docs/
```

---

## ✅ Готово!

После выполнения всех шагов сайт должен быть доступен по адресу:
**http://94.183.184.171**

