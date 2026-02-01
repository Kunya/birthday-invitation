-- SQL скрипт для настройки базы данных в Supabase
-- Выполните этот скрипт в SQL Editor вашего проекта Supabase

-- Создание таблицы для хранения RSVP
CREATE TABLE IF NOT EXISTS rsvps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  attending BOOLEAN NOT NULL DEFAULT true,
  guests INTEGER NOT NULL DEFAULT 1,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Создание индексов для оптимизации запросов
CREATE INDEX IF NOT EXISTS idx_rsvps_event_id ON rsvps(event_id);
CREATE INDEX IF NOT EXISTS idx_rsvps_email ON rsvps(email);
CREATE INDEX IF NOT EXISTS idx_rsvps_created_at ON rsvps(created_at);

-- Включение Row Level Security (RLS) для безопасности
ALTER TABLE rsvps ENABLE ROW LEVEL SECURITY;

-- Политика: разрешаем всем читать RSVP (можно изменить для приватности)
CREATE POLICY "Allow public read access" ON rsvps
  FOR SELECT
  USING (true);

-- Политика: разрешаем всем вставлять новые RSVP
CREATE POLICY "Allow public insert" ON rsvps
  FOR INSERT
  WITH CHECK (true);

-- Опционально: политика для обновления (если нужно будет редактировать RSVP)
-- CREATE POLICY "Allow public update" ON rsvps
--   FOR UPDATE
--   USING (true)
--   WITH CHECK (true);

-- Комментарии к таблице
COMMENT ON TABLE rsvps IS 'Хранилище подтверждений участия (RSVP) для событий';
COMMENT ON COLUMN rsvps.event_id IS 'Уникальный идентификатор события';
COMMENT ON COLUMN rsvps.name IS 'Имя гостя';
COMMENT ON COLUMN rsvps.email IS 'Email гостя';
COMMENT ON COLUMN rsvps.attending IS 'Придёт ли гость на событие';
COMMENT ON COLUMN rsvps.guests IS 'Количество гостей (включая самого гостя)';
COMMENT ON COLUMN rsvps.message IS 'Дополнительное сообщение от гостя';

