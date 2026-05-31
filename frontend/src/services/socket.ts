// packages
import { io, type Socket } from 'socket.io-client'

let _socket: Socket | null = null

export const getSocket = (): Socket => {
  if (!_socket) {
    _socket = io(import.meta.env.VITE_WS_URL ?? 'http://localhost:3000', {
      autoConnect: false,
      transports: ['websocket'],   // skip polling — more reliable through any proxy/firewall
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    })
  }
  return _socket
}
