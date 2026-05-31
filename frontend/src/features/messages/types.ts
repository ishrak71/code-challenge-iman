export type ChatMessage = {
  message: string
  city: string
  sender: string
  socketId: string
  timestamp: string
  isOwn: boolean
}

export type CityMessage = {
  message: string
  city: string
  timestamp: string
}
