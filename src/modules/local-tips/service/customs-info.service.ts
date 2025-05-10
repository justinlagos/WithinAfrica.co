// src/modules/local-tips/service/customs-info.service.ts
import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class CustomsInfoService {
  private readonly logger = new Logger(CustomsInfoService.name);

  async getCustomsExtract(country: string): Promise<string> {
    this.logger.log(`[getCustomsExtract] -> started for country: ${country}`);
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
      const page = Object.values(pages)[0] as { extract?: string };

      if (page?.extract) {
        this.logger.log(`[getCustomsExtract] -> found extract for ${country}`);
      } else {
        this.logger.warn(`[getCustomsExtract] -> no extract found for ${country}`);
      }

      return page?.extract || 'No customs info available.';
    } catch (error) {
      this.logger.error(`[getCustomsExtract] -> failed: ${error.message}`);
      return 'No customs info available.';
    }
  }
}
