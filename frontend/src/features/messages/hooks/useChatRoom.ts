/**
 * useChatRoom
 *
 * Manages the WebSocket room for the selected city.
 * Collects incoming chat-message events into a local list and exposes
 * sendMessage to emit a chat-message for the current user.
 * System city-message broadcasts (from POST /messages) are shown as
 * Ant Design notification popups.
 */

// packages
import { useState, useEffect, useCallback } from 'react'
import { notification } from 'antd'

// local
import { getSocket } from '@/services/socket'

// same folder
import type { ChatMessage, CityMessage } from '../types'

export const useChatRoom = (cityName: string | null, senderName: string) => {
  const [messages, setMessages]   = useState<ChatMessage[]>([])
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    if (!cityName) return

    const socket = getSocket()
    const room = cityName.toLowerCase()

    setMessages([])
    setConnected(socket.connected)

    const joinRoom    = () => { setConnected(true);  socket.emit('join-city', { city: room }) }
    const onDisconnect = () => setConnected(false)

    const handleChat = (data: Omit<ChatMessage, 'isOwn'>) => {
      setMessages((prev) => [...prev, { ...data, isOwn: data.socketId === socket.id }])
    }

    const handleSystem = (data: CityMessage) => {
      notification.open({
        message: `📍 ${data.city}`,
        description: data.message,
        placement: 'topRight',
        duration: 8,
        style: { borderRadius: 12 },
      })
    }

    socket.on('chat-message', handleChat)
    socket.on('city-message', handleSystem)
    socket.on('disconnect', onDisconnect)

    if (socket.connected) {
      joinRoom()
    } else {
      socket.once('connect', joinRoom)
      socket.connect()
    }

    return () => {
      socket.emit('leave-city', { city: room })
      socket.off('connect', joinRoom)
      socket.off('disconnect', onDisconnect)
      socket.off('chat-message', handleChat)
      socket.off('city-message', handleSystem)
    }
  }, [cityName])

  const sendMessage = useCallback(
    (message: string) => {
      const socket = getSocket()
      if (!cityName || !socket.connected) return
      socket.emit('chat-message', { message, city: cityName, sender: senderName })
    },
    [cityName, senderName],
  )

  return { messages, sendMessage, connected }
}
