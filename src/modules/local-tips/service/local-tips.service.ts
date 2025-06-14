import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as dayjs from 'dayjs';
import {
  countries,
  countryNameToCodeMap,
} from 'src/libs/common/countries/countries';
import { handleErrorCatch } from 'src/libs/common/helpers/util';
import { OpenAiService } from 'src/modules/openai/service/openai.service';
import { LocalTips } from '../entity/local-tips.entity';
import { LocalTipsRepository } from '../repository/local-tips.repository';

type GPTField =
  | 'safety'
  | 'foodNotes'
  | 'transport'
  | 'communication'
  | 'customs';

@Injectable()
export class LocalTipsService {
  private readonly logger = new Logger(LocalTipsService.name);
  private readonly refreshDays: number;

  constructor(
    private readonly repository: LocalTipsRepository,
    private readonly openAiService: OpenAiService,
    private readonly configService: ConfigService,
  ) {
    this.refreshDays =
      this.configService.get<number>('localTips.refreshDays') || 60;
  }
  async getByCountryCode(
    input: string,
    forceRefresh = false,
  ): Promise<LocalTips> {
    const normalized = input.trim().toLowerCase();
    const code = countryNameToCodeMap[normalized] || input.toUpperCase();
    const fullName = countries.find((c) => c.code === code)?.name || input;
  
    this.logger.log(
      `[getByCountryCode] → Started for input: "${input}", resolved code: ${code}`,
    );
  
    try {
      const fields: GPTField[] = [
        'safety',
        'foodNotes',
        'transport',
        'communication',
        'customs',
      ];
  
      const found = await this.repository.findByCountryCode(code);
  
      if (found) {
        let updated = false;
  
        // Fill missing or invalid fields
        for (const field of fields) {
          const value = found[field];
          const needsRegeneration =
            !value ||
            Object.values(value).some(
              (val) =>
                !val ||
                val.trim().toLowerCase().includes('no information') ||
                val.trim().toLowerCase().includes('unavailable'),
            );
  
          if (needsRegeneration) {
            this.logger.warn(
              `[getByCountryCode] → Incomplete or invalid ${field} for ${code}, regenerating...`,
            );
            found[field] = await this.getFieldFromGPT(fullName, field);
            updated = true;
          }
        }
  
        // Refresh all if stale or forced
        const isStale =
          dayjs().diff(dayjs(found.updatedAt), 'day') >= this.refreshDays;
  
        if (forceRefresh || isStale) {
          this.logger.warn(
            `[getByCountryCode] → Record is stale or force-refresh active for ${code}`,
          );
  
          for (const field of fields) {
            found[field] = await this.getFieldFromGPT(fullName, field);
          }
  
          found.updatedAt = new Date();
          return await this.repository.save(found);
        }
  
        if (updated) {
          found.updatedAt = new Date();
          return await this.repository.save(found);
        }
  
        this.logger.log(
          `[getByCountryCode] → Returning complete cached record for ${code}`,
        );
        return found;
      }
  
      // No existing record – generate all fields
      this.logger.warn(
        `[getByCountryCode] → No existing record for ${code}, generating via GPT`,
      );
  
      const data: Partial<LocalTips> = { countryCode: code };
      for (const field of fields) {
        data[field] = await this.getFieldFromGPT(fullName, field);
      }
  
      const created = this.repository.create(data as LocalTips);
      const saved = await this.repository.save(created);
      this.logger.log(
        `[getByCountryCode] → GPT data generated and saved for ${code}`,
      );
      return saved;
    } catch (error) {
      this.logger.error(
        `[getByCountryCode] → Failed for ${input} (${code}): ${error.message}`,
      );
      handleErrorCatch(error);
    }
  }
  

  async getFieldFromGPT(
    countryFullName: string,
    type: GPTField,
  ): Promise<Record<string, string>> {
    this.logger.log(
      `[getFieldFromGPT] → Generating ${type} for ${countryFullName}`,
    );

    const prompts: Record<GPTField, string[]> = {
      safety: [
        `List general travel safety tips for tourists visiting ${countryFullName}, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
        `List important safety notices or alerts tourists should know about ${countryFullName}, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
      ],
      foodNotes: [
        `What are must-try local foods in ${countryFullName}?, just 3 lines and be brief also dont be too harsh just be moderate and fair`,
        `Any dining tips or food safety info for tourists visiting ${countryFullName}?, just 3 lines and be brief also dont be too harsh just be moderate and fair`,
      ],
      transport: [
        `Describe the best ways to get around in ${countryFullName} for tourists, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
        `List transport options in ${countryFullName} and when to use them cautiously, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
      ],
      communication: [
        `How can tourists stay connected in ${countryFullName}? Mention SIM cards, providers, and internet access. Just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
        `Which mobile networks offer best coverage in ${countryFullName}? Just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
        `What are the common challenges tourists face with connectivity in ${countryFullName}? Just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
      ],
      customs: [
        `Summarize customs and etiquette for tourists visiting ${countryFullName}, just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
        `What cultural practices or etiquette should visitors know about ${countryFullName}? Just 3 lines and be brief also dont be too harsh just be moderate and fair.`,
      ],
    };

    try {
      const answers = await Promise.all(
        prompts[type].map(async (prompt, index) => {
          const res = await this.openAiService.askChatGPT(prompt);
          this.logger.debug(
            `[getFieldFromGPT] → Prompt #${index + 1} complete`,
          );
          return res;
        }),
      );

      const structured = prompts[type].reduce(
        (acc, _, index) => {
          acc[`section${index + 1}`] = answers[index];
          return acc;
        },
        {} as Record<string, string>,
      );

      this.logger.log(
        `[getFieldFromGPT] → ${type} structured data generated for ${countryFullName}`,
      );
      return structured;
    } catch (error) {
      this.logger.error(
        `[getFieldFromGPT] → Failed to generate ${type} for ${countryFullName}: ${error.message}`,
      );
      return {
        section1: 'Information currently unavailable.',
      };
    }
  }
  async regenerateFieldIfInvalid(
    code: string,
    field: GPTField,
    current: Record<string, string>,
    fullName: string,
  ): Promise<Record<string, string>> {
    const needsRegeneration =
      !current ||
      Object.values(current).some(
        (val) =>
          !val ||
          val.trim().toLowerCase().includes('no information') ||
          val.trim().toLowerCase().includes('unavailable'),
      );
  
    if (needsRegeneration) {
      this.logger.warn(`[regenerateFieldIfInvalid] → Regenerating ${field} for ${code}`);
      const newValue = await this.getFieldFromGPT(fullName, field);
      const record = await this.repository.findByCountryCode(code);
      record[field] = newValue;
      record.updatedAt = new Date();
      await this.repository.save(record);
      return newValue;
    }
  
    return current;
  }
  
}
