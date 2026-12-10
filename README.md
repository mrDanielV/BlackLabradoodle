# blacklabradoodle

Проект состоит из двух независимых приложений:

| Часть     | Стек                  | Каталог     | Домен / адрес               |
|-----------|-----------------------|-------------|-----------------------------|
| Бэкенд    | PHP 8.3, Yii2, Apache | `backend/`  | `http://blacklab-api.local` |
| Фронтенд  | React 19, Vite        | `frontend/` | `http://localhost:5173`     |

- **HTTP-API.** Бэкенд отдаёт JSON-эндпоинты `/api/home` и `/api/tracks`.
- **Прокси Vite.** Запросы фронтенда `/api/...` проксируются на `http://blacklab-api.local` (`frontend/vite.config.js`). Поэтому в клиенте относительные пути и не нужен CORS.

## Требования
- OSPanel с **Apache** и **PHP-8.3**
- **Node.js** (LTS) + npm
- Composer-зависимости бэкенда в `backend/vendor` (если нет: `cd backend && composer install`)

## Запуск локально
Оба приложения работают одновременно.

### 1. Бэкенд (OSPanel)
1. Запусти **Apache** и **PHP-8.3**.
   - MySQL не нужен: эндпоинты читают JSON из `backend/data/`.
2. Проект **blacklab-api.local** подхватывается из `backend/.osp/project.ini` (web root = `backend\web`).
3. Проверь `http://blacklab-api.local`.
> Хосты уже в `C:\Windows\System32\drivers\etc\hosts` (`127.0.1.11 blacklab-api.local`).

### 2. Фронтенд (терминал)
```powershell
cd frontend
npm install
npm run dev
```
Открой **`http://localhost:5173`** (не домен бэкенда, иначе прокси не сработает).

## API
| Метод | URL           | Действие     |
|-------|---------------|--------------|
| GET   | `/api/home`   | `api/home`   |
| GET   | `/api/tracks` | `api/tracks` |

Заголовок `Authorization: Brier blv001` (задан в `ApiController.php` и `frontend/src/utils/api.js`, должны совпадать досимвольно; иначе 401).

Ответ ожидается в виде `{ "success": true, "data": { ... } }`.

## Частые проблемы
| Симптом | Решение |
|---------|---------|
| 401 Unauthorized | Сверь токен `Brier blv001` в `ApiController.php` и `api.js` |
| `/api/*` не идут | Открывай `http://localhost:5173` |
| Прокси не работает после правки `vite.config.js` | Перезапусти `npm run dev` |
| Домен бэкенда не открывается | Запущены ли Apache + PHP-8.3, виден ли проект в OSPanel |
| Данные не видны при успешном запросе | Формат ответа не `{success, data}` — смотри Network |

## Команды фронтенда
```powershell
cd frontend
npm run dev      # dev + прокси
npm run build    # сборка в dist/
npm run preview  # предпросмотр сборки
npm run lint     # ESLint
```