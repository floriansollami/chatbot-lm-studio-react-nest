import { HttpService } from '@nestjs/axios';
import { Injectable, HttpException } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ChatService {
  private readonly lmStudioUrl =
    process.env.LM_STUDIO_API_URL || 'http://localhost:1234/v1/chat/completions';
  private readonly defaultModel = process.env.LM_STUDIO_MODEL || 'local-model';
  private readonly apiKey = process.env.LM_STUDIO_API_KEY;
  private readonly temperature = parseFloat(process.env.LM_STUDIO_TEMPERATURE || '0.7');

  constructor(private readonly httpService: HttpService) {}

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
