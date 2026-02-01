'use client'

import { useState } from 'react'
import Image from 'next/image'
import RSVPForm from '@/components/RSVPForm'
import { EventData } from '@/types/event'

// Конфигурация события - легко изменить под ваше событие
const eventData: EventData = {
  title: 'В о д о л е й Д Р! 🎉',
  description: `Привет! 
  Соберёмся во дворе, там есть дровяная печь и грилль.
  Да, точно будет пицца и шашлындос.
  Для детей среднего возраста будет организован квест. 
  А для самых старших детей будет винишко!`,
  date: '2025-02-21',
  time: '17:00 - 23:00',
  location: '"Двор", ул. Новаторов, вл40к16с1',
  location_link: "https://yandex.ru/maps/-/CPAZB0J3",
  image: '/images/Водолейдр.jpg',
  // Альтернативно можно использовать локальное изображение:
  // image: '/images/birthday.jpg',
}

export default function Home() {
  const [showRSVP, setShowRSVP] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleRSVPSuccess = () => {
    setSubmitted(true)
    setShowRSVP(false)
  }

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-6">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            {eventData.title}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto whitespace-pre-line">
            {eventData.description}
          </p>
        </div>

        {/* Карточка с информацией */}
        <div className="card mb-8">
          {/* Изображение */}
          <div className="relative w-full h-64 md:h-96 mb-6 rounded-xl overflow-hidden">
            <Image
              src={eventData.image}
              alt="Празднование дня рождения"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Детали события */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="text-3xl">📅</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Дата и время</h3>
                <p className="text-gray-600">
                  {new Date(eventData.date).toLocaleDateString('ru-RU', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <p className="text-gray-600 font-medium">{eventData.time}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-3xl">📍</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Место проведения</h3>
                <p className="text-gray-600">{eventData.location}</p>
                <a href={eventData.location_link} className="link">Ссылка на Яндекс карты</a>
              </div>
            </div>
          </div>
        </div>

        {/* RSVP секция */}
        <div className="card">
          {!submitted ? (
            <>
              {!showRSVP ? (
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    Подтвердите своё участие
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Пожалуйста, дайте знать, сможете ли вы прийти и сколько человек будет с вами
                  </p>
                  <button
                    onClick={() => setShowRSVP(true)}
                    className="btn-primary"
                  >
                    Подтвердить участие
                  </button>
                </div>
              ) : (
                <RSVPForm
                  eventId="birthday-2024"
                  onSuccess={handleRSVPSuccess}
                  onCancel={() => setShowRSVP(false)}
                />
              )}
            </>
          ) : (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Спасибо за подтверждение!
              </h2>
              <p className="text-gray-600">
                Мы очень рады, что вы сможете присоединиться к празднованию!
              </p>
            </div>
          )}
        </div>

        {/* Футер */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>С нетерпением ждём встречи! 💝</p>
        </div>
      </div>
    </main>
  )
}

