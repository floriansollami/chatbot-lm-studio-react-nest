import {
  Chat,
  ChatHistoryData,
  ChatInput,
  ChatLike,
  ChatMessageInput,
  LLM,
} from "@lmstudio/sdk";
import { Inject, Injectable } from "@nestjs/common";
import { LM_STUDIO_MODEL } from "../lmstudio/lmstudio.module";

/**
 * Generates a chat response from LM Studio.
 *
 * - Accepts ChatLike input (string or array of { role, content } messages).
 * - Returns the assistant message content from the final prediction.
 * - The underlying SDK supports streaming via async iteration, but this method
 *   awaits the final result for simplicity.
 * 
 * Note: `respond` is stateless. The model does not keep conversation history,
 * so you must provide the full chat history you want considered on each call.
 */
@Injectable()
export class RespondService {
  constructor(@Inject(LM_STUDIO_MODEL) private readonly model: LLM) {}

  async respond(chat: ChatLike): Promise<string> {
    const result = await this.model.respond(chat);
    return result?.content ?? "";
  }

  async respondFromString(message: string): Promise<string> {
    const result = await this.model.respond(message);
    return result?.content ?? "";
  }

  async respondFromMessages(messages: ChatInput): Promise<string> {
    const result = await this.model.respond(messages);
    return result?.content ?? "";
  }

  async respondFromMessage(message: ChatMessageInput): Promise<string> {
    const result = await this.model.respond(message);
    return result?.content ?? "";
  }

  async respondFromHistory(history: ChatHistoryData): Promise<string> {
    const result = await this.model.respond(history);
    return result?.content ?? "";
  }

  async respondFromChat(chat: Chat): Promise<string> {
    const result = await this.model.respond(chat);
    return result?.content ?? "";
  }
}
