import { Body, Controller, HttpException, Post } from '@nestjs/common';
import { ChatService } from './chat.service';

interface ChatRequestDto {
  message: string;
  model?: string;
}

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async createChat(@Body() body: ChatRequestDto) {
    if (!body?.message || typeof body.message !== 'string') {
      throw new HttpException('message is required', 400);
    }

    const reply = await this.chatService.sendMessage(body.message, body.model);
    return { reply };
  }
}
