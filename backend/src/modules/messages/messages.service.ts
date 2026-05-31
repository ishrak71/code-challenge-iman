import { Injectable } from '@nestjs/common'
import { MessagesGateway } from './messages.gateway'
import { SendMessageDto } from './dto/send-message.dto'

@Injectable()
export class MessagesService {
  constructor(private readonly gateway: MessagesGateway) {}

  send(dto: SendMessageDto) {
    const payload = {
      message: dto.message,
      city: dto.city,
      timestamp: new Date().toISOString(),
    }
    this.gateway.broadcast(payload)
    return payload
  }
}
