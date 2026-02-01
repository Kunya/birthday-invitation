# 🎉 Приглашение на день рождения

Минималистичное веб-приложение для создания и управления приглашениями на события с функцией подтверждения участия (RSVP).

## ✨ Функционал

- 📅 Отображение информации о событии (дата, время, место, описание)
- 🖼️ Красивое изображение для настроения
- ✅ Форма подтверждения участия (RSVP)
- 👥 Указание количества гостей
- 💾 Сохранение ответов в базе данных

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка базы данных (опционально)

#### Вариант A: Использование Supabase (рекомендуется)

1. Создайте аккаунт на [supabase.com](https://supabase.com)
2. Создайте новый проект
3. В SQL Editor выполните следующий запрос для создания таблицы:

```sql
CREATE TABLE rsvps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  attending BOOLEAN NOT NULL DEFAULT true,
  guests INTEGER NOT NULL DEFAULT 1,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Создаём индексы для быстрого поиска
CREATE INDEX idx_rsvps_event_id ON rsvps(event_id);
CREATE INDEX idx_rsvps_email ON rsvps(email);
```

4. Скопируйте `.env.example` в `.env.local` и заполните значения:

```bash
cp .env.example .env.local
```

5. Добавьте в `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL` - URL вашего проекта
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Anon key из настроек проекта

#### Вариант B: Без базы данных (для тестирования)

Приложение будет работать с временным хранилищем в памяти. Данные не сохранятся после перезапуска сервера.

### 3. Настройка информации о событии

Откройте `app/page.tsx` и измените объект `eventData`:

```typescript
const eventData: EventData = {
  title: 'День рождения! 🎉',
  description: 'Ваше описание...',
  date: '2024-12-15', // YYYY-MM-DD
  time: '18:00',
  location: 'Адрес места проведения',
  image: 'https://...', // URL изображения или '/images/photo.jpg'
}
```

### 4. Запуск приложения

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## 📦 Деплой

### Vercel (рекомендуется)

1. Установите [Vercel CLI](https://vercel.com/cli) или используйте веб-интерфейс
2. Подключите ваш репозиторий к Vercel
3. Добавьте переменные окружения в настройках проекта:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Деплой произойдёт автоматически

### Другие платформы

Приложение можно задеплоить на:
- **Netlify** - аналогично Vercel
- **Railway** - с поддержкой PostgreSQL
- **Render** - с поддержкой PostgreSQL
- Любой хостинг с поддержкой Node.js

## 🎨 Кастомизация

### Изменение цветов

Отредактируйте `tailwind.config.js` для изменения цветовой схемы.

### Изменение стилей

Основные стили находятся в `app/globals.css`. Компоненты используют Tailwind CSS классы.

### Добавление изображения

1. Поместите изображение в `public/images/`
2. Обновите `image` в `eventData` на `/images/your-image.jpg`

## 🔧 Архитектура

- **Frontend**: Next.js 14 (App Router) + React + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL) или временное хранилище
- **Deployment**: Vercel (или любая платформа с поддержкой Next.js)

## 📊 Масштабирование для сервиса

Для превращения в сервис для других пользователей:

1. **Мультитенантность**: Добавьте систему пользователей и событий
2. **Уникальные ссылки**: Генерируйте уникальные URL для каждого события
3. **Админ-панель**: Создайте интерфейс для просмотра RSVP
4. **Экспорт данных**: Добавьте возможность экспорта списка гостей
5. **Уведомления**: Email-уведомления о новых RSVP
6. **Аналитика**: Отслеживание просмотров и конверсий

## 📝 Лицензия

MIT

## 🤝 Поддержка

Если у вас возникли вопросы или проблемы, создайте issue в репозитории.

