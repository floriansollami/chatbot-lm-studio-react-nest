import { HttpService } from '@nestjs/axios';
import { Injectable, HttpException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ChatService {
  private readonly lmStudioUrl: string;
  private readonly defaultModel: string;
  private readonly apiKey?: string;
  private readonly temperature: number;

  constructor(
    private readonly httpService: HttpService,
    private readonly config: ConfigService,
  ) {
    this.lmStudioUrl =
      this.config.get<string>('LM_STUDIO_API_URL') ||
      'http://localhost:1234/v1/chat/completions';
    this.defaultModel = this.config.get<string>('LM_STUDIO_MODEL') || 'local-model';
    this.apiKey = this.config.get<string>('LM_STUDIO_API_KEY') || undefined;
    this.temperature = parseFloat(this.config.get<string>('LM_STUDIO_TEMPERATURE') || '0.7');
  }

  async sendMessage(message: string, model?: string): Promise<string> {
    const payload = {
      model: model || this.defaultModel,
      messages: [
        {
          role: 'user',
          content: message,
        },
      ],
      temperature: this.temperature,
      stream: false,
    };

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.apiKey) {
      headers.Authorization = `Bearer ${this.apiKey}`;
    }

    try {
      const response = await firstValueFrom(
        this.httpService.post(this.lmStudioUrl, payload, { headers }),
      );

      const reply =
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
