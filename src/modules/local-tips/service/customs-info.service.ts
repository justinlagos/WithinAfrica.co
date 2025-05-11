import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class CustomsInfoService {
  private readonly logger = new Logger(CustomsInfoService.name);

  async getCustomsExtract(country: string): Promise<string> {
    this.logger.log(`[getCustomsExtract] -> fetching customs info for "${country}"`);

    try {
      const res = await axios.get('https://en.wikivoyage.org/w/api.php', {
        params: {
          action: 'query',
          format: 'json',
          prop: 'extracts',
          titles: country,
          exintro: true,
          explaintext: true,
          redirects: 1,
        },
      });

      const pages = res.data?.query?.pages;

      if (!pages || typeof pages !== 'object') {
        this.logger.warn(`[getCustomsExtract] -> No valid page returned for "${country}"`);
        return 'No customs info available.';
      }

      const page = Object.values(pages)[0] as { extract?: string };
      const text = page?.extract?.trim();

      if (text) {
        this.logger.log(`[getCustomsExtract] -> fetched info for "${country}"`);
        return text;
      } else {
        this.logger.warn(`[getCustomsExtract] -> extract missing for "${country}"`);
        return 'No customs info available.';
      }
    } catch (error) {
      this.logger.error(`[getCustomsExtract] -> error fetching info for "${country}": ${error.message}`);
      return 'No customs info available.';
    }
  }
}
