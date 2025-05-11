import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { LocalTips } from '../entity/local-tips.entity';
import { LocalTipsRepository } from '../repository/local-tips.repository';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { OpenAiService } from 'src/modules/openai/service/openai.service';
import { countryNameToCodeMap } from 'src/libs/common/countries/countries';
import * as dayjs from 'dayjs';

type GPTField = 'safety' | 'foodNotes' | 'transport' | 'communication' | 'customs';

@Injectable()
export class LocalTipsService {
  private readonly logger = new Logger(LocalTipsService.name);
  private readonly refreshDays: number;

  constructor(
    private readonly repository: LocalTipsRepository,
    private readonly openAiService: OpenAiService,
    private readonly configService: ConfigService,
  ) {
    this.refreshDays = this.configService.get<number>('localTips.refreshDays') || 60;
  }

  async getByCountryCode(input: string, forceRefresh = false): Promise<LocalTips> {
    const normalized = input.trim().toLowerCase();
    const code = countryNameToCodeMap[normalized] || input.toUpperCase();

    this.logger.log(`[getByCountryCode] → Started for input: "${input}", resolved code: ${code}`);

    try {
      const found = await this.repository.findByCountryCode(code);
      const isStale = found && dayjs().diff(dayjs(found.lastUpdated), 'day') >= this.refreshDays;

      if (found && !isStale && !forceRefresh) {
        this.logger.log(`[getByCountryCode] → Using fresh cached record for ${code}`);
        return found;
      }

      if (found && (isStale || forceRefresh)) {
        this.logger.warn(`[getByCountryCode] → Refreshing data for ${code} (stale: ${isStale}, forced: ${forceRefresh})`);

        const fields: GPTField[] = ['safety', 'foodNotes', 'transport', 'communication', 'customs'];
        for (const field of fields) {
          found[field] = await this.getFieldFromGPT(code, field);
        }

        found.lastUpdated = new Date();
        const updated = await this.repository.save(found);
        this.logger.log(`[getByCountryCode] → GPT data refreshed for ${code}`);
        return updated;
      }

      this.logger.warn(`[getByCountryCode] → No existing record for ${code}, generating via GPT`);
      const data: Partial<LocalTips> = { countryCode: code };

      const fields: GPTField[] = ['safety', 'foodNotes', 'transport', 'communication', 'customs'];
      for (const field of fields) {
        data[field] = await this.getFieldFromGPT(code, field);
      }

      const created = this.repository.create(data as LocalTips);
      const saved = await this.repository.save(created);

      this.logger.log(`[getByCountryCode] → GPT data generated and saved for ${code}`);
      return saved;
    } catch (error) {
      this.logger.error(`[getByCountryCode] → Failed for ${input} (${code}): ${error.message}`);
      handleErrorCatch(error);
    }
  }

  async getFieldFromGPT(country: string, type: GPTField): Promise<string> {
    this.logger.log(`[getFieldFromGPT] → Generating ${type} for ${country}`);

    const prompts: Record<GPTField, string[]> = {
      safety: [
        `What are the travel safety tips for someone visiting ${country}?`,
        `What important safety information should tourists know about ${country}?`,
      ],
      foodNotes: [
        `What are must-try local foods in ${country}?`,
        `Any dining tips or food safety info for tourists visiting ${country}?`,
      ],
      transport: [
        `Describe the best ways to get around in ${country} for tourists.`,
        `List transport options in ${country} and when to use them cautiously.`,
      ],
      communication: [
        `How can tourists stay connected in ${country}? Mention SIM cards, providers, and internet access.`,
        `Which mobile networks offer best coverage in ${country}?`,
        `What are the common challenges tourists face with connectivity in ${country}?`,
      ],
      customs: [
        `Summarize customs and etiquette for tourists visiting ${country}.`,
        `What cultural practices or etiquette should visitors know about ${country}?`,
      ],
    };

    try {
      const answers = await Promise.all(prompts[type].map((p) => this.openAiService.askChatGPT(p)));
      const result = answers.join('\n\n');
      this.logger.log(`[getFieldFromGPT] → ${type} data generated successfully for ${country}`);
      return result;
    } catch (error) {
      this.logger.error(`[getFieldFromGPT] → Failed to generate ${type} for ${country}: ${error.message}`);
      return 'Information currently unavailable.';
    }
  }
}
