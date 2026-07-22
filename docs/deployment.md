# Деплой на VPS

Сайт — фронтенд (Vite/React, статическая сборка) + маленький бэкенд (`server/`, Express, без БД —
JSON-файлы на диске). На VPS Nginx отдаёт статику и проксирует `/api/*` на Node-процесс.

## Требования

- Node.js ≥ 20.6 (используется встроенный `process.loadEnvFile`)
- Nginx (или другой реверс-прокси)

## 1. Пароль администратора

Пароль нигде не хранится в открытом виде — только hex-хеш (scrypt) в `.env` на сервере.

```
npx tsx server/scripts/hashPassword.ts 'ваш-пароль'
```

Скопируйте вывод (`salt:hash`) в `.env` (по образцу `.env.example`, сам файл в `.gitignore` —
создаётся только на сервере):

```
ADMIN_USERNAME=...
ADMIN_PASSWORD_HASH=...
PORT=4000
NODE_ENV=production
```

## 2. Сборка и установка

```
npm ci
npm run build        # -> dist/ (статика фронтенда)
```

`server/` собирать не нужно — он запускается напрямую через `tsx` (уже в devDependencies).

## 3. Запуск бэкенда как сервиса

Сессии администратора хранятся в памяти процесса — рестарт/деплой разлогинивает админа,
это ожидаемо для одного аккаунта. Данные сюжетов (`server/data/stories/*.json`) при этом не теряются.

Пример systemd-юнита (`/etc/systemd/system/study-herald-api.service`):

```ini
[Unit]
Description=The Study Herald API
After=network.target

[Service]
WorkingDirectory=/path/to/my-english-newspaper
ExecStart=/usr/bin/npx tsx server/src/index.ts
Restart=on-failure
EnvironmentFile=/path/to/my-english-newspaper/.env

[Install]
WantedBy=multi-user.target
```

```
sudo systemctl enable --now study-herald-api
```

(Вместо systemd подойдёт и `pm2 start "npx tsx server/src/index.ts" --name study-herald-api`.)

## 4. Nginx

Статика — из `dist/`, `/api/*` — на Node (порт из `.env`, по умолчанию 4000):

```nginx
server {
    listen 80;
    server_name example.com;

    root /path/to/my-english-newspaper/dist;
    index index.html;

    location /api/ {
        proxy_pass http://127.0.0.1:4000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # HashRouter — все не-/api пути отдают index.html
    location / {
        try_files $uri /index.html;
    }
}
```

Добавьте HTTPS (например, через certbot) — `NODE_ENV=production` включает `Secure` у сессионной
куки, без HTTPS кука не будет ставиться браузером.

## Что не поддерживается офлайн

Сборка всё ещё однофайловая (`vite-plugin-singlefile`) и `dist/index.html` можно открыть двойным
кликом (`file://`) — но это работает только для встроенной статьи (Venice Biennale), которая лежит
в коде. Админка и сюжеты, добавленные через неё, требуют бэкенд по HTTP(S) — под `file://` они
корректно показываются как недоступные, а не ломают страницу.
