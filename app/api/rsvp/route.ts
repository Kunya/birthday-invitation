import { NextRequest, NextResponse } from 'next/server'
import { supabase, RSVPRecord } from '@/lib/supabase'
import { RSVPData } from '@/types/event'

// Временное хранилище в памяти (для тестирования без Supabase)
// В продакшене это будет заменено на Supabase
let rsvpStorage: RSVPRecord[] = []

export async function POST(request: NextRequest) {
  try {
    const data: RSVPData = await request.json()

    // Валидация
    if (!data.name || !data.eventId) {
      return NextResponse.json(
        { error: 'Пожалуйста, заполните все обязательные поля' },
        { status: 400 }
      )
    }

    const rsvpRecord: RSVPRecord = {
      event_id: data.eventId,
      name: data.name,
      email: null,
      attending: data.attending,
      guests: data.attending ? data.guests : 0,
      message: data.message || null,
      created_at: new Date().toISOString(),
    }

    // Попытка сохранить в Supabase, если настроено
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      try {
        const { error } = await supabase
          .from('rsvps')
          .insert([rsvpRecord])

        if (error) {
          console.error('Supabase error:', error)
          // Fallback на локальное хранилище
          rsvpStorage.push(rsvpRecord)
        }
      } catch (err) {
        console.error('Supabase connection error:', err)
        // Fallback на локальное хранилище
        rsvpStorage.push(rsvpRecord)
      }
    } else {
      // Используем локальное хранилище, если Supabase не настроен
      rsvpStorage.push(rsvpRecord)
    }

    return NextResponse.json(
      { success: true, message: 'Ваше подтверждение успешно отправлено!' },
      { status: 200 }
    )
  } catch (error) {
    console.error('RSVP API error:', error)
    return NextResponse.json(
      { error: 'Произошла ошибка при обработке запроса' },
      { status: 500 }
    )
  }
}

// GET endpoint для получения всех RSVP (для админ-панели в будущем)
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const eventId = searchParams.get('eventId')

  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const { data, error } = await supabase
        .from('rsvps')
        .select('*')
        .eq('event_id', eventId || '')

      if (error) throw error
      return NextResponse.json({ rsvps: data || [] })
    } else {
      const filtered = eventId
        ? rsvpStorage.filter((r) => r.event_id === eventId)
        : rsvpStorage
      return NextResponse.json({ rsvps: filtered })
    }
  } catch (error) {
    console.error('GET RSVP error:', error)
    return NextResponse.json(
      { error: 'Произошла ошибка при получении данных' },
      { status: 500 }
    )
  }
}

