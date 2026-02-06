import {
  Chat,
  ChatHistoryData,
  ChatInput,
  ChatLike,
  ChatMessageInput,
} from "@lmstudio/sdk";
import { Body, Controller, HttpException, Post, Query } from "@nestjs/common";
import { RespondService } from "./respond.service";

@Controller("respond")
export class RespondController {
  constructor(private readonly respondService: RespondService) {}

  @Post("")
  async respond(@Body() body: ChatLike) {
    const reply = await this.respondService.respond(body);
    return { reply };
  }

  @Post("string")
  async respondFromString(@Body() body: { message: string }) {
    const reply = await this.respondService.respondFromString(body.message);
    return { reply };
  }

   @Post("string/structured")
  async respondStructuredFromString(@Body() body: { message: string }) {
    const reply = await this.respondService.respondStructuredFromString(body.message);
    return { reply };
  }

  @Post("messages")
  async respondFromMessages(@Body() body: ChatInput) {
    const reply = await this.respondService.respondFromMessages(body);
    return { reply };
  }

  @Post("message")
  async respondFromMessage(@Body() body: ChatMessageInput) {
    const reply = await this.respondService.respondFromMessage(body);
    return { reply };
  }

  @Post("history")
  async respondFromHistory(@Body() body: ChatHistoryData) {
    const reply = await this.respondService.respondFromHistory(body);
    return { reply };
  }

  @Post("chat")
  async respondFromChat(@Body() body: Chat) {
    const reply = await this.respondService.respondFromChat(body);
    return { reply };
  }
}
