import { createClient } from '@supabase/supabase-js'

// Эти значения нужно будет добавить в .env.local после создания проекта в Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Валидация переменных окружения
if (!supabaseUrl || supabaseUrl === 'your_supabase_project_url') {
  console.error('❌ NEXT_PUBLIC_SUPABASE_URL не настроен в .env.local')
  console.error('Получите URL проекта в Supabase: Settings → API → Project URL')
}

if (!supabaseAnonKey || supabaseAnonKey === 'your_supabase_anon_key') {
  console.error('❌ NEXT_PUBLIC_SUPABASE_ANON_KEY не настроен в .env.local')
  console.error('Получите anon key в Supabase: Settings → API → anon public key')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Типы для базы данных
export interface RSVPRecord {
  id?: string
  event_id: string
  name: string
  email?: string | null
  attending: boolean
  guests: number
  message?: string
  created_at?: string
}

