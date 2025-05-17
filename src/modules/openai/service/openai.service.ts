import { Inject, Injectable, Logger } from '@nestjs/common';
import { AxiosInstance } from 'axios';
import { handleErrorCatch } from 'src/libs/common/helpers/util';

@Injectable()
export class OpenAiService {
  private readonly logger = new Logger(OpenAiService.name);

  constructor(
    @Inject('OPEN_AI_PRIMARY_CLIENT')
    private readonly primaryClient: AxiosInstance,
    @Inject('OPEN_AI_BACKUP_CLIENT')
    private readonly fallbackClient: AxiosInstance,
  ) {}

  async askChatGPT(prompt: string): Promise<string> {
    this.logger.log(`[askChatGPT] → Prompting with: ${prompt}`);

    try {
      const response = await this.primaryClient.post('/chat/completions', {
        model: 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      });

      const reply =
        response.data?.choices?.[0]?.message?.content ?? 'No response';
      this.logger.log(`[askChatGPT] → Response received from PRIMARY`);
      return reply;
    } catch (primaryError: any) {
      this.logger.warn(
        `[askChatGPT] → Primary failed: ${primaryError?.response?.data?.error?.message || primaryError.message}`,
      );

      try {
        const response = await this.fallbackClient.post('/chat/completions', {
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
        });

        const reply =
          response.data?.choices?.[0]?.message?.content ??
          'No fallback response';
        this.logger.log(`[askChatGPT] → Response received from FALLBACK`);
        return reply;
      } catch (fallbackError: any) {
        this.logger.error(
          `[askChatGPT] → Fallback also failed: ${fallbackError?.response?.data?.error?.message || fallbackError.message}`,
        );
        handleErrorCatch(fallbackError);
        return 'An error occurred while generating response.';
      }
    }
  }
}
