'use client'

import { useState } from 'react'

interface RSVPFormProps {
  eventId: string
  onSuccess: () => void
  onCancel: () => void
}

export default function RSVPForm({ eventId, onSuccess, onCancel }: RSVPFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    attending: true,
    guests: 1,
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          eventId,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Произошла ошибка при отправке')
      }

      onSuccess()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла ошибка')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Форма подтверждения</h2>

      {error && (
        <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Ваше имя <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input-field"
          placeholder="Иван Иванов"
        />
      </div>

      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.attending}
            onChange={(e) => setFormData({ ...formData, attending: e.target.checked })}
            className="w-5 h-5 text-pink-500 rounded focus:ring-pink-400"
          />
          <span className="text-gray-700 font-medium">Я смогу прийти</span>
        </label>
      </div>

      {formData.attending && (
        <div>
          <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-2">
            Количество гостей (включая вас)
          </label>
          <input
            type="number"
            id="guests"
            min="1"
            max="20"
            value={formData.guests}
            onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) || 1 })}
            className="input-field"
          />
        </div>
      )}

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
          Сообщение (необязательно)
        </label>
        <textarea
          id="message"
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="input-field resize-none"
          placeholder="Добавьте что-нибудь от себя..."
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex-1"
        >
          {isSubmitting ? 'Отправка...' : 'Отправить'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 rounded-full border-2 border-gray-300 text-gray-700 
                     hover:bg-gray-50 transition-all duration-200"
        >
          Отмена
        </button>
      </div>
    </form>
  )
}

