import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets'
import { Server, Socket } from 'socket.io'

export type MessagePayload = {
  message: string
  city: string
  timestamp: string
}

@WebSocketGateway({ cors: { origin: '*' } })
export class MessagesGateway {
  @WebSocketServer()
  server: Server

  @SubscribeMessage('join-city')
  handleJoin(
    @MessageBody() data: { city: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(data.city.toLowerCase())
  }

  @SubscribeMessage('leave-city')
  handleLeave(
    @MessageBody() data: { city: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.leave(data.city.toLowerCase())
  }

  broadcast(payload: MessagePayload) {
    this.server?.to(payload.city.toLowerCase()).emit('city-message', payload)
  }

  @SubscribeMessage('chat-message')
  handleChatMessage(
    @MessageBody() data: { message: string; city: string; sender: string },
    @ConnectedSocket() client: Socket,
  ) {
    this.server.to(data.city.toLowerCase()).emit('chat-message', {
      message:   data.message,
      city:      data.city,
      sender:    data.sender,
      socketId:  client.id,
      timestamp: new Date().toISOString(),
    })
  }
}
