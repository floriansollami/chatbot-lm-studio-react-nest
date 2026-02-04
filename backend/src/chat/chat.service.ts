import { HttpService } from '@nestjs/axios';
import { Injectable, HttpException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ChatService {
  private readonly defaultModel: string;
  private readonly temperature: number;
  private readonly systemPrompt?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly config: ConfigService,
  ) {
    this.defaultModel = this.config.getOrThrow<string>('LM_STUDIO_MODEL');
    this.temperature = parseFloat(this.config.get<string>('LM_STUDIO_TEMPERATURE') || '0.7');
    this.systemPrompt = this.config.get<string>('LM_STUDIO_SYSTEM_PROMPT') || undefined;
  }

  async sendMessage(message: string, model?: string): Promise<string> {
    const payload = {
      model: model || this.defaultModel,
      input: message,
      ...(this.systemPrompt ? { system_prompt: this.systemPrompt } : {}),
      temperature: this.temperature,
    };

    try {
      const response = await firstValueFrom(
        this.httpService.post('/chat', payload),
      );

      const reply =
        response.data?.output ||
        response.data?.choices?.[0]?.message?.content ||
        response.data?.choices?.[0]?.text;

      if (!reply) {
        throw new Error('Empty reply');
      }

      return reply;
    } catch (error) {
      console.error('LM Studio call failed', error);
      throw new HttpException('Unable to reach LM Studio API', 502);
    }
  }
}
