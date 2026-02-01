export interface EventData {
  title: string
  description: string
  date: string // YYYY-MM-DD format
  time: string // HH:MM format
  location: string
  location_link: string
  image: string // URL or path to image
}

export interface RSVPData {
  eventId: string
  name: string
  attending: boolean
  guests: number
  message?: string
}

