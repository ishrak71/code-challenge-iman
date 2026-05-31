import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common'
import { MessagesService } from './messages.service'
import { SendMessageDto } from './dto/send-message.dto'

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  send(@Body() dto: SendMessageDto) {
    return this.messagesService.send(dto)
  }
}
